# Help at home tips inside the parent area

**Date:** December 3, 2026
**Decided by:** Melvin ("do this", from the outstanding list: "Help at home tips aren't shown inside the parent area yet")

## Decision

The parent area shows the Help at home tips for each child at `#/at-home/{child}`.

- The tips are the public pages' own (`src/components/site/homeTips.ts`), so there is one set to keep up.
- A child gets a section for each core subject that is switched on, at the grade they practise that subject at
  (`subjectGrades`), so Grade 4 math in Grade 3 shows Grade 4 math ideas. French and Spanish have no tips.
- The text goes through the family's spelling (`useSay`), so a US family reads US English.
- It is linked from each child's "Ways to help" on the Overview and from the parent footer. No seventh tab and no
  new setting.
- Nothing is stored, logged or synced, and it is free on every plan. Ideas, not a report-card mark.

## Notes

- No feature flag: the page is static text with no server part.
- Added to the end of the feature tips series as `help-at-home` (free for every family), with its screenshot.
