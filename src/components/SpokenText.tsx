"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { getSpokenMark, spokenTextMatches, subscribeSpokenMark } from "@/lib/spokenWord";

/** Text that underlines the word read-aloud is saying. Left as plain text while nothing is being read. */
export function SpokenText({ text, region, offset = 0 }: { text: string; region: string; offset?: number }) {
  const mark = useSyncExternalStore(subscribeSpokenMark, getSpokenMark, () => null);
  const inRegion = mark?.region === region;
  const tapped = !!mark && !mark.region && spokenTextMatches(text, mark.text);
  if (!mark || (!inRegion && !tapped)) return text;

  const parts: ReactNode[] = [];
  const re = /\S+|\s+/g;
  let key = 0;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    const token = m[0];
    if (/^\s+$/.test(token)) {
      parts.push(token);
      continue;
    }
    const start = offset + m.index;
    const end = start + token.length;
    const on = (inRegion && mark.start < end && mark.end > start) || (tapped && mark.start < m.index + token.length && mark.end > m.index);
    parts.push(
      on ? (
        <span key={key++} className="spoken-word" data-spoken="word">
          {token}
        </span>
      ) : (
        <span key={key++}>{token}</span>
      ),
    );
  }
  return <span>{parts}</span>;
}
