// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { McpConnect } from "./McpConnect";

const expiresAt = Date.UTC(2030, 0, 15, 12);
const posts: unknown[] = [];

beforeEach(() => {
  posts.length = 0;
  vi.stubGlobal(
    "fetch",
    vi.fn(async (_url: string, init?: RequestInit) => {
      if (init?.method === "POST") {
        posts.push(JSON.parse(String(init.body)));
        return Response.json({ token: "gm_mcp_made" });
      }
      return Response.json({
        tokens: [
          { id: "aaaa1111", audience: "admin", createdAt: 1, lastUsedAt: null, expiresAt, canWrite: false },
          { id: "bbbb2222", audience: "admin", createdAt: 1, lastUsedAt: null, expiresAt, canWrite: true },
        ],
      });
    }),
  );
});
afterEach(() => vi.unstubAllGlobals());

describe("McpConnect", () => {
  it("lets an admin choose a read-only token or one that can make changes, and labels both", async () => {
    const user = userEvent.setup();
    render(<McpConnect audience="admin" compact probe writes />);
    await user.click(await screen.findByRole("button", { name: "Make a Read-Only Token" }));
    expect(await screen.findByText("gm_mcp_made")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Make a Token That Can Make Changes" }));
    await vi.waitFor(() => expect(posts).toEqual([{ audience: "admin" }, { audience: "admin", canWrite: true }]));
    expect(screen.getByText(/ending 1111, read-only, expires/)).toBeInTheDocument();
    expect(screen.getByText(/ending 2222, can make changes, expires/)).toBeInTheDocument();
  });

  it("offers support staff only the one read-only token", async () => {
    render(<McpConnect audience="admin" compact probe />);
    expect(await screen.findByRole("button", { name: "Make a token" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Can Make Changes/ })).toBeNull();
  });
});
