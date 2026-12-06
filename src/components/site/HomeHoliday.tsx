"use client";

import { useEffect } from "react";
import type { CountryCode } from "@/lib/country";
import { isOn } from "@/lib/deviceFlags";
import { HOLIDAYS, holidayOn, setCurrentHoliday } from "@/lib/holidays";
import { dayKey } from "@/lib/model";
import { readRegionHint } from "@/lib/regionHint";

/** The visitor's country for the holiday dates (Thanksgiving differs): US when the last region page read was a US state's. */
export function visitorCountry(usFrameworks: readonly string[]): CountryCode {
  const hint = readRegionHint();
  return hint && usFrameworks.includes(hint.framework) ? "US" : "CA";
}

/**
 * The home page wears the same holiday theme as the apps (the ribbon, the tinted page and the characters' hats),
 * picked from the visitor's own date after mount, and taken off again when they leave the page.
 */
export function HomeHoliday({ usFrameworks }: { usFrameworks: readonly string[] }) {
  useEffect(() => {
    if (!isOn("holiday-themes")) return;
    const holiday = holidayOn(dayKey(Date.now()), visitorCountry(usFrameworks));
    if (!holiday) return;
    const root = document.documentElement.classList;
    root.add("holiday", `holiday-${holiday.id}`);
    setCurrentHoliday(holiday.id);
    return () => {
      root.remove("holiday", ...HOLIDAYS.map((h) => `holiday-${h.id}`));
      setCurrentHoliday(null);
    };
  }, [usFrameworks]);
  return null;
}
