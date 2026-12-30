# Admin MCP can make two small changes

Date: December 29, 2026. Owner: "Can you make the admin mcp allow writes", after an assistant could read the question reports but not clear them.

## Decision

An admin can make a token that also clears question reports and snoozes or dismisses to-do items. This replaces "never writes" in `2026-12-21-mcp-access.md`.

- It is a separate choice when the token is made. Tokens that already exist stay read-only, and support, parent and teacher tokens can never write.
- Each change goes in the change log under the admin's email, marked `via: "mcp"`. Making such a token is logged too.

## Left out on purpose

Refunds, cancelling, deleting, access, codes, flags, maintenance mode and all email stay in the panel. Several need a typed confirmation there, and an assistant also reads text strangers wrote (email subjects, for one) that could try to talk it into a change. Ask the owner before adding any of them.
