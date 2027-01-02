"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { deleteAccount, loadSecurity } from "@/lib/account";
import { DELETE_GRACE_DAYS, DELETE_PHRASE, isDeletePhrase } from "@/lib/accountDeletion";
import { CONTACT_EMAIL } from "@/lib/brand";
import { consentNeeded } from "@/lib/coppa";
import { useProfiles, useStore } from "@/lib/store";
import { Dialog } from "../ui";

const field = "mt-1 w-full rounded-xl border-2 border-line px-3 py-2 text-lg";

/** "Maya", "Maya and Ben", "Maya, Ben and Lee". */
const joinNames = (names: string[]) => (names.length < 2 ? (names[0] ?? "") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`);

/** Deleting the account: says whose practice goes and when, and asks for a typed phrase and the password. */
export function DeleteAccountDialog({ onClose }: { onClose: () => void }) {
  const family = useStore((s) => s.family);
  const names = useProfiles().map((p) => p.name);
  const adult = Boolean(family.account?.adult);
  // A US family's practice stays on the device until a parent gives permission, so waiting doesn't keep a copy of it.
  const onlyHere = consentNeeded(family);
  const [phrase, setPhrase] = useState("");
  const [secret, setSecret] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  // An account made with Google has no password, so deleting it asks for the email address instead.
  const [hasPassword, setHasPassword] = useState(true);
  const router = useRouter();
  useEffect(() => {
    void loadSecurity().then((d) => setHasPassword(d.hasPassword), () => undefined);
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await deleteAccount(phrase, secret, !hasPassword);
      router.push("/play/");
    } catch (x) {
      setError((x as Error).message);
      setBusy(false);
    }
  };
  const whose = names.length ? `${joinNames(names)}’s practice` : "your children’s practice";

  return (
    <Dialog open title={adult ? "Leave this family?" : "Delete your account?"} onClose={busy ? () => undefined : onClose}>
      <form onSubmit={(e) => void submit(e)} className="flex flex-col gap-3 text-left">
        {adult ? (
          <p className="font-read text-ink-soft">This deletes your own sign-in straight away and clears this device. The children and their progress stay with the person who made the account.</p>
        ) : (
          <ul className="flex list-disc flex-col gap-1 pl-5 font-read text-ink-soft">
            <li>
              This deletes <b>{whose}</b>: every level, trophy and report.
            </li>
            <li>Your plan stops renewing, and everyone is signed out on every device.</li>
            {onlyHere ? (
              <li>
                <b>The practice is saved only on this device</b>, because you haven&apos;t given permission to sync it. It is erased from here now, and we can&apos;t bring it back.
              </li>
            ) : (
              <li>
                We keep the account locked for {DELETE_GRACE_DAYS} days in case this was a mistake, then erase it for good. To get it back before then, write to {CONTACT_EMAIL}.
              </li>
            )}
          </ul>
        )}
        <label className="font-semibold">
          Type “{DELETE_PHRASE}” to confirm
          <input className={field} autoComplete="off" autoCapitalize="none" value={phrase} onChange={(e) => setPhrase(e.target.value)} />
        </label>
        <label className="font-semibold">
          {hasPassword ? "Password" : "Email address"}
          <input className={field} type={hasPassword ? "password" : "email"} autoComplete={hasPassword ? "current-password" : "email"} value={secret} onChange={(e) => setSecret(e.target.value)} />
        </label>
        {error && (
          <p role="alert" className="text-nudge-dark">
            {error}
          </p>
        )}
        <button disabled={busy || !isDeletePhrase(phrase) || !secret} className="btn btn-nudge min-h-14 text-xl disabled:opacity-50">
          {busy ? "One moment…" : "Delete my account"}
        </button>
        <button type="button" disabled={busy} className="btn min-h-14 text-xl" onClick={onClose}>
          Cancel
        </button>
      </form>
    </Dialog>
  );
}
