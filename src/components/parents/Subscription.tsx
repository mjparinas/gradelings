"use client";

import { countryOf } from "@/lib/country";
import { useEffect, useState, useSyncExternalStore } from "react";
import { APP_NAME } from "@/lib/brand";
import { billingPortalUrl, devBilling, goToStripe, loadReferral, openBillingPortal, redeemCode, refreshAccount, resendVerification, startCheckout, type BillingInfo, type ReferralInfo } from "@/lib/account";
import { firstChargeAt, FREE_UNITS_PER_COURSE, hadPaidSubscription, hasCodeAccess, hasOpenSubscription, hasPaidPlan, isLifetime, isPaused, isPremium, LIFETIME_ACCESS, MAX_CHILDREN, CURRENCY_NAME, pricesFor, REFUND_DAYS, TAX_NOTE, trialDaysLeft, upgradeOffer } from "@/lib/plan";
import { savedPromoCode } from "@/lib/promoCode";
import { inviteLink, rememberMyInvite } from "@/lib/referral";
import { useRoute } from "@/lib/router";
import { useSay } from "@/lib/say";
import { useStore } from "@/lib/store";
import { isIosApp, isStoreApp } from "@/lib/twa";
import { PromoBanner } from "@/components/site/PromoBanner";
import { TrialTimeline } from "@/components/site/TrialTimeline";
import { PageTitle, Panel } from "./common";
import { LockedInterestLines, StakeLines } from "./MembersOnly";

const noSubscribe = () => () => {};
/**
 * A billing portal link is fetched when Subscription opens, so the button can leave at once. Stripe's links are
 * short-lived, so an older one is fetched again on click.
 */
export const PORTAL_LINK_FRESH_MS = 4 * 60_000;
const isFresh = (at: number) => Date.now() - at < PORTAL_LINK_FRESH_MS;
/** Stripe tells us about a change made in the portal by webhook, which can land just after the parent is back. */
export const PORTAL_RECHECK_MS = 4_000;
const longDate = (t: number) => new Date(t).toLocaleDateString("en-CA", { dateStyle: "long" });

/** What the plan includes. US families read the grade range the US way. */
export const includedFor = (country?: "CA" | "US") => [
  `Every unit in every subject, ${countryOf(country).gradeRange}`,
  "Adventure, Review, Speed Run and Challenge modes",
  "The arcade games, with your learn-to-play timer",
  "Full progress reports: every unit, charts over time, \"Is it working?\", the report-card conversation sheet and Year in review",
  `Up to ${MAX_CHILDREN} children`,
  "Sync across all your devices",
];

export function SubscriptionPage({ billing, onBilling }: { billing: BillingInfo | null; onBilling: (b: BillingInfo | null) => void }) {
  const family = useStore((s) => s.family);
  const say = useSay();
  const { query } = useRoute();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  // The server snapshot is false so the first render matches the static page.
  const inStoreApp = useSyncExternalStore(noSubscribe, isStoreApp, () => true);
  // The App Store doesn't allow unlocking paid content with a code from outside Apple, so the iOS app has no "Have a code?" box.
  const inIosApp = useSyncExternalStore(noSubscribe, isIosApp, () => false);
  const premium = isPremium(family);
  const paid = hasPaidPlan(family);
  const paused = isPaused(family);
  const chargeAt = firstChargeAt(family.trialEndsAt, hadPaidSubscription(family.subscription?.status));
  const subscribed = Boolean(family.subscription && ["active", "trialing", "past_due"].includes(family.subscription.status));
  const offer = upgradeOffer(family);
  const needsEmail = Boolean(family.account && family.account.verified === false);
  const checkout = query.get("checkout");
  const codeAccess = hasCodeAccess(family);
  const lifetime = codeAccess && isLifetime(family);
  const [resent, setResent] = useState<"idle" | "sending" | "sent">("idle");

  const fromPortal = query.get("portal") === "done";
  useEffect(() => {
    // Coming back from Stripe: pull the new plan from the server, and once more in case Stripe's webhook was slower than the parent.
    if (checkout !== "success" && !fromPortal) return;
    void refreshAccount().then(onBilling);
    const again = setTimeout(() => void refreshAccount().then(onBilling), PORTAL_RECHECK_MS);
    return () => clearTimeout(again);
  }, [checkout, fromPortal, onBilling]);

  const hasPortal = Boolean(billing?.stripe) && billing?.portal !== false;
  const portalReady = (subscribed || paused) && hasPortal && !inStoreApp;
  const [portal, setPortal] = useState<{ url: string; at: number } | null>(null);
  useEffect(() => {
    if (!portalReady) return;
    let live = true;
    billingPortalUrl().then(
      (url) => live && setPortal({ url, at: Date.now() }),
      () => {}, // The click fetches it again and shows any error.
    );
    return () => {
      live = false;
    };
  }, [portalReady]);
  const manageBilling = () => {
    if (portal && isFresh(portal.at)) {
      setBusy(true);
      goToStripe(portal.url);
    } else void run(() => openBillingPortal());
  };
  const pauseBilling = () => void run(() => openBillingPortal("pause"));

  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    setError("");
    try {
      await fn();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  if (family.account?.adult) {
    return (
      <>
        <PageTitle title="Subscription" sub="The plan covers the whole family." />
        <Panel title="Managed by the family owner">
          <p className="font-read text-lg">{paid || premium ? "Your family has full access." : "Your family is on the free plan."} The person who made the family account manages the plan and billing, so there is nothing to do here.</p>
        </Panel>
      </>
    );
  }

  return (
    <>
      <PageTitle
        title={paid || paused ? "Subscription" : "Subscribe"}
        sub={
          paused
            ? "Your membership is paused. Resume any time to open everything again."
            : paid
            ? "One family membership covers all your children."
            : inStoreApp
              ? "This app can't take a payment. A family membership shows up here once you sign in."
            : offer === "trial"
              ? `Free trial · ${trialDaysLeft(family)} ${trialDaysLeft(family) === 1 ? "day" : "days"} left. You can subscribe now, before it ends.`
              : "The free trial is optional. Subscribe whenever you're ready, including before you've tried the app."
        }
      />
      {!inStoreApp && !paid && !paused && <PromoBanner showLink={false} className="mb-5 rounded-2xl" />}
      {checkout === "success" && <Panel className="mb-5 border-good bg-good-soft">🎉 Thank you! Your membership is active.</Panel>}
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="Your plan">
          <p className="text-2xl font-bold">
            {lifetime
              ? "⭐ Premium · lifetime access"
              : paused
                ? "Paused"
              : paid && !subscribed && codeAccess
                ? "⭐ Premium from your code"
                : paid
              ? `⭐ Premium${family.subscription?.interval ? ` (${family.subscription.interval === "year" ? "yearly" : "monthly"})` : ""}`
              : premium
                ? `Free trial · ${trialDaysLeft(family)} ${trialDaysLeft(family) === 1 ? "day" : "days"} left`
                : "Free plan"}
          </p>
          {!inStoreApp && <StakeLines className="mt-2" />}
          {!inStoreApp && <LockedInterestLines className="mt-2" />}
          {codeAccess && !lifetime && <p className="text-ink-soft">Free access until {longDate(family.accessUntil!)}</p>}
          {paused ? (
            <p className="text-ink-soft">
              {inStoreApp
                ? say("Your membership is on hold. You're on the free plan for now; it resumes when billing is restored and nothing is deleted.")
                : say("Billing is on hold. You're on the free plan for now; resume when you're ready and nothing is deleted.")}
            </p>
          ) : subscribed && family.subscription?.cancelAt ? (
            <p className="text-ink-soft">
              {inStoreApp
                ? say(
                    family.subscription.status === "trialing"
                      ? `Cancelled. Your free trial runs until ${longDate(family.subscription.cancelAt)}, then the plan ends.`
                      : `Cancelled. Premium stays on until ${longDate(family.subscription.cancelAt)}, then the plan ends.`,
                  )
                : family.subscription.status === "trialing"
                  ? say(`Cancelled. Your free trial runs until ${longDate(family.subscription.cancelAt)}, then the plan ends and you won't be charged.`)
                  : say(`Cancelled. Premium stays on until ${longDate(family.subscription.cancelAt)}, then the plan ends and you won't be charged again.`)}
            </p>
          ) : (
            subscribed &&
            family.subscription?.currentPeriodEnd && (
              <p className="text-ink-soft">
                {inStoreApp ? (
                  <>
                    {family.subscription.status === "trialing" ? "Free trial until" : "Membership through"} {longDate(family.subscription.currentPeriodEnd)}
                  </>
                ) : (
                  <>
                    {family.subscription.status === "trialing" ? "Free trial until" : "Renews"} {longDate(family.subscription.currentPeriodEnd)}
                    {family.subscription.status === "trialing" && ". Your first payment is that day."}
                  </>
                )}
              </p>
            )
          )}
          {!premium && (
            <p className="mt-2 font-read text-ink-soft">
              The free plan keeps the first {FREE_UNITS_PER_COURSE} units of each subject, the Daily Challenge, trophies, a summary of each report and the report card guide.
            </p>
          )}
          <ul className="mt-4 flex flex-col gap-1.5">
            {includedFor(family.country).map((x) => (
              <li key={x} className="flex gap-2">
                <span className="text-good">✓</span> {x}
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title={subscribed || paused ? "Manage" : paid ? "Your membership" : "Choose a plan"}>
          {inStoreApp ? (
            <p className="font-read">
              {paid || paused ? (
                "Billing changes aren't made in this app. Your membership stays on every device you sign in to."
              ) : (
                "This app can't take a payment. If your family has a membership, sign in with the same account and it shows up here."
              )}
            </p>
          ) : !family.account ? (
            <div className="flex flex-col gap-3">
              {offer === "trial" && <TrialTimeline compact headed={false} className="rounded-xl bg-paper px-3 py-3" />}
              <p className="font-read">Create a parent account, then pick monthly or yearly. You can subscribe without starting the free trial.</p>
              <a href="#/account?next=subscription" className="btn btn-good min-h-12 px-4 text-lg">
                Create an account to subscribe
              </a>
              <PlanChoices />
            </div>
          ) : paused ? (
            <div className="flex flex-col gap-3">
              <p className="font-read">Resume to open every unit again. You can also cancel for good from billing.</p>
              {hasPortal ? (
                <button type="button" disabled={busy} aria-busy={busy} className="rounded-xl bg-[#253047] px-4 py-3 font-bold text-white disabled:opacity-80" onClick={manageBilling}>
                  {busy ? "Opening billing…" : "Resume or manage billing"}
                </button>
              ) : billing?.dev ? (
                <button type="button" disabled={busy} className="rounded-xl bg-[#253047] px-4 py-3 font-bold text-white" onClick={() => void run(() => devBilling("resume"))}>
                  Resume (development mode)
                </button>
              ) : billing?.stripe ? (
                <p className="font-read">{`Your membership wasn't set up through card billing, so there is nothing to change here. Contact us if you need a hand.`}</p>
              ) : billing ? (
                <p className="font-read">{`Billing changes aren't available right now. Please try again later or contact us.`}</p>
              ) : (
                <>
                  <p className="font-read">{`We couldn't load your billing details. Check your connection and try again.`}</p>
                  <button type="button" className="rounded-xl border border-line px-4 py-3 font-semibold" onClick={() => void refreshAccount().then(onBilling)}>
                    Try again
                  </button>
                </>
              )}
            </div>
          ) : paid && !subscribed ? (
            <p className="font-read">
              {lifetime
                ? "Your code gives your family lifetime access. There's nothing to pay."
                : codeAccess
                  ? `Your code gives your family everything until ${longDate(family.accessUntil!)}. You can subscribe here when it ends.`
                  : "Your membership is active."}
            </p>
          ) : subscribed ? (
            <div className="flex flex-col gap-3">
              {!family.subscription?.cancelAt && family.subscription?.status !== "trialing" && (
                <p className="font-read text-ink-soft">Need a break instead of cancelling? You can pause billing for a while and resume later.</p>
              )}
              {hasPortal ? (
                <>
                  <button type="button" disabled={busy} aria-busy={busy} className="rounded-xl bg-[#253047] px-4 py-3 font-bold text-white disabled:opacity-80" onClick={manageBilling}>
                    {busy ? "Opening billing…" : "Manage billing, change plan or cancel"}
                  </button>
                  {!family.subscription?.cancelAt && family.subscription?.status !== "trialing" && (
                    <button type="button" disabled={busy} className="rounded-xl border border-line px-4 py-3 font-semibold" onClick={pauseBilling}>
                      Pause subscription
                    </button>
                  )}
                </>
              ) : billing?.dev ? (
                <>
                  {family.subscription?.status !== "trialing" && (
                    <button type="button" disabled={busy} className="rounded-xl border border-line px-4 py-3 font-semibold" onClick={() => void run(() => devBilling("pause"))}>
                      Pause (development mode)
                    </button>
                  )}
                  <button type="button" disabled={busy} className="rounded-xl border border-line px-4 py-3 font-semibold" onClick={() => void run(() => devBilling("cancel"))}>
                    Cancel (development mode)
                  </button>
                </>
              ) : billing?.stripe ? (
                <p className="font-read">{`Your membership wasn't set up through card billing, so there is nothing to change here. Contact us if you need a hand.`}</p>
              ) : billing ? (
                <p className="font-read">{`Billing changes aren't available right now. Please try again later or contact us.`}</p>
              ) : (
                <>
                  <p className="font-read">{`We couldn't load your billing details. Check your connection and try again.`}</p>
                  <button type="button" className="rounded-xl border border-line px-4 py-3 font-semibold" onClick={() => void refreshAccount().then(onBilling)}>
                    Try again
                  </button>
                </>
              )}
            </div>
          ) : hasOpenSubscription(family) ? (
            <p className="font-read">Your membership is still linked to this account. Open Manage billing if you need a hand.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {family.discount && (
                <p className="rounded-xl bg-good-soft p-3 font-semibold">
                  🎟️ Code {family.discount.code}: {family.discount.percentOff}% off is taken off at checkout.
                </p>
              )}
              {offer === "trial" && (
                <>
                  <TrialTimeline compact headed={false} className="rounded-xl bg-paper px-3 py-3" />
                  <p className="font-read">
                    {chargeAt
                      ? `Subscribing now keeps everything open and keeps your free days. Your card is saved at checkout and the first payment is on ${longDate(chargeAt)}, when the trial ends. Cancel before then and you pay nothing.`
                      : "Subscribing now keeps everything open. You're charged at checkout and the paid plan starts that day."}
                  </p>
                </>
              )}
              {needsEmail && billing?.stripe && (
                <div className="rounded-xl bg-[#fff6e5] p-3 text-sm">
                  <p className="font-semibold">Confirm your email to subscribe.</p>
                  <p className="text-ink-soft">We sent a link when you signed up. Receipts and renewals go to that address.</p>
                  <button
                    type="button"
                    disabled={resent !== "idle"}
                    className="mt-2 rounded-xl border border-line bg-white px-3 py-1.5 font-semibold disabled:opacity-60"
                    onClick={() => {
                      setResent("sending");
                      void resendVerification().then(
                        () => setResent("sent"),
                        () => setResent("idle"),
                      );
                    }}
                  >
                    {resent === "sent" ? "Sent. Check your inbox" : resent === "sending" ? "Sending…" : "Send the link again"}
                  </button>
                </div>
              )}
              <p className="text-sm text-ink-soft" data-testid="refund-promise">
                🛡️ Not for you? Ask within {REFUND_DAYS} days of any payment and we refund it in full, no reason needed.
              </p>
              <PlanChoices
                disabled={busy || (needsEmail && Boolean(billing?.stripe)) || (!billing?.stripe && !billing?.dev)}
                onPick={(interval) => void run(() => (billing?.stripe ? startCheckout(interval) : devBilling("subscribe", interval)))}
              />
              {billing?.dev && !billing.stripe && (
                <p className="rounded-xl bg-nudge-soft p-3 text-sm">
                  <b>Development mode:</b> Stripe isn&apos;t configured, so these buttons simulate a subscription. Set the Stripe environment variables to take real payments.
                </p>
              )}
              {!billing && <p className="text-sm text-ink-soft">Connecting… (subscriptions need an internet connection)</p>}
            </div>
          )}
          {error && <p className="mt-3 font-semibold text-nudge-dark">{error}</p>}
        </Panel>
        {family.account && !family.account.student && <ReferralPanel />}
        {family.account && !lifetime && !inIosApp && <RedeemPanel storeApp={inStoreApp} />}
        {!inStoreApp && (
          <Panel title="Give a gift">
            <p className="text-sm text-ink-soft">
              {say("Know a family who would love this? A gift is a year of the family plan, paid once, that arrives as a code you can pass on. It never renews.")}{" "}
              <a href="/account/gift/" className="font-semibold text-[#2f6fd6] underline">
                Give a year of {APP_NAME}
              </a>
            </p>
          </Panel>
        )}
      </div>
    </>
  );
}

/** The parent's invite link and what it has earned. */
function ReferralPanel() {
  const [info, setInfo] = useState<ReferralInfo | null>(null);
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    void loadReferral().then((r) => {
      setInfo(r);
      rememberMyInvite(r.code);
    }, () => setFailed(true));
  }, []);
  const link = info ? inviteLink(window.location.origin, info.code) : "";
  return (
    <Panel title="🎁 Share and get a free month">
      <p className="font-read">
        Share your link with another family. When they sign up and confirm their email, you get a free month. They don&apos;t need to pay anything.
      </p>
      {failed ? (
        <p className="mt-3 text-sm text-ink-soft">Your invite link needs an internet connection. Try again when you&apos;re online.</p>
      ) : !info ? (
        <p className="mt-3 text-sm text-ink-soft">Loading your link…</p>
      ) : (
        <div className="mt-3 flex flex-col gap-3">
          <input readOnly aria-label="Your invite link" value={link} onFocus={(e) => e.currentTarget.select()} className="rounded-xl border-2 border-line px-3 py-2 text-base" />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="rounded-xl bg-[#25b47e] px-4 py-2 font-bold text-[#0f172a]"
              onClick={() => {
                const done = () => {
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2500);
                };
                void navigator.clipboard?.writeText(link).then(done, () => {});
              }}
            >
              {copied ? "Copied!" : "Copy link"}
            </button>
            {typeof navigator !== "undefined" && "share" in navigator && (
              <button type="button" className="rounded-xl border border-line px-4 py-2 font-semibold" onClick={() => void navigator.share({ url: link, text: `Try ${APP_NAME} for free:` }).catch(() => {})}>
                Share…
              </button>
            )}
          </div>
          <p className="text-sm text-ink-soft">
            Your code: <b>{info.code}</b> · {info.joined} {info.joined === 1 ? "family has" : "families have"} joined · {info.monthsEarned} of {info.maxMonths} free months earned
          </p>
        </div>
      )}
    </Panel>
  );
}

/** A box for a code from a school, a partner or a gift: free access for a while, or a discount. */
function RedeemPanel({ storeApp = false }: { storeApp?: boolean }) {
  // A code from the sale banner is filled in, ready to redeem.
  const [code, setCode] = useState(() => savedPromoCode());
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const submit = async () => {
    setBusy(true);
    setMessage(null);
    try {
      const result = await redeemCode(code);
      setCode("");
      setMessage({
        ok: true,
        text:
          result.kind === "discount"
            ? storeApp
              ? `🎉 ${result.percentOff}% off is saved on your family account.`
              : `🎉 ${result.percentOff}% off is saved for when you subscribe.`
            : result.accessUntil >= LIFETIME_ACCESS
              ? "🎉 Your family has lifetime access."
              : `🎉 Everything is open until ${longDate(result.accessUntil)}.`,
      });
    } catch (e) {
      setMessage({ ok: false, text: (e as Error).message });
    } finally {
      setBusy(false);
    }
  };
  return (
    <Panel title="Have a code?">
      <form
        className="flex flex-col gap-3 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          if (code.trim()) void submit();
        }}
      >
        <label className="sr-only" htmlFor="redeem-code">
          Code
        </label>
        <input
          id="redeem-code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          maxLength={40}
          placeholder="ABCD-EFGH-JKMN"
          className="min-h-12 flex-1 rounded-xl border border-line px-3 font-mono text-lg uppercase"
        />
        <button type="submit" disabled={busy || !code.trim()} className="btn btn-good min-h-12 px-5 text-lg disabled:opacity-60">
          {busy ? "Checking…" : "Redeem"}
        </button>
      </form>
      <p className="mt-2 text-sm text-ink-soft">
        {storeApp
          ? "A code can give your family free access for a while. Each code works once per family."
          : "A code can give your family free access for a while, or money off when you subscribe. Each code works once per family."}
      </p>
      {message && (
        <p role="status" className={`mt-3 font-semibold ${message.ok ? "text-good-dark" : "text-nudge-dark"}`}>
          {message.text}
        </p>
      )}
    </Panel>
  );
}

function PlanChoices({ disabled, onPick }: { disabled?: boolean; onPick?: (interval: "month" | "year") => void }) {
  // A US family sees and pays US dollars; everyone else Canadian dollars.
  const prices = pricesFor(useStore((s) => s.family.country));
  return (
    <div className="flex flex-col gap-3">
      {(["year", "month"] as const).map((interval) => {
        const className = `flex items-center justify-between rounded-2xl border-2 px-4 py-3 text-left disabled:opacity-50 ${interval === "year" ? "border-[#25b47e] bg-good-soft" : "border-line"}`;
        const body = (
          <>
            <span>
              <span className="block text-lg font-bold">{interval === "year" ? "Subscribe yearly" : "Subscribe monthly"}</span>
              <span className="block text-sm text-ink-soft">{interval === "year" ? `${prices.year.note} · billed once a year` : "Cancel any time"}</span>
            </span>
            <span className="text-xl font-bold">{prices[interval].label}</span>
          </>
        );
        if (!onPick) {
          return (
            <a key={interval} href="#/account?next=subscription" className={className}>
              {body}
            </a>
          );
        }
        return (
          <button key={interval} type="button" disabled={disabled} onClick={() => onPick(interval)} className={className}>
            {body}
          </button>
        );
      })}
      <p className="text-sm text-ink-soft">Prices in {CURRENCY_NAME[prices.month.currency]}, {TAX_NOTE[prices.month.currency].long}. Payments are handled securely by Stripe; we never see your card details.</p>
    </div>
  );
}
