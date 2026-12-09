import { trialTimelineSteps } from "@/lib/trialTimeline";

/**
 * Vertical "how the free trial works" steps. Used on the public pricing page and
 * (compact) on Subscription for trial families. Numbers come from `trialTimelineSteps`.
 */
export function TrialTimeline({
  className = "",
  compact = false,
  headed = true,
  id = "trial-timeline",
}: {
  className?: string;
  /** Tighter spacing for the Parent area Subscription panel. */
  compact?: boolean;
  /** When false, omit the heading (a Panel or page already titled the block). */
  headed?: boolean;
  id?: string;
}) {
  const steps = trialTimelineSteps();
  return (
    <section className={className} aria-labelledby={headed ? id : undefined} aria-label={headed ? undefined : "How your free trial works"}>
      {headed && (
        <h2 id={id} className={compact ? "text-xl font-bold" : "text-2xl font-bold"}>
          How your free trial works
        </h2>
      )}
      <ol className={`flex flex-col ${headed ? (compact ? "mt-3" : "mt-4") : ""}`}>
        {steps.map((step, i) => {
          const last = i === steps.length - 1;
          return (
            <li key={step.when} className="flex gap-3">
              <div className="flex w-10 shrink-0 flex-col items-center" aria-hidden="true">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${
                    i === 0 ? "bg-good text-[#0f172a]" : "bg-[#253047] text-white"
                  }`}
                >
                  {i + 1}
                </span>
                {!last && <span className={`w-0.5 flex-1 ${compact ? "min-h-4" : "min-h-6"} bg-[#253047]/40`} />}
              </div>
              <div className={last ? (compact ? "pb-0" : "pb-1") : compact ? "pb-4" : "pb-6"}>
                <p className="font-bold">{step.when}</p>
                <p className={`font-read text-ink-soft ${compact ? "text-sm" : "text-lg"}`}>{step.what}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
