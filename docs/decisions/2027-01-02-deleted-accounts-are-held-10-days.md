# A deleted account is locked for 10 days, then erased

Date: January 2, 2027. Owner: "deleted account should go to a delete queue for 10 days before we fully delete it but they wont be able to access it unless they contact us", and "confirmation for delete shouldn't be just a pop up, they need to type delete my account or something similar".

## Why

A paying family's children lost months of practice: both were reset, and a week later the account was deleted. Nobody could say who did it, nothing warned that it was permanent in a way that stopped them, and only a database copy brought it back.

## Decision

- Deleting an account asks for the typed phrase "delete my account" and the password (the email address for an account with no password).
- The account then locks: everyone is signed out, nobody can sign in, shared reports stop working, its class students can't sign in unless a co-teacher remains, subscriptions stop renewing, and it gets no automatic email. An email says when it will be erased, which kind of device it was deleted from and how to get it back.
- The daily job erases it `DELETE_GRACE_DAYS` (10) days later. Only an admin can restore it before then, or erase it sooner (`docs/ADMIN.md`).
- Signing in with the right password says what happened and where to write. A wrong password, a reset or a new sign-up tells a stranger nothing.

## Not held

- **A removed child**, a removed student and a closed class still go at once.
- **Withdrawing US permission** still erases the children's data at once. Parents were promised that, and COPPA expects it.
- **A second adult who deletes their sign-in** leaves at once. Nothing of the family's is deleted.
- **A US family that hasn't given permission** has no practice on our server, so there is nothing to bring back. The dialog says so.

The privacy policy, terms, US notice (version 2027-01) and school papers say 10 days.
