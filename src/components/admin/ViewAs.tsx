"use client";

import { useState } from "react";
import { call } from "@/lib/classroom";

const btn = "min-h-11 rounded-xl px-4 font-bold disabled:opacity-50";
const field = "mt-1 min-h-11 rounded-xl border border-line bg-white px-3";

/** Makes a one-time link that opens the apps as this family sees them, view only, to reproduce a problem. */
export function ViewAs({ familyId }: { familyId: string }) {
  const [reason, setReason] = useState("");
  const [url, setUrl] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const make = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setNote("");
    setUrl("");
    try {
      const r = await call<{ url: string }>("/api/admin/users/", "POST", { familyId, action: "view-as", reason });
      setUrl(r.url);
    } catch (x) {
      setNote((x as Error).message);
    } finally {
      setBusy(false);
    }
  };
  const copy = () =>
    void navigator.clipboard.writeText(url).then(
      () => setNote("Copied."),
      () => setNote("Couldn't copy. Select the link and copy it."),
    );
  return (
    <div className="rounded-2xl border border-line bg-white p-5">
      <h3 className="text-xl font-bold">View as This Family</h3>
      <p className="mt-1 text-sm text-ink-soft">
        Opens the parent area and the kids&apos; app as they see them, including their children&apos;s practice. It is view only for an hour: nothing is saved, bought or emailed. It shows what our server has, so practice still waiting on their device is missing. Use it only to look into a problem. Each viewing is recorded.
      </p>
      <form onSubmit={(e) => void make(e)} className="mt-2 flex flex-wrap items-end gap-2">
        <label className="flex min-w-60 flex-1 flex-col text-sm font-semibold">
          Why are you viewing it?
          <input className={field} value={reason} maxLength={200} onChange={(e) => setReason(e.target.value)} autoComplete="off" />
        </label>
        <button disabled={busy || reason.trim().length < 3} className={`${btn} bg-[#4f8ef7] text-[#0f172a]`}>
          Make Link
        </button>
      </form>
      {url && (
        <div className="mt-3 flex flex-wrap items-end gap-2">
          <label className="flex min-w-60 flex-1 flex-col text-sm font-semibold">
            Open this in a private window within 5 minutes. It works once.
            <input className={`${field} font-mono`} readOnly value={url} onFocus={(e) => e.target.select()} />
          </label>
          <button type="button" className={`${btn} border border-line`} onClick={copy}>
            Copy Link
          </button>
        </div>
      )}
      {note && (
        <p role="status" className="mt-2">
          {note}
        </p>
      )}
    </div>
  );
}
