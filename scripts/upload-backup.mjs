import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

export async function uploadBackup(path, url, token, send = fetch) {
  if (!url || new URL(url).protocol !== "https:" || !token) throw new Error("Missing secure backup destination or upload token.");
  const bytes = await readFile(path);
  if (bytes.subarray(0, 6).toString() !== "GLBK1 ") throw new Error("Only encrypted backup files can be uploaded.");
  if (bytes.length >= 80_000_000) console.warn("::warning::Backup approaching the 100 MB upload limit. Plan a multipart upload.");
  const response = await send(url, {
    method: "PUT",
    redirect: "error",
    headers: {
      Authorization: `Bearer ${token}`,
      "X-Backup-SHA256": createHash("sha256").update(bytes).digest("hex"),
    },
    body: bytes,
  });
  if (response.status !== 201) throw new Error(`Backup upload failed (HTTP ${response.status}).`);
  const stored = await response.json();
  if (stored.size !== bytes.length || !/^gradelings-[\da-f-]+\.glbk$/.test(stored.key)) throw new Error("Could not verify the stored backup.");
  return stored.key;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const key = await uploadBackup(process.argv[2], process.env.BACKUP_UPLOAD_URL, process.env.BACKUP_UPLOAD_TOKEN);
  console.log(`Stored ${key}.`);
}
