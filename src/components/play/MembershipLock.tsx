"use client";

import { useEffect, useSyncExternalStore } from "react";
import { reportPaywallSeen } from "@/lib/appSignals";
import { recordLockedInterest } from "@/lib/lockedInterest";
import { useFlag } from "@/lib/remoteFlags";
import { useStore } from "@/lib/store";
import { SUBSCRIBE_HREF } from "@/lib/plan";
import { isStoreApp } from "@/lib/twa";
import { Dialog } from "../ui";
import { Companion } from "./Companion";

const noSubscribe = () => () => {};

/** Shown when a child opens something the free plan doesn't include. Kids can't buy; a grown-up subscribes from the parent area. */
export function MembershipLock({ open, onClose, item }: { open: boolean; onClose: () => void; item?: string }) {
  const inStoreApp = useSyncExternalStore(noSubscribe, isStoreApp, () => false);
  const signedIn = useStore((s) => Boolean(s.family.account));
  const activeId = useStore((s) => s.activeId);
  const rememberInterest = useFlag("locked-interest");
  useEffect(() => {
    if (open) reportPaywallSeen("locked-unit", signedIn);
    if (open && rememberInterest && activeId && item) recordLockedInterest(activeId, item);
  }, [open, signedIn, rememberInterest, activeId, item]);
  return (
    <Dialog open={open} title="Ask a grown-up" onClose={onClose}>
      <div className="mb-4 flex justify-center">
        <Companion mood="think" size={110} />
      </div>
      <p className="mb-5 font-read text-lg text-ink-soft">
        {inStoreApp ? (
          "This part opens with a family membership. Ask a grown-up about it."
        ) : (
          "This part opens with a family membership. A grown-up can subscribe in the grown-ups area."
        )}
      </p>
      {!inStoreApp && (
        <a href={SUBSCRIBE_HREF} className="btn mb-3 min-h-14 w-full text-xl">
          Grown-ups: subscribe
        </a>
      )}
      <button type="button" className="btn btn-good min-h-14 w-full text-xl" onClick={onClose}>
        OK
      </button>
    </Dialog>
  );
}
