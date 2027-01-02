"use client";

import { useEffect, useSyncExternalStore } from "react";
import { parseViewing, stopViewing, viewingMark } from "@/lib/viewing";

const noSubscribe = () => () => undefined;

/** Shown over the apps while an admin views them as a family: whose account it is, and that nothing is saved. */
export function ViewingBanner() {
  const mark = useSyncExternalStore(noSubscribe, viewingMark, () => "");
  const viewing = mark ? parseViewing(mark) : null;
  const until = viewing?.until;
  useEffect(() => {
    if (!until) return;
    // The server ends the session then; the family's data shouldn't stay behind in this window.
    const timer = setTimeout(() => void stopViewing(), Math.max(0, until - Date.now()));
    return () => clearTimeout(timer);
  }, [until]);
  if (!viewing) return null;
  return (
    <div role="region" aria-label="Viewing as a family" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 bg-[#0f172a] px-4 py-2 text-center text-white print:hidden">
      <p className="break-all font-semibold">Viewing as {viewing.email}. View only: nothing you do here is saved.</p>
      <button type="button" className="min-h-12 rounded-xl border border-white px-4 font-bold" onClick={() => void stopViewing()}>
        Stop viewing
      </button>
    </div>
  );
}
