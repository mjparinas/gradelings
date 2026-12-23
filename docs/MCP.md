# MCP access

`/api/mcp/` speaks the Model Context Protocol over Streamable HTTP (JSON-RPC on POST). GET answers 405: this server does not open an event stream. Maintenance mode closes it. On production a firewall rule lets this path past Vercel's Bot Protection, which would otherwise challenge every assistant (`docs/DEPLOY.md`, Uptime monitoring).

## Who can call it

| Caller | How | Tools |
| --- | --- | --- |
| Anyone | No token, while flag `mcp-public` is on | Curriculum, report-card guide, help-at-home, help FAQs. No child data. |
| Parent | Token from Parent area → Account, flag `mcp-family` | Own children's practice reports, homework and help-at-home. |
| Teacher | Token from the teacher account page, same flag | Class list and assigned-unit results. No join or login codes. |
| Admin or support | Token after two-step sign-in, flag `mcp-admin` | Read-only panel lookups. Support: families only. |
| Class student | Never | Sign-in cookies cannot mint a token, and student sessions are refused. |

`mcp-family` and `mcp-admin` default off. Public tools default on.

## Tokens

Mint and stop tokens at `/api/mcp/tokens/` with the signed-in cookie and a same-origin request. The MCP POST accepts only `Authorization: Bearer gm_mcp_…`. Only the SHA-256 is stored. A token lasts 90 days, is shown once, and at most five live tokens exist per person per audience.

Parent tokens stop working for child data until a US family has consented. Withdrawing consent deletes children's server data and every MCP token on that family. Deleting the account deletes the tokens.

## What is never offered

- Writes of any kind (settings, billing, refunds, deletes, flags, mass email).
- Children's answers, units or results to admin tools.
- `ADMIN_TOKEN` as an admin MCP password.
- Student tokens.

Practice numbers are labelled as practice, not a report-card mark.
