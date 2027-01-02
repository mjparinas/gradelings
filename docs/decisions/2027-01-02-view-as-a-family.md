# An admin can view the apps as one family

Date: January 2, 2027. Owner: "can we build in impersonate functionality so i can test this problems from the users perspective in the future".

## Decision

Users > a family > **View as This Family** makes a one-time link (5 minutes) that opens a view-only session (1 hour) in a private window.

- **It can only look.** `getSession` refuses the session for anything but reading, and sync stores nothing from it. `src/server/viewAs.test.ts` tries every API route with one and checks that no row in the database changes, so a new route is covered too. A route that writes while answering a GET must skip that for `session.viewer`.
- **Every use is on the record.** It needs a reason, the link and the viewing are in the change log, and the parent sees "Our support team (view only)" among their signed-in devices.
- Admins only, not support staff. Never for staff, class student or deleted accounts.

This changes one rule: the admin panel itself still never shows a child's answers or results, but an admin viewing as a family sees the progress its parent sees. `/privacy/` says so.

Ask the owner before letting a viewing change anything, or letting support staff use it.
