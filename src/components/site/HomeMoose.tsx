"use client";

import { useEffect, useState } from "react";
import { isOn } from "@/lib/deviceFlags";
import { sounds } from "@/lib/sound";
import { Critter } from "../Critter";

/** How long the home page must sit untouched before the moose strolls past. */
export const MOOSE_IDLE_MS = 20_000;

/**
 * The app's polite moose, on the home page: once per visit, if nobody taps, types or scrolls for a while, Maple
 * strolls along the bottom. Tapping says sorry. Never with reduced motion, and only the moose itself takes taps.
 */
export function HomeMoose() {
  const [show, setShow] = useState(false);
  const [sorry, setSorry] = useState(false);

  useEffect(() => {
    if (!isOn("secrets") || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const events = ["pointerdown", "keydown", "scroll"] as const;
    const stopListening = () => {
      for (const e of events) window.removeEventListener(e, reset);
    };
    const stroll = () => {
      stopListening();
      setShow(true);
    };
    let timer = window.setTimeout(stroll, MOOSE_IDLE_MS);
    function reset() {
      window.clearTimeout(timer);
      timer = window.setTimeout(stroll, MOOSE_IDLE_MS);
    }
    for (const e of events) window.addEventListener(e, reset, { passive: true });
    return () => {
      window.clearTimeout(timer);
      stopListening();
    };
  }, []);

  if (!show) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 overflow-hidden pt-10 print:hidden">
      <div className="animate-cross flex items-end" style={{ animationDuration: "9s" }} onAnimationEnd={() => setShow(false)}>
        <button
          type="button"
          aria-label="A moose strolls by. Say hello"
          className="pointer-events-auto relative min-h-12 min-w-12"
          onClick={() => {
            setSorry(true);
            sounds.pop(2);
          }}
        >
          {sorry && <span className="absolute -top-6 left-1/2 -translate-x-1/2 rounded-full bg-white px-3 py-1 text-lg font-bold shadow">Sorry!</span>}
          <span className={sorry ? "inline-block origin-bottom rotate-12" : "inline-block"}>
            <Critter id="maple" mood={sorry ? "wave" : "happy"} size={84} />
          </span>
        </button>
      </div>
    </div>
  );
}
