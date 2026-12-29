# MCP access

`/api/mcp/` speaks the Model Context Protocol over Streamable HTTP (JSON-RPC on POST). GET answers 405: this server does not open an event stream. Maintenance mode closes it. On production a firewall rule lets this path past Vercel's Bot Protection, which would otherwise challenge every assistant (`docs/DEPLOY.md`, Uptime monitoring).

## Who can call it

| Caller | How | Tools |
| --- | --- | --- |
| Anyone | No token, while flag `mcp-public` is on | Curriculum, report-card guide, help-at-home, help FAQs. No child data. |
| Parent | Token from Parent area → Account, flag `mcp-family` | Own children's practice reports, homework and help-at-home. |
| Teacher | Token from the teacher account page, same flag | Class list and assigned-unit results. No join or login codes. |
| Admin or support | Token after two-step sign-in, flag `mcp-admin` | Panel lookups. Support: families only. An admin can make a token that also makes small changes (below). |
| Class student | Never | Sign-in cookies cannot mint a token, and student sessions are refused. |

`mcp-family` and `mcp-admin` default off. Public tools default on.

## Tokens

Mint and stop tokens at `/api/mcp/tokens/` with the signed-in cookie and a same-origin request. The MCP POST accepts only `Authorization: Bearer gm_mcp_…`. Only the SHA-256 is stored. A token lasts 90 days, is shown once, and at most five live tokens exist per person per audience.

Parent tokens stop working for child data until a US family has consented. Withdrawing consent deletes children's server data and every MCP token on that family. Deleting the account deletes the tokens.

## Admin tokens that can make changes

Every token is read-only unless an admin presses **Make a Token That Can Make Changes** on the System tab (`mcp_tokens.can_write`; tokens made before December 29, 2026 stay read-only, and support can't make one). It adds two tools (`ADMIN_WRITE_TOOLS` in `src/server/mcpAdmin.ts`):

- `clear_question_report`: clears the reports about one question, as **Clear** does on the Reports tab. It can't be undone.
- `hide_todo_item`: snoozes a to-do item for 1 to 365 days, or dismisses it.

Making such a token (`mcp.write-token`) and each change go in the change log under the admin's email; changes made this way carry `via: "mcp"`.

## What is never offered

- Any other write: settings, billing, refunds, deletes, access, codes, flags, maintenance mode or email. Those need the panel and its typed confirmations. An assistant also reads text strangers wrote, such as email subjects, which could try to talk it into a change.
- Writes for parent, teacher or support tokens.
- Children's answers, units or results to admin tools.
- `ADMIN_TOKEN` as an admin MCP password.
- Student tokens.

Practice numbers are labelled as practice, not a report-card mark.
