"use client";

import { useEffect, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { reportPaywallSeen } from "@/lib/appSignals";
import { lockedInterestLine, readLockedInterests } from "@/lib/lockedInterest";
import { reportUnitRefs } from "@/lib/reports";
import { almostFor, goalGradientStakeLine, lockingUnits, stakeFor, stakeLine, type ChildStake } from "@/lib/paywall";
import { canUse, upgradeOffer } from "@/lib/plan";
import { useFlag } from "@/lib/remoteFlags";
import { useSay } from "@/lib/say";
import { derivedFor, useProfiles, useStore } from "@/lib/store";
import { subjectGradesFor } from "@/lib/subjectGrades";
import { isStoreApp } from "@/lib/twa";
import { useNow } from "@/lib/useNow";

const noSubscribe = () => () => {};

/** Whether this family sees the full parent reports: members, the trial, or everyone while flag `members-reports` is off. */
export function useFullReports(): boolean {
  const family = useStore((s) => s.family);
  const on = useFlag("members-reports");
  return !on || canUse(family, "fullReports");
}

/**
 * In place of a members-only part of the reports: what it would show, with the child's own numbers, and a way to the
 * plan. The store apps name no payment and link nowhere (`isStoreApp`).
 */
export function MembersOnly({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  const family = useStore((s) => s.family);
  const say = useSay();
  const inStoreApp = useSyncExternalStore(noSubscribe, isStoreApp, () => false);
  const href = family.account ? "#/subscription" : "#/account?next=subscription";
  const signedIn = Boolean(family.account);
  useEffect(() => reportPaywallSeen("members-reports", signedIn), [signedIn]);
  return (
    <section className={`rounded-2xl border-2 border-dashed border-line bg-paper p-5 print:hidden ${className}`} data-members-only="">
      <h2 className="mb-2 text-xl font-bold">
        <span aria-hidden="true">🔒 </span>
        {say(title)}
      </h2>
      <div className="font-read text-ink-soft">{children}</div>
      {inStoreApp ? (
        <p className="mt-3 text-sm text-ink-soft">This part of the reports opens with a family membership.</p>
      ) : (
        <a href={href} className="btn btn-good mt-3 min-h-12 px-5 text-lg">
          See the family plan
        </a>
      )}
    </section>
  );
}

/** Each child's started units and those the free plan keeps closed, read from their practice on this device. */
export function useStakes(): ChildStake[] {
  const events = useStore((s) => s.events);
  const allProfiles = useStore((s) => s.profiles);
  const settings = useStore((s) => s.settings);
  const profiles = useProfiles();
  const levels = useFlag("subject-levels");
  return useMemo(
    () =>
      profiles.map((p) => {
        const d = derivedFor({ events, profiles: allProfiles }, p.id);
        const refs = reportUnitRefs(p.grade, p.framework, d.units, levels ? subjectGradesFor(p, settings[p.id]) : {});
        const rows = refs.map((ref) => ({ ref, attempts: d.units[ref.key]?.attempts ?? 0 }));
        const almost = almostFor(d.units, lockingUnits(rows, p.framework), p.framework, p.grade);
        return stakeFor(p.name, p.framework, rows, almost);
      }),
    [events, allProfiles, settings, profiles, levels],
  );
}

/** One line per child who would lose started units, for a family on the trial or the free plan. Nothing otherwise. */
export function StakeLines({ className = "" }: { className?: string }) {
  const family = useStore((s) => s.family);
  const on = useFlag("personal-paywall");
  const goalGradient = useFlag("goal-gradient-stakes");
  const say = useSay();
  const stakes = useStakes();
  const offer = upgradeOffer(family);
  if (!on || !offer) return null;
  const format = goalGradient ? goalGradientStakeLine : stakeLine;
  const lines = stakes.map((s) => format(s, offer)).filter((l): l is string => Boolean(l));
  if (!lines.length) return null;
  return (
    <ul className={`flex flex-col gap-1 font-read ${className}`} data-stakes="">
      {lines.map((l) => (
        <li key={l} className="flex gap-2">
          <span aria-hidden="true">{offer === "trial" ? "⏳" : "🔒"}</span> {say(l)}
        </li>
      ))}
    </ul>
  );
}

/**
 * One calm, factual line per child who recently tapped a locked unit or mode on this device
 * (flag `locked-interest`). Never shown in store apps or once the family has a paid plan.
 */
export function LockedInterestLines({ className = "" }: { className?: string }) {
  const family = useStore((s) => s.family);
  const on = useFlag("locked-interest");
  const profiles = useProfiles();
  const now = useNow();
  const inStoreApp = useSyncExternalStore(noSubscribe, isStoreApp, () => false);
  const offer = upgradeOffer(family);
  const lines = useMemo(() => {
    if (!on || !offer || inStoreApp) return [];
    const map = readLockedInterests(now);
    return profiles
      .map((p) => {
        const entry = map[p.id];
        return entry ? lockedInterestLine(p.name, entry.label, entry.at, now) : null;
      })
      .filter((l): l is string => Boolean(l));
  }, [on, offer, inStoreApp, profiles, now]);
  if (!lines.length) return null;
  return (
    <ul className={`flex flex-col gap-1 font-read ${className}`} data-locked-interest="">
      {lines.map((l) => (
        <li key={l} className="flex gap-2">
          <span aria-hidden="true">👀</span> {l}
        </li>
      ))}
    </ul>
  );
}
