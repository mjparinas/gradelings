import { clientIp, error, rateLimited, readJson, sameOrigin } from "@/server/auth";
import { handleMcpMessage, resolveMcpAuth } from "@/server/mcp";

// Streamable HTTP MCP. Auth is a Bearer token, never the sign-in cookie, so a page on another site cannot
// call it with the browser's cookies. A missing Origin is allowed (desktop clients); a foreign Origin is not.

function mcpHeaders(): HeadersInit {
  return { "content-type": "application/json", "cache-control": "no-store" };
}

export async function GET() {
  return error(405, "This MCP server speaks JSON-RPC over POST.");
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return error(403, "Bad origin");
  const auth = await resolveMcpAuth(req);
  if ("error" in auth) return error(auth.status, auth.error);
  const ip = clientIp(req);
  const limitKey = auth.audience === "public" ? `mcp:pub:${ip}` : `mcp:tok:${auth.parentId ?? ip}`;
  if (await rateLimited(limitKey, auth.audience === "public" ? 60 : 120, 10 * 60_000)) return error(429, "Too many requests. Try again in a minute.");
  const body = await readJson(req);
  if (body == null) return new Response(JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Could not read that JSON." } }), { status: 400, headers: mcpHeaders() });
  const out = await handleMcpMessage(auth, body);
  if (out == null) return new Response(null, { status: 202 });
  return new Response(JSON.stringify(out), { status: 200, headers: mcpHeaders() });
}
