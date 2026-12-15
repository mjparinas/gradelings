"use client";

import { useMemo, useSyncExternalStore } from "react";
import { dayKey } from "@/lib/model";
import { findPeakMoment, peakMomentHeading } from "@/lib/paywall";
import { firstChargeAt, FREE_UNITS_PER_COURSE, hadPaidSubscription, MAX_CHILDREN, pricesFor, REFUND_DAYS, TAX_NOTE, trialDaysLeft, upgradeOffer } from "@/lib/plan";
import { useFlag } from "@/lib/remoteFlags";
import { reportUnitRefs } from "@/lib/reports";
import { useRoute } from "@/lib/router";
import { useSay } from "@/lib/say";
import { derivedFor, useProfiles, useStore } from "@/lib/store";
import { subjectGradesFor } from "@/lib/subjectGrades";
import { isStoreApp } from "@/lib/twa";
import { useNow } from "@/lib/useNow";
import { LockedInterestLines, StakeLines } from "./MembersOnly";

const noSubscribe = () => () => {};

/** A subscribe prompt on every parent screen except the subscribe page itself. None in the store apps. */
export function UpgradeBanner() {
  const family = useStore((s) => s.family);
  const events = useStore((s) => s.events);
  const allProfiles = useStore((s) => s.profiles);
  const settings = useStore((s) => s.settings);
  const profiles = useProfiles();
  const offer = upgradeOffer(family);
  const { path } = useRoute();
  const say = useSay();
  const now = useNow();
  const peakOn = useFlag("peak-moment-banner");
  const levels = useFlag("subject-levels");
  const inStoreApp = useSyncExternalStore(noSubscribe, isStoreApp, () => true);

  const peak = useMemo(() => {
    if (!peakOn || !offer || inStoreApp || path[0] === "subscription") return null;
    const children = profiles.map((p) => {
      const d = derivedFor({ events, profiles: allProfiles }, p.id);
      const week = Array.from({ length: 7 }, (_, i) => d.days[dayKey(now - i * 86_400_000)]);
      const refs = reportUnitRefs(p.grade, p.framework, d.units, levels ? subjectGradesFor(p, settings[p.id]) : {});
      return { name: p.name, framework: p.framework, grade: p.grade, week, units: d.units, refs };
    });
    return findPeakMoment(children, now);
  }, [peakOn, offer, inStoreApp, path, profiles, events, allProfiles, settings, levels, now]);

  if (!offer || path[0] === "subscription") return null;
  // Google Play and the App Store don't allow pointing to a payment outside the app, so the store apps show no subscribe prompt.
  if (inStoreApp) return null;

  const href = family.account ? "#/subscription" : "#/account?next=subscription";
  const days = trialDaysLeft(family);
  const prices = pricesFor(family.country);
  const heading = peak
    ? say(peakMomentHeading(peak, offer))
    : offer === "trial"
      ? "Subscribe before the trial ends"
      : "Subscribe to unlock the full app";
  return (
    <section className="mb-5 rounded-2xl border-2 border-[#25b47e] bg-good-soft p-5">
      <h2 className="text-xl font-bold">{heading}</h2>
      <p className="mt-1 font-read">
        {offer === "trial" ? (
          <>
            {days} {days === 1 ? "day" : "days"} of full access left. Subscribe now and every unit, mode and game stays open for up to {MAX_CHILDREN} children. {prices.year.label} ({prices.year.note}) or {prices.month.label}, {TAX_NOTE[prices.month.currency].short}.
          </>
        ) : (
          <>
            The first {FREE_UNITS_PER_COURSE} units of each subject stay free. A family plan opens every unit, Adventure, Review, Speed Run, Challenge and the games for up to {MAX_CHILDREN} children. {prices.year.label} ({prices.year.note}) or {prices.month.label}, {TAX_NOTE[prices.month.currency].short}.
          </>
        )}
      </p>
      <StakeLines className="mt-2" />
      <LockedInterestLines className="mt-2" />
      <p className="mt-1 text-sm text-ink-soft">Not for you? Ask within {REFUND_DAYS} days of any payment for a full refund.</p>
      {offer === "trial" && (
        <p className="mt-1 text-sm text-ink-soft">
          {firstChargeAt(family.trialEndsAt, hadPaidSubscription(family.subscription?.status))
            ? "You keep your free days: the first payment is when the trial ends."
            : "You're charged at checkout. The paid plan starts that day."}
        </p>
      )}
      <a href={href} className="btn btn-good mt-3 min-h-12 px-5 text-lg">
        {family.account ? "Subscribe" : "Create an account to subscribe"}
      </a>
    </section>
  );
}
