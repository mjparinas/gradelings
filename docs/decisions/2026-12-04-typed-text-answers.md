# Typed text answers (keyboard)

**Owner decision, December 4, 2026.** Grades 5 to 9 may type a short word or phrase on a **closed** question using the device keyboard (`kind: "write"`). This is a deliberate exception to the older “no free text from children” rule.

## Why

Older students are ready to type; tap-only and word-bank kinds are not always the best fit for naming a term, a capital or a short phrase. Numeric typing already exists as `input` (on-screen keypad, Grade 1+). This adds short **text** answers, not essays.

## Rules

- **Grades 5–9 only** (`big` age band). Fairness rejects `write` elsewhere. Pre-K to Grade 4 stay on tap, fill, tiles and (from Grade 1) the number keypad.
- **Closed answers:** every question has a canonical `answer` and optional `accept` list. The child’s entry is matched against those strings after a forgiving normalise (trim/collapse spaces, ignore case and punctuation, treat Canadian / US / British spelling variants as the same via `US_SPELLING` in `src/content/locale.ts`). It is not open-ended prose the app cannot grade.
- **Short only:** `answer` and each `accept` are at most 30 characters (same cap as logged `a` / `g` in `answerLabel`).
- **Device keyboard:** a real text field (not the numeric keypad). Autocorrect and spellcheck are off so uncommon curriculum words are not “fixed” into the wrong thing.
- **Gentle UX:** keep the typed text on a miss so the child can edit; soft shake and the usual hint / retry / reveal path.
- **Numeric `input` unchanged:** Math Facts and number keypad questions stay as they are.
- **Modes:** like other newer kinds, `write` is not in Speed Run, live class questions, the placement test or practice sheets (v1).
- **All frameworks:** one kind and one component; content is shared through grade files / `rich/`, so every province and state that uses the unit gets it.

## Privacy (owner exception)

Update product and school copy to match:

- Children may type **short answers on closed `write` questions** in Grades 5–9. On a miss we may store that answer (and the right one) up to 30 characters when the recent-problems flags are on, the same as choice labels and typed numbers.
- Still no open chat, journals, free-form notes, photos, or uploaded voice. “Answer out loud” stays on-device only.
- Touched files: `AGENTS.md`, `/privacy/`, parent Privacy panel, `docs/school/` where they asserted “no free text”, `model.ts` comments, and the recent-problems decision.

## Content

Pilot through `src/content/rich/` on a few Grade 5–9 language and science units (region-free builders). Expand by listing more units in `RICH`.
