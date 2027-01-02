"use client";

import { countryOf } from "@/lib/country";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { DELETE_GRACE_DAYS } from "@/lib/accountDeletion";
import { withdrawConsent } from "@/lib/account";
import { APP_NAME } from "@/lib/brand";
import { consentNeeded } from "@/lib/coppa";
import * as localdb from "@/lib/localdb";
import { useStore } from "@/lib/store";
import { syncNow } from "@/lib/sync";
import { Dialog } from "../ui";
import { Panel } from "./common";

/** What we store, export and erase-this-device, on the Account page. */
export function PrivacyPanels() {
  const [confirm, setConfirm] = useState(false);
  const [withdraw, setWithdraw] = useState(false);
  const [withdrawError, setWithdrawError] = useState<string | null>(null);
  const wipe = useStore((s) => s.wipeDevice);
  const family = useStore((s) => s.family);
  const usConsent = countryOf(family).parentalConsent && Boolean(family.consentAt) && Boolean(family.account) && !family.account?.student;
  const router = useRouter();
  // Answers the account doesn't have yet, found when Erase is tapped. Set means the parent was warned once.
  const [unsent, setUnsent] = useState<number | null>(null);
  const [erasing, setErasing] = useState(false);
  // A US family's practice stays on the device until a parent gives permission, so there is no other copy of it.
  const onlyHere = !family.account || consentNeeded(family);

  const erase = async () => {
    setErasing(true);
    try {
      if (!onlyHere && unsent === null) {
        await syncNow();
        const waiting = (await localdb.unsyncedEvents(5000)).length;
        if (waiting > 0) return setUnsent(waiting);
      }
      await wipe();
      router.push("/play/");
    } finally {
      setErasing(false);
    }
  };
  const closeErase = () => {
    setConfirm(false);
    setUnsent(null);
  };

  const exportData = () => {
    const s = useStore.getState();
    const data = {
      exportedAt: new Date().toISOString(),
      app: APP_NAME,
      family: { country: s.family.country ?? "CA", consentAt: s.family.consentAt ? new Date(s.family.consentAt).toISOString() : null },
      profiles: s.profiles,
      settings: s.settings,
      events: s.events,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${APP_NAME.toLowerCase()}-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <Panel title="🔐 What we store">
        <ul className="flex list-disc flex-col gap-2 pl-5 font-read text-ink-soft">
          <li>A first name (or nickname), grade, optional birth year and avatar for each child.</li>
          <li>Practice results: which unit, right or wrong, and how long it took. No photos or voice recordings. In Grades 5 to 9 a child may type a short answer on some questions; we only keep it when it is wrong, and only up to 30 characters.</li>
          <li>Your email and a securely hashed password if you create an account.</li>
          <li>No ads, and we never sell data.</li>
        </ul>
      </Panel>
      <Panel title="Your data, your choice">
        <div className="flex flex-col gap-3">
          <button type="button" className="rounded-xl bg-[#4f8ef7] px-4 py-2.5 font-bold text-[#0f172a]" onClick={exportData}>
            ⬇️ Download all data (JSON)
          </button>
          <button type="button" className="rounded-xl border border-[#e57a12] px-4 py-2.5 font-semibold text-nudge-dark" onClick={() => setConfirm(true)}>
            Erase everything on this device
          </button>
          <p className="text-sm text-ink-soft">If you have an account, “Delete account” on this page erases the data on our servers too, {DELETE_GRACE_DAYS} days later.</p>
        </div>
      </Panel>
      {usConsent && (
        <Panel title="Your permission (United States)">
          <p className="font-read text-ink-soft">
            You gave permission on {new Date(family.consentAt!).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })} for us to keep your children’s information so it syncs. You can withdraw it at any time: we delete your children’s information from our servers and stop syncing it. This device keeps its copy.
          </p>
          <button type="button" className="mt-3 rounded-xl border border-[#e57a12] px-4 py-2.5 font-semibold text-nudge-dark" onClick={() => setWithdraw(true)}>
            Withdraw permission
          </button>
        </Panel>
      )}
      <Dialog open={withdraw} title="Withdraw your permission?" onClose={() => setWithdraw(false)}>
        <p className="mb-4 font-read text-ink-soft">We’ll delete your children’s profiles and progress from our servers straight away, and stop syncing them. Your account and plan stay.</p>
        {withdrawError && (
          <p role="alert" className="mb-3 font-semibold text-nudge-dark">
            {withdrawError}
          </p>
        )}
        <div className="flex flex-col gap-3">
          <button
            type="button"
            className="btn btn-nudge min-h-14 text-xl"
            onClick={() =>
              void withdrawConsent().then(
                () => setWithdraw(false),
                (e: Error) => setWithdrawError(e.message),
              )
            }
          >
            Yes, withdraw
          </button>
          <button type="button" className="btn min-h-14 text-xl" onClick={() => setWithdraw(false)}>
            Cancel
          </button>
        </div>
      </Dialog>
      <Dialog open={confirm} title="Erase this device?" onClose={closeErase}>
        <p className="mb-4 font-read text-ink-soft">
          Removes every child, all progress and settings from this device.{" "}
          {!onlyHere
            ? "Your account keeps its copy, which comes back when you sign in."
            : family.account
              ? "Your account has no copy, because you haven't given permission to sync your children's practice yet. This can't be undone."
              : "There is no account on this device, so there is no other copy. This can't be undone."}
        </p>
        {unsent !== null && (
          <p role="alert" className="mb-4 font-semibold text-nudge-dark">
            {unsent === 1 ? "1 piece" : `${unsent.toLocaleString("en-CA")} pieces`} of practice haven&apos;t reached your account yet. Connect to the internet and try again later, or erase now and lose {unsent === 1 ? "it" : "them"}.
          </p>
        )}
        <div className="flex flex-col gap-3">
          <button
            type="button"
            disabled={erasing}
            className="btn btn-nudge min-h-14 text-xl"
            onClick={() => void erase()}
          >
            {erasing ? "One moment…" : unsent !== null ? "Erase anyway" : "Yes, erase"}
          </button>
          <button type="button" className="btn min-h-14 text-xl" onClick={closeErase}>
            Cancel
          </button>
        </div>
      </Dialog>
    </>
  );
}
