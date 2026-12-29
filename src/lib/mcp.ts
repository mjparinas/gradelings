// JSON-RPC helpers for the Model Context Protocol Streamable HTTP transport.
// One POST carries one request (or a notification). GET is unused: this server does not open an SSE stream.

export const MCP_PROTOCOL_VERSIONS = ["2024-11-05", "2025-03-26", "2025-06-18"] as const;
export type McpProtocolVersion = (typeof MCP_PROTOCOL_VERSIONS)[number];
export const MCP_LATEST: McpProtocolVersion = "2025-06-18";

export type JsonRpcId = string | number | null;

export interface JsonRpcRequest {
  jsonrpc: "2.0";
  id?: JsonRpcId;
  method: string;
  params?: unknown;
}

export interface McpTool {
  name: string;
  description: string;
  inputSchema: { type: "object"; properties?: Record<string, unknown>; required?: string[]; additionalProperties?: boolean };
  /** Hints for the assistant, so it can ask before a change. The server never relies on them. */
  annotations?: { readOnlyHint?: boolean; destructiveHint?: boolean; idempotentHint?: boolean };
}

export interface McpCallResult {
  content: { type: "text"; text: string }[];
  isError?: boolean;
}

export function pickProtocol(requested: unknown): McpProtocolVersion {
  return typeof requested === "string" && (MCP_PROTOCOL_VERSIONS as readonly string[]).includes(requested) ? (requested as McpProtocolVersion) : MCP_LATEST;
}

export function parseRpc(body: unknown): JsonRpcRequest | { error: string } {
  if (!body || typeof body !== "object" || Array.isArray(body)) return { error: "Send one JSON-RPC object." };
  const msg = body as Record<string, unknown>;
  if (msg.jsonrpc !== "2.0" || typeof msg.method !== "string" || !msg.method) return { error: "Need jsonrpc 2.0 and a method." };
  const id = msg.id;
  if (id !== undefined && id !== null && typeof id !== "string" && typeof id !== "number") return { error: "id must be a string, a number or null." };
  return { jsonrpc: "2.0", id: id as JsonRpcId | undefined, method: msg.method, params: msg.params };
}

export function rpcResult(id: JsonRpcId | undefined, result: unknown): Record<string, unknown> {
  return { jsonrpc: "2.0", id: id ?? null, result };
}

export function rpcError(id: JsonRpcId | undefined, code: number, message: string): Record<string, unknown> {
  return { jsonrpc: "2.0", id: id ?? null, error: { code, message } };
}

export function toolText(data: unknown, isError = false): McpCallResult {
  return { content: [{ type: "text", text: typeof data === "string" ? data : JSON.stringify(data) }], ...(isError ? { isError: true } : {}) };
}

export function bearerToken(header: string | null): string | null {
  if (!header) return null;
  const m = /^Bearer\s+(\S+)$/i.exec(header.trim());
  return m?.[1] ?? null;
}

export const MCP_TOKEN_PREFIX = "gm_mcp_";
export const isMcpToken = (token: string): boolean => token.startsWith(MCP_TOKEN_PREFIX) && token.length >= 20 && token.length <= 120;
