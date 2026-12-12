import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const ENV_KEYS = ["DATABASE_URL", "DATABASE_AUTH_TOKEN", "TURSO_DATABASE_URL", "TURSO_AUTH_TOKEN"] as const;

function setEnv(values: Partial<Record<(typeof ENV_KEYS)[number], string>>) {
  for (const key of ENV_KEYS) {
    if (values[key] === undefined) vi.stubEnv(key, undefined as unknown as string);
    else vi.stubEnv(key, values[key]);
  }
}

beforeEach(() => {
  vi.resetModules();
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.doUnmock("@libsql/client");
  vi.restoreAllMocks();
});

describe("databaseConfig", () => {
  it("prefers DATABASE_URL with DATABASE_AUTH_TOKEN", async () => {
    setEnv({ DATABASE_URL: "libsql://a.turso.io", DATABASE_AUTH_TOKEN: "a-token", TURSO_DATABASE_URL: "libsql://b.turso.io", TURSO_AUTH_TOKEN: "b-token" });
    const { databaseConfig } = await import("./db");
    expect(databaseConfig()).toEqual({ url: "libsql://a.turso.io", authToken: "a-token" });
  });

  it("falls back to the Vercel Marketplace TURSO_* pair", async () => {
    setEnv({ TURSO_DATABASE_URL: "libsql://b.turso.io", TURSO_AUTH_TOKEN: "b-token" });
    const { databaseConfig, databaseUrl } = await import("./db");
    expect(databaseConfig()).toEqual({ url: "libsql://b.turso.io", authToken: "b-token" });
    expect(databaseUrl()).toBe("libsql://b.turso.io");
  });

  it("never sends the Turso token to a different DATABASE_URL", async () => {
    setEnv({ DATABASE_URL: "libsql://a.turso.io", TURSO_DATABASE_URL: "libsql://b.turso.io", TURSO_AUTH_TOKEN: "b-token" });
    const { databaseConfig } = await import("./db");
    expect(databaseConfig()).toEqual({ url: "libsql://a.turso.io", authToken: undefined });
  });

  it("treats empty values as unset", async () => {
    setEnv({ DATABASE_URL: "", DATABASE_AUTH_TOKEN: "", TURSO_DATABASE_URL: "libsql://b.turso.io", TURSO_AUTH_TOKEN: "" });
    const { databaseConfig } = await import("./db");
    expect(databaseConfig()).toEqual({ url: "libsql://b.turso.io", authToken: undefined });
  });

  it("uses the local file when nothing is set", async () => {
    setEnv({});
    const { databaseConfig } = await import("./db");
    expect(databaseConfig()).toEqual({ url: "file:./data/gradelings.db" });
  });
});

describe("db", () => {
  function fakeClient(failFirst: number) {
    let calls = 0;
    const hop = () => {
      calls++;
      if (calls <= failFirst) throw new Error("network down");
    };
    return {
      execute: vi.fn(async (sql: unknown) => {
        hop();
        return { rows: typeof sql === "string" && (sql.startsWith("PRAGMA") || sql.includes("sqlite_master")) ? [] : [{ ok: 1 }], rowsAffected: 0 };
      }),
      batch: vi.fn(async () => {
        hop();
        return [];
      }),
    };
  }

  it("passes the Turso pair to the client", async () => {
    setEnv({ TURSO_DATABASE_URL: "libsql://b.turso.io", TURSO_AUTH_TOKEN: "b-token" });
    const createClient = vi.fn(() => fakeClient(0));
    vi.doMock("@libsql/client", () => ({ createClient }));
    const { db } = await import("./db");
    await db();
    expect(createClient).toHaveBeenCalledWith({ url: "libsql://b.turso.io", authToken: "b-token" });
  });

  it("retries setup on the next call after a failure, and logs why it failed", async () => {
    setEnv({ DATABASE_URL: "libsql://a.turso.io", DATABASE_AUTH_TOKEN: "a-token" });
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const createClient = vi.fn().mockReturnValueOnce(fakeClient(1)).mockReturnValueOnce(fakeClient(0));
    vi.doMock("@libsql/client", () => ({ createClient }));
    const { db } = await import("./db");

    await expect(db()).rejects.toThrow("network down");
    expect(error).toHaveBeenCalledWith(expect.stringContaining("[db] setup failed"), "network down");

    await expect(db()).resolves.toBeDefined();
    expect(createClient).toHaveBeenCalledTimes(2);
    await db();
    expect(createClient).toHaveBeenCalledTimes(2);
  });

  it("concurrent callers share one failed attempt and one retry", async () => {
    setEnv({ DATABASE_URL: "libsql://a.turso.io" });
    vi.spyOn(console, "error").mockImplementation(() => {});
    const createClient = vi.fn().mockReturnValueOnce(fakeClient(1)).mockReturnValueOnce(fakeClient(0));
    vi.doMock("@libsql/client", () => ({ createClient }));
    const { db } = await import("./db");

    const results = await Promise.allSettled([db(), db(), db()]);
    expect(results.every((r) => r.status === "rejected")).toBe(true);
    expect(createClient).toHaveBeenCalledTimes(1);

    await Promise.all([db(), db()]);
    expect(createClient).toHaveBeenCalledTimes(2);
  });

  it("says so in the logs when production falls back to the local file", async () => {
    setEnv({});
    vi.stubEnv("NODE_ENV", "production");
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    vi.doMock("@libsql/client", () => ({ createClient: vi.fn(() => fakeClient(0)) }));
    const { db } = await import("./db");
    await db();
    expect(error).toHaveBeenCalledWith(expect.stringContaining("DATABASE_URL and TURSO_DATABASE_URL are both unset"));
  });
});

describe("isTransientDbError", () => {
  it("knows a dropped connection and a 502 from the database's proxy", async () => {
    const { isTransientDbError } = await import("./db");
    const socket = Object.assign(new TypeError("fetch failed"), { cause: Object.assign(new Error("other side closed"), { code: "UND_ERR_SOCKET" }) });
    expect(isTransientDbError(socket)).toBe(true);
    expect(isTransientDbError(new Error("SERVER_ERROR: Server returned HTTP status 502"))).toBe(true);
    expect(isTransientDbError(Object.assign(new Error("x"), { code: "ECONNRESET" }))).toBe(true);
  });

  it("leaves real errors alone", async () => {
    const { isTransientDbError } = await import("./db");
    expect(isTransientDbError(new Error("SQLITE_CONSTRAINT: UNIQUE constraint failed"))).toBe(false);
    expect(isTransientDbError(new Error("SERVER_ERROR: Server returned HTTP status 500"))).toBe(false);
    expect(isTransientDbError(new Error("SERVER_ERROR: Server returned HTTP status 5023"))).toBe(false);
    expect(isTransientDbError(null)).toBe(false);
    expect(isTransientDbError("fetch failed")).toBe(false);
  });
});

describe("query retries", () => {
  function clientFailingOnce(err: Error) {
    let failed = false;
    return {
      execute: vi.fn(async (stmt: unknown) => {
        const sql = typeof stmt === "string" ? stmt : (stmt as { sql: string }).sql;
        if (sql.startsWith("PRAGMA") || sql.includes("sqlite_master")) return { rows: [], rowsAffected: 0 };
        if (/^(SELECT|INSERT) /.test(sql) && sql.includes("FROM_TEST") && !failed) {
          failed = true;
          throw err;
        }
        return { rows: [{ ok: 1 }], rowsAffected: 1 };
      }),
      batch: vi.fn(async () => []),
    };
  }
  const dropped = () => Object.assign(new TypeError("fetch failed"), { cause: Object.assign(new Error("other side closed"), { code: "UND_ERR_SOCKET" }) });

  it("sends a read once more after a dropped connection", async () => {
    setEnv({ DATABASE_URL: "libsql://a.turso.io" });
    const client = clientFailingOnce(dropped());
    vi.doMock("@libsql/client", () => ({ createClient: vi.fn(() => client) }));
    const { query } = await import("./db");
    await expect(query("SELECT 1 AS ok FROM_TEST")).resolves.toEqual([{ ok: 1 }]);
  });

  it("never repeats a write", async () => {
    setEnv({ DATABASE_URL: "libsql://a.turso.io" });
    const client = clientFailingOnce(dropped());
    vi.doMock("@libsql/client", () => ({ createClient: vi.fn(() => client) }));
    const { query } = await import("./db");
    await expect(query("INSERT INTO t VALUES (1) FROM_TEST")).rejects.toThrow("fetch failed");
  });

  it("doesn't retry a real error", async () => {
    setEnv({ DATABASE_URL: "libsql://a.turso.io" });
    const client = clientFailingOnce(new Error("SQLITE_ERROR: no such table"));
    vi.doMock("@libsql/client", () => ({ createClient: vi.fn(() => client) }));
    const { query } = await import("./db");
    await expect(query("SELECT 1 FROM_TEST")).rejects.toThrow("no such table");
  });
});
