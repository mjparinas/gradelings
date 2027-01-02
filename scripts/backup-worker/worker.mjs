// The scheduled job can only add a new encrypted object. It has no bucket credentials.
import { timingSafeEqual } from "node:crypto";
import { Buffer } from "node:buffer";

const worker = {
  async fetch(request, env) {
    const auth = Buffer.from(request.headers.get("Authorization") ?? "");
    const expected = Buffer.from(`Bearer ${env.UPLOAD_TOKEN}`);
    if (request.method !== "PUT" || new URL(request.url).pathname !== "/backup" ||
        !env.UPLOAD_TOKEN || auth.length !== expected.length || !timingSafeEqual(auth, expected)) {
      return new Response(null, { status: 404 });
    }
    const sha256 = request.headers.get("X-Backup-SHA256") ?? "";
    const size = Number(request.headers.get("Content-Length"));
    if (!request.body || !/^[a-f0-9]{64}$/.test(sha256) || !Number.isSafeInteger(size) || size < 1024 || size > 100_000_000) {
      return new Response(null, { status: 400 });
    }
    const day = new Date().toISOString().slice(0, 10);
    const key = `gradelings-${day}-${crypto.randomUUID()}.glbk`;
    // R2 verifies the SHA-256 before committing the write. Never replace an existing backup.
    const stored = await env.BACKUPS.put(key, request.body, { sha256, onlyIf: { etagDoesNotMatch: "*" } });
    if (!stored || stored.size !== size) return new Response(null, { status: 502 });
    return Response.json({ key, size }, { status: 201 });
  },
};

export default worker;
