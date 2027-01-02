import { createClient, type Client } from "@libsql/client";
import { createHash } from "node:crypto";
import { appendFileSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { dump, keygen, LEFT_OUT, makeBackup, openBackup } from "../../scripts/offsite-backup.mjs";
import { uploadBackup } from "../../scripts/upload-backup.mjs";
import worker from "../../scripts/backup-worker/worker.mjs";

// The offsite backup (scripts/offsite-backup.mjs) made from, and opened into, real SQLite files with the real schema.

const dir = mkdtempSync(join(tmpdir(), "gradelings-offsite-"));
process.env.DATABASE_URL = `file:${join(dir, "live.db")}`;
const opened: Client[] = [];
afterAll(() => {
  for (const c of opened) c.close();
  try {
    rmSync(dir, { recursive: true, force: true });
  } catch {
    // @libsql/client holds its SQLite file handle until GC on Windows.
  }
});

let live: Client;
let keys: { priv: string; pub: string };
let priv: string, pub: string;
const at = (name: string) => join(dir, name);

beforeAll(async () => {
  const dbm = await import("@/server/db");
  opened.push(await dbm.db());
  live = createClient({ url: process.env.DATABASE_URL! });
  opened.push(live);
  await live.batch(
    [
      { sql: "INSERT INTO families (id, plan, created_at, updated_at, trial_ends_at) VALUES ('f1', 'trial', 1, 1, 1)", args: [] },
      { sql: "INSERT INTO parents (id, family_id, email, password_hash, created_at) VALUES ('p1', 'f1', 'secret-parent@example.com', 'scrypt$x', 1)", args: [] },
      { sql: "INSERT INTO sessions (token_hash, parent_id, family_id, expires_at, created_at) VALUES ('tok', 'p1', 'f1', 1, 1)", args: [] },
      { sql: "INSERT INTO profiles (id, family_id, data, updated_at) VALUES ('k1', 'f1', ?, 1)", args: [JSON.stringify({ name: "Zoë \n \"quoted\"" })] },
      ...Array.from({ length: 25 }, (_, i) => ({ sql: "INSERT INTO events (id, family_id, profile_id, t, data) VALUES (?, 'f1', 'k1', ?, '{}')", args: [`e${i}`, 1_800_000_000_000 + i] })),
      // A gap, as after a child was removed.
      { sql: "DELETE FROM events WHERE id IN ('e3', 'e12')", args: [] },
    ],
    "write",
  );
  keys = keygen(at("keys"));
  [priv, pub] = [readFileSync(keys.priv, "utf8"), readFileSync(keys.pub, "utf8")];
}, 30_000);

describe("offsite backup", () => {
  it("sends encrypted bytes with a checksum and can only create a new object", async () => {
    const file = at("upload.glbk");
    await makeBackup(live, pub, file);
    const data = readFileSync(file);
    const url = "https://example.com/backup";
    const token = "test-only";
    let objects = 0;
    const env = {
      UPLOAD_TOKEN: token,
      BACKUPS: {
        async put(name: string, body: ReadableStream, options: unknown) {
          expect(name).toMatch(/^gradelings-[\da-f-]+\.glbk$/);
          expect(Buffer.from(await new Response(body).arrayBuffer())).toEqual(data);
          expect(options).toEqual({ sha256: createHash("sha256").update(data).digest("hex"), onlyIf: { etagDoesNotMatch: "*" } });
          objects++;
          return { size: data.length };
        },
      },
    };
    const send: typeof fetch = async (input, init) => {
      const req = new Request(input, init);
      req.headers.set("Content-Length", String(data.length));
      return worker.fetch(req, env);
    };
    for (const method of ["GET", "DELETE", "HEAD"]) {
      expect((await send(url, { method, headers: { Authorization: `Bearer ${token}` } })).status).toBe(404);
    }
    await expect(uploadBackup(file, url, "wrong-key", send)).rejects.toThrow(/404/);
    await expect(uploadBackup(keys.pub, url, token, send)).rejects.toThrow(/encrypted/);
    expect(objects).toBe(0);
    expect(await uploadBackup(file, url, token, send)).toMatch(/\.glbk$/);
    expect(objects).toBe(1);
  });

  it("comes back exactly as it was, page by page, without sign-ins", async () => {
    const counts = await makeBackup(live, pub, at("a.glbk"), { page: 4 });
    expect(counts).toMatchObject({ families: 1, parents: 1, events: 23 });
    const copy = createClient({ url: `file:${at("a.db")}` });
    expect(await openBackup(at("a.glbk"), priv, () => copy)).toMatchObject({ counts });

    const tables = (await live.execute("SELECT name, sql FROM sqlite_master WHERE name NOT LIKE 'sqlite_%' ORDER BY name")).rows;
    expect((await copy.execute("SELECT name, sql FROM sqlite_master WHERE name NOT LIKE 'sqlite_%' ORDER BY name")).rows).toEqual(tables);
    for (const t of Object.keys(counts)) expect((await copy.execute(`SELECT * FROM "${t}"`)).rows, t).toEqual((await live.execute(`SELECT * FROM "${t}"`)).rows);
    for (const t of LEFT_OUT) {
      expect(tables.map((r) => r.name), t).toContain(t);
      expect((await copy.execute(`SELECT * FROM "${t}"`)).rows, t).toEqual([]);
    }
    copy.close();
  });

  it("holds nothing readable, and only the private key opens it", async () => {
    await makeBackup(live, pub, at("b.glbk"));
    const raw = readFileSync(at("b.glbk")).toString("latin1");
    expect(raw).not.toMatch(/secret-parent|families|scrypt/);
    const other = keygen(at("other"));
    await expect(openBackup(at("b.glbk"), readFileSync(other.priv, "utf8"), () => { throw new Error("must not be reached"); })).rejects.toThrow(/doesn't open this backup/);
  });

  it("refuses a file that was changed, cut short or isn't a backup, before writing anything", async () => {
    await makeBackup(live, pub, at("c.glbk"));
    const good = readFileSync(at("c.glbk"));
    const never = () => {
      throw new Error("must not be reached");
    };
    const flipped = Buffer.from(good);
    flipped[good.length - 40] ^= 1;
    writeFileSync(at("flipped.glbk"), flipped);
    writeFileSync(at("short.glbk"), good.subarray(0, good.length - 200));
    writeFileSync(at("text.glbk"), "hello\n");
    for (const f of ["flipped.glbk", "short.glbk", "text.glbk"]) await expect(openBackup(at(f), priv, never), f).rejects.toThrow(/^(?!must not)/);
    appendFileSync(at("c.glbk"), "x");
    await expect(openBackup(at("c.glbk"), priv, never)).rejects.toThrow(/^(?!must not)/);
  });

  it("fails loudly on an empty database or one that isn't ours", async () => {
    const empty = createClient({ url: `file:${at("empty.db")}` });
    opened.push(empty);
    await expect(makeBackup(empty, pub, at("d.glbk"))).rejects.toThrow(/not a Gradelings database/);
    for (const r of (await live.execute("SELECT sql FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'")).rows) await empty.execute(String(r.sql));
    await expect(makeBackup(empty, pub, at("d.glbk"))).rejects.toThrow(/no families or no practice/);
    empty.close();
  });

  it("leaves out rows written after it started reading a table", async () => {
    const lines: { table?: string; rows?: unknown[] }[] = [];
    for await (const line of dump(live, { page: 5 })) {
      const l = JSON.parse(line as string);
      if (l.table === "events" && !lines.some((x) => x.table === "events")) await live.execute("INSERT INTO events (id, family_id, profile_id, t, data) VALUES ('late', 'f1', 'k1', 1, '{}')");
      lines.push(l);
    }
    expect(JSON.stringify(lines)).not.toContain('"late"');
    await live.execute("DELETE FROM events WHERE id = 'late'");
  });

  it("never replaces a key", () => {
    expect(() => keygen(at("keys"))).toThrow(/already/);
    expect(existsSync(keys.priv)).toBe(true);
  });
});
