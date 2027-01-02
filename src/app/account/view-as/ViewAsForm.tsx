"use client";

import { useEffect, useState } from "react";
import { APP_NAME } from "@/lib/brand";
import { rememberTeacher } from "@/lib/teacherHint";
import { startViewing } from "@/lib/viewing";
import { LinkCard } from "../AccountLinkPage";

type State = { at: "ready" | "busy" | "none" | "ended" } | { at: "open"; email: string; teacher: boolean };

/** Where an admin's "View as This Family" link opens: starts the view-only session and downloads what the family has on the server. */
export function ViewAsForm() {
  const [token, setToken] = useState("");
  const [state, setState] = useState<State>({ at: "busy" });
  const [error, setError] = useState("");

  useEffect(() => {
    // After the #, so the one-time token never reaches a server log. Taken out of the address bar and history at once.
    const found = window.location.hash.slice(1);
    if (found) window.history.replaceState(null, "", window.location.pathname);
    queueMicrotask(() => {
      setToken(found === "ended" ? "" : found);
      setState({ at: found === "ended" ? "ended" : found ? "ready" : "none" });
    });
  }, []);

  async function open() {
    setState({ at: "busy" });
    setError("");
    try {
      // The app's code is big, so this page loads it only now.
      const [{ useStore }, { finishGoogleSignIn }] = await Promise.all([import("@/lib/store"), import("@/lib/account")]);
      await useStore.getState().init();
      const here = useStore.getState();
      if (here.profiles.length || here.family.account) throw new Error("This browser already has children or an account on it. Open the link in a private window, so nothing mixes.");
      const res = await fetch("/api/auth/view-as/", { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify({ token }) });
      const data = (await res.json().catch(() => ({}))) as { error?: string; email?: string; teacher?: boolean; until?: number };
      if (!res.ok || !data.email || !data.until) throw new Error(data.error ?? "Something went wrong. Please try again.");
      startViewing(data.email, data.until);
      if (data.teacher) rememberTeacher(true);
      await finishGoogleSignIn();
      setState({ at: "open", email: data.email, teacher: Boolean(data.teacher) });
    } catch (e) {
      setError((e as Error).message);
      setState({ at: "ready" });
    }
  }

  if (state.at === "ended" || state.at === "none")
    return (
      <LinkCard title={state.at === "ended" ? "Viewing ended" : "This link isn’t valid"}>
        <p className="font-read text-lg">{state.at === "ended" ? "The family’s data was cleared from this window. You can close it." : "Make a new link in the admin panel, under Users."}</p>
      </LinkCard>
    );
  if (state.at === "open")
    return (
      <LinkCard title="You’re viewing as a family">
        <p className="break-words font-read text-lg">
          <b>{state.email}</b>, view only, for up to an hour. Nothing you do is saved to their account.
        </p>
        {/* Plain links: each app starts fresh from what was just saved here. */}
        <a href="/parents/" className="btn btn-good min-h-14 text-xl">
          Open the parent area
        </a>
        <a href="/play/" className="btn min-h-14 text-xl">
          Open the kids’ app
        </a>
        {state.teacher && (
          <a href="/teachers/" className="btn min-h-14 text-xl">
            Open the teacher area
          </a>
        )}
      </LinkCard>
    );
  return (
    <LinkCard title="View as a family">
      <p className="font-read text-lg">For {APP_NAME} staff. This shows the apps as the family sees them. It is view only, and every viewing is recorded.</p>
      {error && (
        <p role="alert" className="font-semibold text-nudge-dark">
          {error}
        </p>
      )}
      <button type="button" disabled={state.at === "busy"} onClick={() => void open()} className="btn btn-good min-h-14 text-xl disabled:opacity-60">
        {state.at === "busy" ? "One moment…" : "Start viewing"}
      </button>
    </LinkCard>
  );
}
