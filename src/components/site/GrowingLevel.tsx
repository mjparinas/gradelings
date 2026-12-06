"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

export interface LevelStep {
  icon: string;
  label: string;
}

/** How long each level shows before the next one grows in. */
export const GROW_STEP_MS = 550;

const useClientLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function motionAllowed(): boolean {
  return typeof window !== "undefined" && !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

/**
 * A report level that climbs from the first step to its own the first time it scrolls into view, so the
 * preview shows progress happening. The server draws the final level, reduced motion keeps it, and
 * screen readers only ever hear the final one.
 */
export function GrowingLevel({ steps, delay = 0 }: { steps: LevelStep[]; delay?: number }) {
  const final = steps.length - 1;
  const [shown, setShown] = useState(final);
  const ref = useRef<HTMLSpanElement>(null);

  useClientLayoutEffect(() => {
    const el = ref.current;
    if (!el || final === 0 || !motionAllowed() || typeof IntersectionObserver === "undefined") return;
    setShown(0);
    let timer = 0;
    const climb = (step: number) => {
      timer = window.setTimeout(() => {
        setShown(step);
        if (step < final) climb(step + 1);
      }, step === 1 ? GROW_STEP_MS + delay : GROW_STEP_MS);
    };
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      observer.disconnect();
      climb(1);
    }, { threshold: 0.6 });
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [final, delay]);

  const step = steps[shown];
  return (
    <span ref={ref} className="rounded-full bg-paper px-3 py-0.5 text-sm font-semibold">
      <span key={shown} aria-hidden="true" className={shown > 0 ? "inline-block motion-safe:animate-pop-in" : "inline-block"}>
        {step.icon} {step.label}
      </span>
      <span className="sr-only">{steps[final].label}</span>
    </span>
  );
}
