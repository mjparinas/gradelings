# The live site check and MCP get through Bot Protection

Date: December 23, 2026. The morning digest said the live site was down; it wasn't. Owner asked for it to be fixed.

## Cause

Vercel's Bot Protection is set to Challenge. The System page's Live site check is a server-side fetch, which can't pass a browser challenge, so every address answered 429 and the check reported "down".

## Decision

- Bot Protection stays on.
- One custom firewall rule bypasses it for requests carrying `x-gradelings-check` equal to `SYSTEM_CHECK_TOKEN`. It matches the secret, not the `Gradelings-System-Check` user agent, which anyone can copy.
- A second rule bypasses it for `/api/mcp/` (and `/api/mcp`) alone. It was blocking every assistant, so the access added on December 21 couldn't be used. Private tools still need a token.
- A challenge is reported as "needs a look", not "down": nothing was seen, so neither answer would be true. A real failure beside it still counts as down.

Setup is in `docs/DEPLOY.md` under Uptime monitoring.
