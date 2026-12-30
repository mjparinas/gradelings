# MCP access for public, parent, teacher and admin

Date: December 21, 2026. Owner asked to start the MCP build for every audience except students.

## Decision

One endpoint, `/api/mcp/`. Public curriculum tools need no sign-in. Parents, teachers and staff opt in with a hashed bearer token. Students get nothing.

- Public tools stay unauthenticated and carry no child data (`mcp-public`, on).
- Parent and teacher tools are read-only, scoped to what those adults already see, and labelled as practice (`mcp-family`, off until turned on).
- Admin tools are read-only, never children's results, and never writes (`mcp-admin`, off until turned on). Changed December 29, 2026: an admin can make a token with two small writes (`2026-12-29-admin-mcp-writes.md`). Support tokens only look families up.
- `ADMIN_TOKEN` is not reused: it would skip two-step sign-in.

## Why students are out

A class student session is deliberately narrow (sync, play, and their own account). An assistant on that session would be a new way to pull a child's results off the device.

## Privacy

The parent or teacher chooses the assistant and pastes the token. Gradelings does not send family or class data to Anthropic for this. `/privacy/` and the school PIA pack say so.
