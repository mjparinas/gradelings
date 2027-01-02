// @vitest-environment jsdom
import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({ wipe: vi.fn(async () => undefined), finish: vi.fn(async () => undefined), state: { profiles: [] as unknown[], family: {} as { account?: unknown } } }));
vi.mock("@/lib/store", () => ({ useStore: { getState: () => ({ ...h.state, init: async () => undefined, wipeDevice: h.wipe }) } }));
vi.mock("@/lib/account", () => ({ finishGoogleSignIn: h.finish }));

import { ViewAsForm } from "@/app/account/view-as/ViewAsForm";
import { parseViewing, startViewing, viewingMark } from "@/lib/viewing";
import { ViewingBanner } from "./ViewingBanner";

const HOUR = 3_600_000;
let fetched: { url: string; body: unknown }[];
let reply: () => Response;
beforeEach(() => {
  localStorage.clear();
  h.wipe.mockClear();
  h.finish.mockClear();
  h.state = { profiles: [], family: {} };
  fetched = [];
  reply = () => Response.json({ email: "pat@example.com", teacher: false, until: Date.now() + HOUR });
  vi.stubGlobal("fetch", async (url: string, init?: RequestInit) => {
    fetched.push({ url, body: init?.body ? JSON.parse(String(init.body)) : undefined });
    return reply();
  });
  // jsdom can't navigate; leaving is the last thing stopViewing does.
  vi.spyOn(console, "error").mockImplementation(() => undefined);
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("ViewingBanner", () => {
  it("shows nothing to a family", () => {
    const { container } = render(<ViewingBanner />);
    expect(container).toBeEmptyDOMElement();
    for (const bad of ["", "{", "null", "{}", '{"email":1,"until":2}']) expect(parseViewing(bad)).toBeNull();
  });

  it("says whose account it is, and clears this window when viewing stops", async () => {
    startViewing("pat@example.com", Date.now() + HOUR);
    render(<ViewingBanner />);
    expect(screen.getByRole("region", { name: "Viewing as a family" })).toHaveTextContent("Viewing as pat@example.com. View only: nothing you do here is saved.");
    await userEvent.click(screen.getByRole("button", { name: "Stop viewing" }));
    await waitFor(() => expect(viewingMark()).toBe(""));
    expect(fetched[0].url).toBe("/api/auth/logout/");
    expect(h.wipe).toHaveBeenCalledTimes(1);
  });

  it("clears this window by itself when the hour is up", async () => {
    vi.useFakeTimers();
    startViewing("pat@example.com", Date.now() + 1000);
    render(<ViewingBanner />);
    await act(() => vi.advanceTimersByTimeAsync(900));
    expect(h.wipe).not.toHaveBeenCalled();
    await act(() => vi.advanceTimersByTimeAsync(200));
    vi.useRealTimers();
    await waitFor(() => expect(h.wipe).toHaveBeenCalledTimes(1));
  });
});

describe("the link's page", () => {
  const at = (hash: string) => window.history.replaceState(null, "", `/account/view-as/${hash}`);

  it("takes the token out of the address bar, starts viewing and offers the apps", async () => {
    at("#one-time");
    render(<ViewAsForm />);
    const start = await screen.findByRole("button", { name: "Start viewing" });
    expect(window.location.hash).toBe("");
    await userEvent.click(start);
    expect(await screen.findByRole("link", { name: "Open the parent area" })).toHaveAttribute("href", "/parents/");
    expect(screen.queryByRole("link", { name: "Open the teacher area" })).not.toBeInTheDocument();
    expect(fetched).toEqual([{ url: "/api/auth/view-as/", body: { token: "one-time" } }]);
    expect(h.finish).toHaveBeenCalledTimes(1);
    expect(parseViewing(viewingMark())?.email).toBe("pat@example.com");
  });

  it("won't mix with children already on this browser, and doesn't use the link up", async () => {
    h.state.profiles = [{}];
    at("#one-time");
    render(<ViewAsForm />);
    await userEvent.click(await screen.findByRole("button", { name: "Start viewing" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Open the link in a private window");
    expect(fetched).toEqual([]);
  });

  it("says why a link doesn't work", async () => {
    reply = () => Response.json({ error: "This link has expired or was already used." }, { status: 400 });
    at("#old");
    render(<ViewAsForm />);
    await userEvent.click(await screen.findByRole("button", { name: "Start viewing" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("expired or was already used");
    expect(viewingMark()).toBe("");
  });

  it("explains an empty address and a finished viewing", async () => {
    at("");
    const { unmount } = render(<ViewAsForm />);
    expect(await screen.findByRole("heading", { name: "This link isn’t valid" })).toBeInTheDocument();
    unmount();
    at("#ended");
    render(<ViewAsForm />);
    expect(await screen.findByRole("heading", { name: "Viewing ended" })).toBeInTheDocument();
  });
});
