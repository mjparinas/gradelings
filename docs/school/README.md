# Using Gradelings in a school or district

Everything here is a **draft prepared for the owner**. None of it has been reviewed by a lawyer, and the contract and consent texts must be before anyone signs or sends them. Placeholders are marked `[...]`.

BC has no provincial approval list: each of the 60 districts decides for itself, usually through a Privacy Impact Assessment (PIA) under FIPPA, and sometimes a Supplemental Review when data leaves Canada. See `/mnt/project-files/school-approval/bc-school-approval-gaps.md` in the project files for the research behind this. Ontario boards run their own privacy reviews on the same pattern.

| File | What it is | Status |
| --- | --- | --- |
| [pia-pack.md](pia-pack.md) | The answers a district asks for: data inventory, data flow, service providers, retention, access, security, breach handling. Written from the code and provider documentation as of December 2026. | Draft. Facts checked against the repo and official provider documentation; attach vendor DPAs if a district requires signed sub-processor commitments. |
| [school-data-agreement.md](school-data-agreement.md) | A short data agreement a school or district can sign. | Draft template. Needs a lawyer and a real legal entity. |
| [parent-consent-letter.md](parent-consent-letter.md) | A letter a teacher can send home. | Draft template for teachers and districts to adapt. |
| [accessibility-conformance.md](accessibility-conformance.md) | WCAG 2.2 A/AA conformance report in the shape districts ask for (a VPAT-style table). | Automated checks and a scripted keyboard-only run-through. Screen reader testing and a keyboard run-through by a person are still to do. |

Public pages that go with this: `/privacy/` (with a "Schools and classes" section), `/terms/` (teachers and classes) and `/accessibility/`.

## What the product does today

- A teacher has an ordinary account (confirmed email) and creates classes for one province's curriculum.
- **Two ways to get students in.** A parent can link their own child with the class code (the parent decides, and can unlink). Or the teacher adds students by first name or nickname, and each gets a login code. There is no email or password for a student.
- A student account holds a first name or nickname, the class's grade, an avatar and practice results. It has no parent area, no billing and no way to see anything but its own play.
- The teacher sees first name, grade, avatar and results on the units they assigned, plus a "what to look at next" list.
- Removing a student and closing a class each delete the students' data at once. Deleting a teacher account locks it and its classes at once, and erases them 10 days later (a class with a co-teacher passes to them).

## Schools in the United States

Classes can follow any US state we offer (`TEACHER_FRAMEWORK_IDS` in `src/components/site/teachers.ts`).

- **Consent.** Under COPPA a school can consent on parents' behalf for educational use. Student accounts a teacher adds are never asked for parental consent (only family accounts are; `src/lib/coppa.ts`), and the teacher's screens for a US class carry one line saying the school consents on parents' behalf for educational use only (`US_CLASS_CONSENT` in `src/lib/classroom.ts`).
- **FERPA.** For a school, the Provider acts as a "school official" with a legitimate educational interest: it works under the school's direct control, uses education records only for the purpose they were shared for, and doesn't re-disclose them. Section 12 of `school-data-agreement.md` says so.
- **Data agreement.** Washington, Oregon, California, Texas and Alabama districts mostly sign the Student Data Privacy Consortium's National Data Privacy Agreement (NDPA) with their state's exhibit (in Washington through the Washington Student Privacy Alliance, in Oregon through the Oregon Student Privacy Alliance, in California through the California Student Privacy Alliance, in Texas through the Texas Student Privacy Alliance, in Alabama through the Alabama Student Privacy Alliance; ask a Maine, Alaska, Arizona, Arkansas, Florida, Illinois, Colorado, Pennsylvania, Missouri or Tennessee district which version it uses). Offer to sign that rather than our own template; `school-data-agreement.md` section 12 lists what we can commit to.
- **State student privacy laws.** Each state's law (or its absence) and the commitments `/privacy/` states for it are in that state's file under `docs/frameworks/<slug>.md` ("Schools"); the paragraph itself is `schools.ts` in the state's content folder. Keep them true to each other.

## Still to do before a district can say yes

1. **Real legal entity** in `src/lib/brand.ts` (`LEGAL_NAME`, if incorporating; `CONTACT_EMAIL` and `MAILING_ADDRESS` are already set), then a lawyer's review of the privacy policy, terms and the agreement.
2. **Signed vendor DPAs** (if a district asks for written sub-processor commitments beyond the published docs in [pia-pack.md](pia-pack.md)) for Vercel, Turso, GitHub, Cloudflare, Resend and Sentry.
3. **Screen reader testing** (VoiceOver, TalkBack, NVDA) and a keyboard run-through by a person, then update the conformance report.
4. **Decisions for the owner**, listed at the end of the PIA pack: whether a school plan exists (needs the owner's pricing decision) and whether co-teachers should be able to delete students or a school office role is needed. Co-teaching itself is built.
5. **A pilot** with one friendly school or district, which will show their actual process.
