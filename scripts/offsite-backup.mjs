// A copy of the whole database kept away from Turso and Vercel, encrypted so that only the owner can open it.
//
//   node scripts/offsite-backup.mjs keygen <folder>               # once: makes the two keys
//   SOURCE_URL=libsql://... SOURCE_TOKEN=... BACKUP_PUBLIC_KEY="$(cat public.pem)" \
//   node scripts/offsite-backup.mjs make gradelings.glbk          # what the nightly job runs
//   node scripts/offsite-backup.mjs open gradelings.glbk backup.db --key private.pem
//
// The opened file is an ordinary SQLite database: scripts/restore-family.mjs takes one family out of it
// (SOURCE_URL=file:backup.db), or it can become a whole new Turso database. Steps: docs/RESTORE.md.
//
// - Rows go from the database through gzip and AES-256-GCM straight into the file, so they are never on disk unencrypted.
//   Each file has its own key, locked with the public key. The machine that makes backups can't open one.
// - It only reads (scripts/restore-check.mjs, readOnly), and prints table names and counts, never a row.
import { createClient } from "@libsql/client";
import { constants, createCipheriv, createDecipheriv, generateKeyPairSync, privateDecrypt, publicEncrypt, randomBytes } from "node:crypto";
import { createReadStream, createWriteStream, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { appendFile, open as openFile, stat } from "node:fs/promises";
import { join } from "node:path";
import { createInterface } from "node:readline";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { pathToFileURL } from "node:url";
import { createGunzip, createGzip } from "node:zlib";
import { readOnly } from "./restore-check.mjs";
import { checkDatabase } from "./restore-family.mjs";

const MAGIC = "GLBK1";
const TAG_BYTES = 16;
/** Kept empty in a backup: sign-ins and one-time links, which would be no use later and only add risk. */
export const LEFT_OUT = ["sessions", "auth_tokens", "mcp_tokens", "rate_limits", "roster_imports"];

/** @typedef {{ execute(s: any): Promise<{ rows: any[], columns?: string[] }>, batch?: (s: any[], mode?: any) => Promise<any[]>, close?: () => void }} Db */

const q = (name) => `"${name.replace(/"/g, '""')}"`;
const pack = (v) => (v instanceof ArrayBuffer || ArrayBuffer.isView(v) ? { b: Buffer.from(/** @type {any} */ (v)).toString("base64") } : v);
const unpack = (v) => (v && typeof v === "object" ? Buffer.from(v.b, "base64") : v);
const oaep = (key) => ({ key, padding: constants.RSA_PKCS1_OAEP_PADDING, oaepHash: "sha256" });

/**
 * The database as lines of JSON: its tables, their rows, then how many there were. Each table is read up to the newest
 * row it had when its turn came, so writes meanwhile can't make it endless.
 * @param {Db} db @param {{ at?: number, page?: number, onCounts?: (c: Record<string, number>) => void }} [opts]
 */
export async function* dump(db, { at = Date.now(), page = 2000, onCounts } = {}) {
  const schema = (await db.execute("SELECT type, name, sql FROM sqlite_master WHERE sql IS NOT NULL AND name NOT LIKE 'sqlite_%' AND name NOT LIKE 'libsql_%' AND name NOT LIKE '_litestream%' ORDER BY CASE type WHEN 'table' THEN 0 ELSE 1 END, name")).rows.map((r) => ({ type: String(r.type), name: String(r.name), sql: String(r.sql) }));
  yield JSON.stringify({ at, schema }) + "\n";
  /** @type {Record<string, number>} */
  const counts = {};
  for (const { name } of schema.filter((s) => s.type === "table" && !LEFT_OUT.includes(s.name))) {
    counts[name] = 0;
    const last = Number((await db.execute(`SELECT MAX(rowid) AS n FROM ${q(name)}`)).rows[0]?.n ?? 0);
    for (let from = Number.MIN_SAFE_INTEGER; ; ) {
      const res = await db.execute({ sql: `SELECT rowid AS backup_rowid, * FROM ${q(name)} WHERE rowid > ? AND rowid <= ? ORDER BY rowid LIMIT ${page}`, args: [from, last] });
      if (!res.rows.length) break;
      const columns = /** @type {string[]} */ (res.columns).slice(1);
      yield JSON.stringify({ table: name, columns, rows: res.rows.map((r) => columns.map((_, i) => pack(r[i + 1]))) }) + "\n";
      counts[name] += res.rows.length;
      if (res.rows.length < page) break;
      from = Number(res.rows[res.rows.length - 1][0]);
    }
  }
  // Without this line the file was cut short.
  yield JSON.stringify({ end: true, counts }) + "\n";
  onCounts?.(counts);
}

/** Writes an encrypted backup of `db` to `path` and returns how many rows each table had. @param {Db} db @param {string} publicKey @param {string} path */
export async function makeBackup(db, publicKey, path, opts = {}) {
  await checkDatabase(db, "database to back up");
  const key = randomBytes(32);
  const iv = randomBytes(12);
  const head = `${MAGIC} ${JSON.stringify({ key: publicEncrypt(oaep(publicKey), key).toString("base64"), iv: iv.toString("base64") })}\n`;
  writeFileSync(path, head);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  cipher.setAAD(Buffer.from(head));
  /** @type {Record<string, number>} */
  let counts = {};
  await pipeline(Readable.from(dump(db, { ...opts, onCounts: (c) => (counts = c) })), createGzip(), cipher, createWriteStream(path, { flags: "a" }));
  await appendFile(path, cipher.getAuthTag());
  // An empty copy means something is wrong, and must never pass for a good one.
  if (!counts.families || !counts.events) throw new Error("The backup has no families or no practice in it. Nothing was kept.");
  return counts;
}

/** The lines of a backup, decrypted. Throws at the end if a single byte was changed. @param {string} path @param {string} privateKey */
async function* read(path, privateKey) {
  const file = await openFile(path);
  const first = Buffer.alloc(4096);
  const { bytesRead } = await file.read(first, 0, first.length, 0);
  const size = (await stat(path)).size;
  const tag = Buffer.alloc(TAG_BYTES);
  await file.read(tag, 0, TAG_BYTES, size - TAG_BYTES);
  await file.close();
  const end = first.subarray(0, bytesRead).indexOf(10);
  const head = first.subarray(0, end + 1);
  if (end < 0 || !head.toString().startsWith(`${MAGIC} `)) throw new Error("That isn't a Gradelings backup file.");
  const { key, iv } = JSON.parse(head.toString().slice(MAGIC.length + 1));
  let secret;
  try {
    secret = privateDecrypt(oaep(privateKey), Buffer.from(key, "base64"));
  } catch {
    throw new Error("That private key doesn't open this backup.");
  }
  const decipher = createDecipheriv("aes-256-gcm", secret, Buffer.from(iv, "base64"));
  decipher.setAAD(head);
  decipher.setAuthTag(tag);
  const plain = createGunzip();
  const done = pipeline(createReadStream(path, { start: head.length, end: size - TAG_BYTES - 1 }), decipher, plain);
  done.catch(() => undefined); // reported below, once the lines stop
  for await (const line of createInterface({ input: plain, crlfDelay: Infinity })) yield JSON.parse(line);
  await done.catch(() => {
    throw new Error("The backup file is damaged or was changed.");
  });
}

/**
 * Checks a backup all the way through and puts it into an empty SQLite database. Returns when it was made and its rows.
 * @param {string} path @param {string} privateKey @param {() => Db} target made only once the file has been checked
 */
export async function openBackup(path, privateKey, target) {
  /** @type {{ at: number, counts: Record<string, number> } | null} */
  let found = null;
  let at = 0;
  /** @type {Record<string, number>} */
  const seen = {};
  for await (const line of read(path, privateKey)) {
    if (line.schema) at = line.at;
    else if (line.table) seen[line.table] = (seen[line.table] ?? 0) + line.rows.length;
    else if (line.end) found = { at, counts: line.counts };
  }
  if (!found || Object.entries(found.counts).some(([t, n]) => (seen[t] ?? 0) !== n)) throw new Error("The backup file is incomplete.");

  const db = target();
  /** @type {{ sql: string }[]} */
  let after = [];
  for await (const line of read(path, privateKey)) {
    if (line.schema) {
      const make = line.schema.map((s) => ({ type: s.type, sql: s.sql }));
      for (const s of make.filter((x) => x.type === "table")) await db.execute(s.sql);
      after = make.filter((x) => x.type !== "table");
    } else if (line.table) {
      const sql = `INSERT INTO ${q(line.table)} (${line.columns.map(q).join(", ")}) VALUES (${line.columns.map(() => "?").join(", ")})`;
      await /** @type {any} */ (db).batch(line.rows.map((r) => ({ sql, args: r.map(unpack) })), "write");
    }
  }
  // Indexes last: much faster than keeping them up to date row by row.
  for (const s of after) await db.execute(s.sql);
  // Turso makes a database only from a file in this mode.
  await db.execute("PRAGMA journal_mode = WAL");
  return found;
}

/** @param {string} folder */
export function keygen(folder) {
  mkdirSync(folder, { recursive: true });
  const [priv, pub] = ["gradelings-backup-private.pem", "gradelings-backup-public.pem"].map((f) => join(folder, f));
  if (existsSync(priv) || existsSync(pub)) throw new Error("There are keys in that folder already. Replacing them would make older backups impossible to open.");
  const { publicKey, privateKey } = generateKeyPairSync("rsa", { modulusLength: 4096, publicKeyEncoding: { type: "spki", format: "pem" }, privateKeyEncoding: { type: "pkcs8", format: "pem" } });
  writeFileSync(priv, privateKey, { mode: 0o600 });
  writeFileSync(pub, publicKey);
  return { priv, pub };
}

async function main([command, a, b, ...rest]) {
  const need = (name) => process.env[name] || (() => { throw new Error(`Set ${name}.`); })();
  if (command === "keygen" && a) {
    const { priv, pub } = keygen(a);
    console.log(`Private key: ${priv}\n  Put it in your password manager and delete this file. Without it no backup can be opened.\nPublic key:  ${pub}\n  This one goes in GitHub (docs/RESTORE.md).`);
  } else if (command === "make" && a) {
    const db = createClient({ url: need("SOURCE_URL"), authToken: process.env.SOURCE_TOKEN });
    const counts = await makeBackup(readOnly(db), need("BACKUP_PUBLIC_KEY"), a);
    console.log(`Backed up ${Object.values(counts).reduce((x, n) => x + n, 0).toLocaleString("en-CA")} rows from ${Object.keys(counts).length} tables: ${counts.families} families, ${counts.events} practice events. ${((await stat(a)).size / 1e6).toFixed(1)} MB.`);
  } else if (command === "open" && a && b && rest[0] === "--key" && rest[1]) {
    if (existsSync(b)) throw new Error(`${b} is already there. Choose a new file name.`);
    const { at, counts } = await openBackup(a, readFileSync(rest[1], "utf8"), () => createClient({ url: `file:${b}` }));
    console.log(`Opened the backup from ${new Date(at).toISOString()} into ${b}: ${counts.families} families, ${counts.events} practice events.\nIt holds real families' data. Delete it as soon as you're done.`);
  } else {
    console.error("Usage:\n  offsite-backup.mjs keygen <folder>\n  offsite-backup.mjs make <file>\n  offsite-backup.mjs open <file> <new.db> --key <private.pem>");
    process.exitCode = 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch((e) => {
    console.error(e.message);
    process.exitCode = 1;
  });
}
