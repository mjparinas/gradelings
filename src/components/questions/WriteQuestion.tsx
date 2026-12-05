"use client";

import { useEffect, useRef, useState } from "react";
import type { WriteQuestion as Q } from "@/content/types";
import { replay } from "@/lib/juice";
import { onControl, shortcutBlocked } from "@/lib/keys";
import { sounds } from "@/lib/sound";
import { isRightTypedAnswer, WRITE_ENTRY_MAX } from "@/lib/typedAnswer";
import { CheckButton } from "./CheckButton";
import { isLocked, type QuestionProps } from "./types";

export function isRightWriteAnswer(q: Q, entry: string): boolean {
  return isRightTypedAnswer(q.answer, entry, q.accept ?? []);
}

export function WriteQuestion({ q, status, onAttempt }: QuestionProps<Q>) {
  const [entry, setEntry] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const locked = isLocked(status);
  const shown = status === "revealed" ? q.answer : entry;

  useEffect(() => {
    if (!locked) input.current?.focus();
  }, [locked, q.answer]);

  const submit = (el: Element | null) => {
    if (locked || !entry.trim()) return;
    const ok = isRightWriteAnswer(q, entry);
    if (!ok) replay(box.current, "animate-shake");
    // Keep the text on a miss so the child can edit; clearing felt harsh for first typing.
    onAttempt(ok, el, entry.trim());
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (locked || shortcutBlocked(e)) return;
      // Enter outside the field (e.g. after Tab to Check) is handled by CheckButton.
      if (e.key === "Enter" && !onControl(e) && document.activeElement === input.current) {
        e.preventDefault();
        submit(box.current);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center gap-4">
      <div
        ref={box}
        className={`flex w-full items-center rounded-2xl border-4 bg-white px-3 py-2 ${
          status === "correct" ? "border-good" : status === "revealed" ? "border-help" : "border-line"
        }`}
      >
        {status === "revealed" || status === "correct" ? (
          <p
            className={`w-full px-2 py-3 text-center font-read text-3xl font-bold ${
              status === "correct" ? "text-good-dark" : "text-[#2f6fd6]"
            }`}
            aria-live="polite"
          >
            {shown}
          </p>
        ) : (
          <input
            ref={input}
            type="text"
            inputMode="text"
            enterKeyHint="done"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            maxLength={WRITE_ENTRY_MAX}
            disabled={locked}
            value={entry}
            onChange={(e) => setEntry(e.target.value.slice(0, WRITE_ENTRY_MAX))}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                submit(box.current);
              }
            }}
            placeholder="Type your answer"
            aria-label="Your answer"
            className="min-h-16 w-full bg-transparent px-2 py-2 text-center font-read text-3xl font-bold text-ink outline-none placeholder:font-semibold placeholder:text-ink/25"
          />
        )}
      </div>
      {status !== "revealed" && status !== "correct" && (
        <CheckButton
          ready={!locked && Boolean(entry.trim())}
          onCheck={(el) => {
            sounds.tap();
            submit(el);
          }}
        />
      )}
    </div>
  );
}
