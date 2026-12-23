import { describe, expect, it } from "vitest";
import { bearerToken, isMcpToken, parseRpc, pickProtocol, rpcError, rpcResult } from "./mcp";

describe("MCP JSON-RPC helpers", () => {
  it("accepts the protocol versions clients still send", () => {
    expect(pickProtocol("2024-11-05")).toBe("2024-11-05");
    expect(pickProtocol("2025-06-18")).toBe("2025-06-18");
    expect(pickProtocol("nope")).toBe("2025-06-18");
  });

  it("rejects batches and missing methods", () => {
    expect(parseRpc([{ jsonrpc: "2.0", method: "ping" }])).toEqual({ error: "Send one JSON-RPC object." });
    expect(parseRpc({ jsonrpc: "2.0" })).toEqual({ error: "Need jsonrpc 2.0 and a method." });
    expect(parseRpc({ jsonrpc: "2.0", id: 1, method: "ping" })).toMatchObject({ method: "ping", id: 1 });
  });

  it("reads a bearer token and the token prefix", () => {
    expect(bearerToken("Bearer gm_mcp_abc")).toBe("gm_mcp_abc");
    expect(bearerToken("Basic x")).toBeNull();
    expect(isMcpToken("gm_mcp_" + "a".repeat(20))).toBe(true);
    expect(isMcpToken("session")).toBe(false);
  });

  it("builds result and error envelopes", () => {
    expect(rpcResult(1, { ok: true })).toEqual({ jsonrpc: "2.0", id: 1, result: { ok: true } });
    expect(rpcError(undefined, -32601, "no")).toMatchObject({ id: null, error: { code: -32601 } });
  });
});
