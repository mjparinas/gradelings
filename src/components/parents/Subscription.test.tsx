// @vitest-environment jsdom
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { SITE_HOST } from "@/lib/brand";
import type { FamilyInfo } from "@/lib/model";
import { billingPortalUrl, devBilling, goToStripe, loadReferral, openBillingPortal, redeemCode, refreshAccount, resendVerification, startCheckout } from "@/lib/account";
import { LIFETIME_ACCESS } from "@/lib/plan";

const state = vi.hoisted(() => ({
  family: { plan: "trial", trialEndsAt: Date.now() + 5 * 86_400_000, updatedAt: 1 } as FamilyInfo,
  android: false,
  ios: false,
  query: new URLSearchParams(),
}));

vi.mock("@/lib/store", () => ({
  useStore: (sel: (s: { family: FamilyInfo; events: []; profiles: []; settings: object }) => unknown) => sel({ family: state.family, events: [], profiles: [], settings: {} }),
  // No children here: the "what you'd lose" lines are tested in MembersOnly.test.tsx.
  useProfiles: () => [],
  derivedFor: vi.fn(),
}));
vi.mock("@/lib/router", () => ({
  useRoute: () => ({ path: ["subscription"], query: state.query }),
}));
vi.mock("@/lib/twa", () => ({ isStoreApp: () => state.android || state.ios, isIosApp: () => state.ios }));
vi.mock("@/lib/account", () => ({
  refreshAccount: vi.fn(),
  startCheckout: vi.fn(),
  devBilling: vi.fn(),
  openBillingPortal: vi.fn(),
  billingPortalUrl: vi.fn().mockResolvedValue("https://billing.stripe.com/p/session/ready"),
  goToStripe: vi.fn(),
  resendVerification: vi.fn(),
  loadReferral: vi.fn().mockResolvedValue({ code: "ABCD2345", joined: 2, rewarded: 1, monthsEarned: 1, maxMonths: 12, bonusDays: 30 }),
  redeemCode: vi.fn(),
}));

import { includedFor, PORTAL_RECHECK_MS, SubscriptionPage } from "./Subscription";

const billing = { stripe: true, dev: false };

describe("SubscriptionPage", () => {
  it("lets a parent subscribe without an account by creating one first", () => {
    state.android = false;
    state.ios = false;
    state.family = { plan: "trial", trialEndsAt: Date.now() + 5 * 86_400_000, updatedAt: 1 };
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.getByRole("heading", { name: "Subscribe" })).toBeInTheDocument();
    expect(screen.getByText(/you can subscribe now, before it ends/i)).toBeInTheDocument();
    expect(screen.getByLabelText("How your free trial works")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Create an account to subscribe" })).toHaveAttribute("href", "#/account?next=subscription");
    expect(screen.getByRole("link", { name: /Subscribe yearly/ })).toHaveAttribute("href", "#/account?next=subscription");
  });

  it("charges at checkout when the trial has less than two days left", () => {
    state.android = false;
    state.ios = false;
    state.family = {
      plan: "trial",
      trialEndsAt: Date.now() + 86_400_000,
      updatedAt: 1,
      account: { email: "parent@example.com", familyId: "fam", verified: true },
    };
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.getByText(/charged at checkout and the paid plan starts that day/i)).toBeInTheDocument();
  });

  it("offers yearly and monthly checkout during the trial once the email is confirmed", () => {
    state.android = false;
    state.ios = false;
    state.family = {
      plan: "trial",
      trialEndsAt: Date.now() + 5 * 86_400_000,
      updatedAt: 1,
      account: { email: "parent@example.com", familyId: "fam", verified: true },
    };
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.getByRole("button", { name: /Subscribe yearly/ })).toBeEnabled();
    expect(screen.getByRole("button", { name: /Subscribe monthly/ })).toBeEnabled();
    expect(screen.getByText(/keeps your free days.*first payment is on/i)).toBeInTheDocument();
    expect(screen.getByLabelText("How your free trial works")).toBeInTheDocument();
    expect(screen.getByText(/No card needed/)).toBeInTheDocument();
  });

  it("hides the free-trial timeline in the store apps, where payments are not offered", () => {
    state.android = true;
    state.ios = false;
    state.family = {
      plan: "trial",
      trialEndsAt: Date.now() + 5 * 86_400_000,
      updatedAt: 1,
      account: { email: "parent@example.com", familyId: "fam", verified: true },
    };
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.queryByLabelText("How your free trial works")).not.toBeInTheDocument();
    expect(screen.queryByText(/No card needed/)).not.toBeInTheDocument();
  });

  it("states the refund promise beside the plan buttons on the web, and not in the Android app", () => {
    state.android = false;
    state.ios = false;
    state.family = { plan: "trial", trialEndsAt: Date.now() + 5 * 86_400_000, updatedAt: 1, account: { email: "parent@example.com", familyId: "fam", verified: true } };
    const { unmount } = render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.getByTestId("refund-promise")).toHaveTextContent(/within 14 days.*refund it in full/i);
    unmount();
    state.android = true;
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.queryByTestId("refund-promise")).not.toBeInTheDocument();
  });

  it("never points Android parents to the website, and shows no plan buttons", () => {
    state.android = true;
    state.family = { plan: "trial", trialEndsAt: Date.now() + 5 * 86_400_000, updatedAt: 1 };
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.getByText(/sign in with the same account and it shows up here/)).toBeInTheDocument();
    expect(document.body).not.toHaveTextContent(SITE_HOST);
    expect(screen.queryByRole("button", { name: /Subscribe yearly/ })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Subscribe/ })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Give a year/ })).not.toBeInTheDocument();
  });

  it("links to the gift page on the web, but sells nothing inside the store apps", () => {
    state.android = false;
    state.ios = false;
    state.family = { plan: "trial", trialEndsAt: Date.now() + 5 * 86_400_000, updatedAt: 1 };
    const { unmount } = render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.getByRole("link", { name: /Give a year of/ })).toHaveAttribute("href", "/account/gift/");
    unmount();
    state.ios = true;
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.queryByRole("link", { name: /Give a year/ })).not.toBeInTheDocument();
  });

  it("holds checkout until the email is confirmed", () => {
    state.android = false;
    state.ios = false;
    state.family = {
      plan: "free",
      trialEndsAt: 0,
      updatedAt: 1,
      account: { email: "parent@example.com", familyId: "fam", verified: false },
    };
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.getByText("Confirm your email to subscribe.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Subscribe yearly/ })).toBeDisabled();
  });

  it("shows a parent their invite link and what it has earned", async () => {
    state.android = false;
    state.ios = false;
    state.family = {
      plan: "trial",
      trialEndsAt: Date.now() + 5 * 86_400_000,
      updatedAt: 1,
      account: { email: "parent@example.com", familyId: "fam", verified: true },
    };
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.getByRole("heading", { name: /free month/ })).toBeInTheDocument();
    await waitFor(() => expect(screen.getByLabelText("Your invite link")).toHaveValue(`${window.location.origin}/account/invite/?ref=ABCD2345`));
    expect(screen.getByText(/2 families have joined/)).toBeInTheDocument();
    expect(screen.getByText(/1 of 12 free months earned/)).toBeInTheDocument();
  });

  it("keeps the invite panel away from signed-out visitors", () => {
    state.android = false;
    state.ios = false;
    state.family = { plan: "trial", trialEndsAt: Date.now() + 5 * 86_400_000, updatedAt: 1 };
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.queryByRole("heading", { name: /free month/ })).not.toBeInTheDocument();
  });

  it("still shows the invite link inside the Android app", async () => {
    state.android = true;
    state.family = {
      plan: "trial",
      trialEndsAt: Date.now() + 5 * 86_400_000,
      updatedAt: 1,
      account: { email: "parent@example.com", familyId: "fam", verified: true },
    };
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    await waitFor(() => expect(screen.getByLabelText("Your invite link")).toBeInTheDocument());
    state.android = false;
    state.ios = false;
  });

  it("redeems a code and says what it gave", async () => {
    state.android = false;
    state.ios = false;
    state.family = { plan: "free", trialEndsAt: 0, updatedAt: 1, account: { email: "parent@example.com", familyId: "fam", verified: true } };
    vi.mocked(redeemCode).mockResolvedValueOnce({ kind: "discount", percentOff: 20 }).mockRejectedValueOnce(new Error("That code isn't valid. Check it and try again."));
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    const box = screen.getByLabelText("Code");
    expect(screen.getByRole("button", { name: "Redeem" })).toBeDisabled();
    fireEvent.change(box, { target: { value: "save-20" } });
    fireEvent.click(screen.getByRole("button", { name: "Redeem" }));
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("20% off is saved for when you subscribe."));
    expect(redeemCode).toHaveBeenCalledWith("save-20");
    fireEvent.change(box, { target: { value: "wrong" } });
    fireEvent.click(screen.getByRole("button", { name: "Redeem" }));
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("That code isn't valid."));
  });

  it("fills in the code from a sale banner the parent saw", async () => {
    state.android = false;
    state.ios = false;
    localStorage.setItem("gradelings.promo.code", JSON.stringify({ code: "FOUNDER", until: Date.now() + 86_400_000 }));
    state.family = { plan: "free", trialEndsAt: 0, updatedAt: 1, account: { email: "parent@example.com", familyId: "fam", verified: true } };
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    await waitFor(() => expect(screen.getByLabelText("Code")).toHaveValue("FOUNDER"));
    localStorage.clear();
  });

  it("shows code access, a waiting discount, and hides the code box for lifetime access", () => {
    state.android = false;
    state.ios = false;
    const account = { email: "parent@example.com", familyId: "fam", verified: true };
    state.family = { plan: "free", trialEndsAt: 0, updatedAt: 1, account, accessUntil: Date.UTC(2027, 5, 1, 12) };
    const { unmount } = render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.getByText("⭐ Premium from your code")).toBeInTheDocument();
    expect(screen.getByText("Free access until June 1, 2027")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Have a code?" })).toBeInTheDocument();
    unmount();

    state.family = { plan: "free", trialEndsAt: 0, updatedAt: 1, account, discount: { code: "SAVE20", percentOff: 20 } };
    const second = render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.getByText(/Code SAVE20: 20% off is taken off at checkout/)).toBeInTheDocument();
    second.unmount();

    state.family = { plan: "free", trialEndsAt: 0, updatedAt: 1, account, accessUntil: LIFETIME_ACCESS };
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.getByText("⭐ Premium · lifetime access")).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Have a code?" })).not.toBeInTheDocument();
  });

  it("offers the code box in the Android app too, where it can't take a payment", () => {
    state.android = true;
    state.family = { plan: "free", trialEndsAt: 0, updatedAt: 1, account: { email: "parent@example.com", familyId: "fam", verified: true } };
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.getByRole("heading", { name: "Have a code?" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Subscribe yearly/ })).not.toBeInTheDocument();
    state.android = false;
    state.ios = false;
  });
});

describe("includedFor", () => {
  it("says the grade range the US way for a US family", () => {
    expect(includedFor("US")[0]).toBe("Every unit in every subject, pre-K through 9th grade");
    expect(includedFor("CA")[0]).toBe("Every unit in every subject, Pre-K to Grade 9");
    expect(includedFor(undefined)[0]).toBe(includedFor("CA")[0]);
  });
});

describe("SubscriptionPage billing actions", () => {
  const account = { email: "parent@example.com", familyId: "fam", verified: true };
  beforeEach(() => {
    state.android = false;
    state.ios = false;
    state.query = new URLSearchParams();
    vi.mocked(startCheckout).mockReset().mockResolvedValue(undefined);
    vi.mocked(devBilling).mockReset().mockResolvedValue(undefined);
    vi.mocked(openBillingPortal).mockReset().mockResolvedValue(undefined);
  });

  it("sends a yearly or monthly choice to Stripe checkout", async () => {
    state.family = { plan: "free", trialEndsAt: 0, updatedAt: 1, account };
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.getByText(/The free plan keeps the first \d+ units of each subject/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Subscribe yearly/ }));
    await waitFor(() => expect(startCheckout).toHaveBeenCalledWith("year"));
    fireEvent.click(screen.getByRole("button", { name: /Subscribe monthly/ }));
    await waitFor(() => expect(startCheckout).toHaveBeenCalledWith("month"));
    expect(devBilling).not.toHaveBeenCalled();
  });

  it("shows why checkout failed and lets the parent try again", async () => {
    state.family = { plan: "free", trialEndsAt: 0, updatedAt: 1, account };
    vi.mocked(startCheckout).mockRejectedValueOnce(new Error("You're offline. Connect to the internet and try again."));
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: /Subscribe yearly/ }));
    expect(await screen.findByText("You're offline. Connect to the internet and try again.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Subscribe yearly/ })).toBeEnabled();
  });

  it("simulates a subscription in development mode and says so", async () => {
    state.family = { plan: "free", trialEndsAt: 0, updatedAt: 1, account };
    render(<SubscriptionPage billing={{ stripe: false, dev: true }} onBilling={() => {}} />);
    expect(screen.getByText(/Stripe isn't configured, so these buttons simulate a subscription/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Subscribe monthly/ }));
    await waitFor(() => expect(devBilling).toHaveBeenCalledWith("subscribe", "month"));
    expect(startCheckout).not.toHaveBeenCalled();
  });

  it("waits for a connection before offering plans", () => {
    state.family = { plan: "free", trialEndsAt: 0, updatedAt: 1, account };
    render(<SubscriptionPage billing={null} onBilling={() => {}} />);
    expect(screen.getByText(/Connecting… \(subscriptions need an internet connection\)/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Subscribe yearly/ })).toBeDisabled();
  });

  it("resends the confirmation link from the subscribe page", async () => {
    state.family = { plan: "free", trialEndsAt: 0, updatedAt: 1, account: { ...account, verified: false } };
    vi.mocked(resendVerification).mockResolvedValueOnce(undefined);
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: "Send the link again" }));
    expect(await screen.findByRole("button", { name: "Sent. Check your inbox" })).toBeDisabled();
  });

  it("lets the parent ask again if resending the link failed", async () => {
    state.family = { plan: "free", trialEndsAt: 0, updatedAt: 1, account: { ...account, verified: false } };
    vi.mocked(resendVerification).mockRejectedValueOnce(new Error("offline"));
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: "Send the link again" }));
    await waitFor(() => expect(screen.getByRole("button", { name: "Send the link again" })).toBeEnabled());
  });

  it("opens the Stripe billing portal for a subscriber, with the renewal date", async () => {
    state.family = { plan: "free", trialEndsAt: 0, updatedAt: 1, account, subscription: { status: "active", interval: "year", currentPeriodEnd: Date.UTC(2027, 2, 3, 12) } };
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.getByRole("heading", { name: "Subscription" })).toBeInTheDocument();
    expect(screen.getByText("⭐ Premium (yearly)")).toBeInTheDocument();
    expect(screen.getByText("Renews March 3, 2027")).toBeInTheDocument();
    expect(screen.getByText(/Need a break instead of cancelling/)).toBeInTheDocument();
    // The portal link is fetched as the page opens, so the button leaves straight away.
    await waitFor(() => expect(billingPortalUrl).toHaveBeenCalled());
    await Promise.resolve();
    fireEvent.click(screen.getByRole("button", { name: "Manage billing, change plan or cancel" }));
    expect(goToStripe).toHaveBeenCalledWith("https://billing.stripe.com/p/session/ready");
    expect(screen.getByRole("button", { name: "Opening billing…" })).toBeDisabled();
  });

  it("opens the pause flow from Subscription, and resumes a paused plan from Manage", async () => {
    state.family = { plan: "premium", trialEndsAt: 0, updatedAt: 1, account, subscription: { status: "active", interval: "month", currentPeriodEnd: Date.UTC(2027, 2, 3, 12) } };
    const { unmount } = render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: "Pause subscription" }));
    await waitFor(() => expect(openBillingPortal).toHaveBeenCalledWith("pause"));
    unmount();
    vi.mocked(openBillingPortal).mockClear();
    state.family = { plan: "free", trialEndsAt: 0, updatedAt: 1, account, subscription: { status: "paused", interval: "month" } };
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.getByText("Paused")).toBeInTheDocument();
    expect(screen.getByText(/Billing is on hold/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Subscribe monthly/ })).not.toBeInTheDocument();
    await waitFor(() => expect(billingPortalUrl).toHaveBeenCalled());
    await Promise.resolve();
    fireEvent.click(screen.getByRole("button", { name: "Resume or manage billing" }));
    expect(goToStripe).toHaveBeenCalled();
  });

  it("fetches the portal link on click when it couldn't be fetched ahead", async () => {
    vi.mocked(billingPortalUrl).mockRejectedValueOnce(new Error("offline"));
    vi.mocked(goToStripe).mockClear();
    state.family = { plan: "free", trialEndsAt: 0, updatedAt: 1, account, subscription: { status: "active", interval: "month", currentPeriodEnd: Date.UTC(2027, 2, 3, 12) } };
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    await waitFor(() => expect(billingPortalUrl).toHaveBeenCalled());
    fireEvent.click(screen.getByRole("button", { name: "Manage billing, change plan or cancel" }));
    await waitFor(() => expect(openBillingPortal).toHaveBeenCalled());
    expect(goToStripe).not.toHaveBeenCalled();
  });

  it("never leaves the Manage panel empty when billing details are missing", () => {
    state.family = { plan: "free", trialEndsAt: 0, updatedAt: 1, account, subscription: { status: "active", interval: "month", currentPeriodEnd: Date.UTC(2027, 2, 3, 12) } };
    const onBilling = vi.fn();
    const { unmount } = render(<SubscriptionPage billing={null} onBilling={onBilling} />);
    expect(screen.getByText(/couldn't load your billing details/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Try again" })).toBeInTheDocument();
    unmount();
    render(<SubscriptionPage billing={{ ...billing, stripe: false, dev: false }} onBilling={onBilling} />);
    expect(screen.getByText(/Billing changes aren't available right now/)).toBeInTheDocument();
  });

  it("explains instead of failing when a subscriber has no Stripe customer to manage", () => {
    state.family = { plan: "free", trialEndsAt: 0, updatedAt: 1, account, subscription: { status: "active", interval: "month", currentPeriodEnd: Date.UTC(2027, 2, 3, 12) } };
    render(<SubscriptionPage billing={{ ...billing, stripe: true, portal: false }} onBilling={() => {}} />);
    expect(screen.queryByRole("button", { name: "Manage billing, change plan or cancel" })).not.toBeInTheDocument();
    expect(screen.getByText(/nothing to change here/)).toBeInTheDocument();
  });

  it("says a cancelled trial ends without a charge, and a cancelled plan stays on until its end", () => {
    state.family = { plan: "premium", trialEndsAt: 0, updatedAt: 1, account, subscription: { status: "trialing", interval: "month", currentPeriodEnd: Date.UTC(2026, 10, 9, 12), cancelAt: Date.UTC(2026, 10, 9, 12) } };
    const { unmount } = render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.getByText("Cancelled. Your free trial runs until November 9, 2026, then the plan ends and you won't be charged.")).toBeInTheDocument();
    expect(screen.queryByText(/Your first payment is that day/)).not.toBeInTheDocument();
    unmount();
    state.family = { ...state.family, subscription: { status: "active", interval: "year", currentPeriodEnd: Date.UTC(2027, 2, 3, 12), cancelAt: Date.UTC(2027, 2, 3, 12) } };
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.getByText("Cancelled. Premium stays on until March 3, 2027, then the plan ends and you won't be charged again.")).toBeInTheDocument();
    expect(screen.queryByText(/Renews/)).not.toBeInTheDocument();
  });

  it("names no charge, renew or payment wording for a paid plan inside the store apps", () => {
    state.android = true;
    state.family = {
      plan: "premium",
      trialEndsAt: 0,
      updatedAt: 1,
      account,
      subscription: { status: "active", interval: "month", currentPeriodEnd: Date.UTC(2027, 2, 3, 12) },
    };
    const { unmount } = render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.getByText("Membership through March 3, 2027")).toBeInTheDocument();
    expect(screen.queryByText(/Renews/)).not.toBeInTheDocument();
    expect(screen.queryByText(/won't be charged|first payment|money off when you subscribe/i)).not.toBeInTheDocument();
    unmount();
    state.family = {
      ...state.family,
      subscription: { status: "trialing", interval: "month", currentPeriodEnd: Date.UTC(2026, 10, 9, 12), cancelAt: Date.UTC(2026, 10, 9, 12) },
    };
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.getByText("Cancelled. Your free trial runs until November 9, 2026, then the plan ends.")).toBeInTheDocument();
    expect(screen.queryByText(/won't be charged|first payment/i)).not.toBeInTheDocument();
  });

  it("checks the plan again a few seconds after the parent comes back from the billing portal", async () => {
    vi.useFakeTimers();
    try {
      state.query = new URLSearchParams("portal=done");
      state.family = { plan: "premium", trialEndsAt: 0, updatedAt: 1, account, subscription: { status: "active", interval: "month" } };
      vi.mocked(refreshAccount).mockClear().mockResolvedValue({ stripe: true, dev: false });
      render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
      expect(refreshAccount).toHaveBeenCalledTimes(1);
      await vi.advanceTimersByTimeAsync(PORTAL_RECHECK_MS);
      expect(refreshAccount).toHaveBeenCalledTimes(2);
    } finally {
      vi.useRealTimers();
      state.query = new URLSearchParams();
    }
  });

  it("pauses or cancels a simulated subscription in development mode", async () => {
    state.family = { plan: "free", trialEndsAt: 0, updatedAt: 1, account, subscription: { status: "active", interval: "month", currentPeriodEnd: Date.UTC(2027, 2, 3, 12) } };
    render(<SubscriptionPage billing={{ stripe: false, dev: true }} onBilling={() => {}} />);
    expect(screen.getByText("⭐ Premium (monthly)")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Pause (development mode)" }));
    await waitFor(() => expect(devBilling).toHaveBeenCalledWith("pause"));
    // Pause disables the billing buttons until it finishes, and a click on a disabled button is ignored.
    await waitFor(() => expect(screen.getByRole("button", { name: "Cancel (development mode)" })).toBeEnabled());
    fireEvent.click(screen.getByRole("button", { name: "Cancel (development mode)" }));
    await waitFor(() => expect(devBilling).toHaveBeenCalledWith("cancel"));
  });

  it("thanks the parent after checkout and refreshes the plan from the server", async () => {
    state.query = new URLSearchParams("checkout=success");
    state.family = { plan: "premium", trialEndsAt: 0, updatedAt: 1, account };
    vi.mocked(refreshAccount).mockResolvedValueOnce({ stripe: true, dev: false });
    const onBilling = vi.fn();
    render(<SubscriptionPage billing={billing} onBilling={onBilling} />);
    expect(screen.getByText("🎉 Thank you! Your membership is active.")).toBeInTheDocument();
    await waitFor(() => expect(onBilling).toHaveBeenCalledWith({ stripe: true, dev: false }));
    expect(screen.getByText("Your membership is active.")).toBeInTheDocument();
  });

  it("tells an Android member billing isn't changed in the app, without naming the website", () => {
    state.android = true;
    state.family = { plan: "premium", trialEndsAt: 0, updatedAt: 1, account };
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.getByText(/Billing changes aren't made in this app/)).toBeInTheDocument();
    expect(document.body).not.toHaveTextContent(SITE_HOST);
  });

  it("shows the iOS app no prices, subscribe buttons or code box, and doesn't name the website", () => {
    state.ios = true;
    state.family = { plan: "trial", trialEndsAt: Date.now() + 5 * 86_400_000, updatedAt: 1, account };
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.getAllByText(/This app can't take a payment/).length).toBeGreaterThan(0);
    expect(screen.queryByText("Have a code?")).not.toBeInTheDocument();
    expect(document.body).not.toHaveTextContent("$");
    expect(document.body).not.toHaveTextContent(SITE_HOST);
    state.ios = false;
  });

  it("explains what a time-limited code covers, and that lifetime access needs nothing", () => {
    state.family = { plan: "free", trialEndsAt: 0, updatedAt: 1, account, accessUntil: Date.UTC(2027, 0, 10, 12) };
    const { unmount } = render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.getByText("Your code gives your family everything until January 10, 2027. You can subscribe here when it ends.")).toBeInTheDocument();
    unmount();
    state.family = { plan: "free", trialEndsAt: 0, updatedAt: 1, account, accessUntil: LIFETIME_ACCESS };
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(screen.getByText("Your code gives your family lifetime access. There's nothing to pay.")).toBeInTheDocument();
  });

  it("says what an access code gave", async () => {
    state.family = { plan: "free", trialEndsAt: 0, updatedAt: 1, account };
    vi.mocked(redeemCode).mockResolvedValueOnce({ kind: "access", accessUntil: Date.UTC(2027, 5, 1, 12) }).mockResolvedValueOnce({ kind: "access", accessUntil: LIFETIME_ACCESS });
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    fireEvent.change(screen.getByLabelText("Code"), { target: { value: "GIFT" } });
    fireEvent.click(screen.getByRole("button", { name: "Redeem" }));
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("🎉 Everything is open until June 1, 2027."));
    expect(screen.getByLabelText("Code")).toHaveValue("");
    fireEvent.change(screen.getByLabelText("Code"), { target: { value: "FOREVER" } });
    fireEvent.click(screen.getByRole("button", { name: "Redeem" }));
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("🎉 Your family has lifetime access."));
  });

  it("copies and shares the invite link", async () => {
    state.family = { plan: "free", trialEndsAt: 0, updatedAt: 1, account };
    const writeText = vi.fn().mockResolvedValue(undefined);
    const share = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
    Object.defineProperty(navigator, "share", { value: share, configurable: true });
    vi.mocked(loadReferral).mockResolvedValueOnce({ code: "ONE23456", joined: 1, rewarded: 0, monthsEarned: 0, maxMonths: 12, bonusDays: 30 });
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    const link = `${window.location.origin}/account/invite/?ref=ONE23456`;
    await waitFor(() => expect(screen.getByLabelText("Your invite link")).toHaveValue(link));
    expect(screen.getByText(/1 family has joined/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Copy link" }));
    expect(writeText).toHaveBeenCalledWith(link);
    expect(await screen.findByRole("button", { name: "Copied!" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Share…" }));
    expect(share).toHaveBeenCalledWith(expect.objectContaining({ url: link }));
    delete (navigator as { share?: unknown }).share;
  });

  it("says the invite link needs a connection when it can't load", async () => {
    state.family = { plan: "free", trialEndsAt: 0, updatedAt: 1, account };
    vi.mocked(loadReferral).mockRejectedValueOnce(new Error("offline"));
    render(<SubscriptionPage billing={billing} onBilling={() => {}} />);
    expect(await screen.findByText(/Your invite link needs an internet connection/)).toBeInTheDocument();
  });
});
