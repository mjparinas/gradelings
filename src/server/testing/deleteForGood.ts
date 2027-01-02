import "server-only";
import { DELETE as realDelete } from "@/app/api/account/route";
import { DELETE_PHRASE } from "@/lib/accountDeletion";
import { eraseDue } from "@/server/deletionQueue";

/**
 * Tests only. Deleting an account locks it and erases it days later. Tests that check what erasing removes don't care
 * about the wait, so this runs the real route with the phrase typed, then the daily job's erasing as if the days had
 * passed. Tests of the wait itself (deletionQueue.test.ts) import the route directly.
 */
export async function DELETE(req: Request): Promise<Response> {
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const res = await realDelete(new Request(req.url, { method: "DELETE", headers: req.headers, body: JSON.stringify({ phrase: DELETE_PHRASE, ...body }) }));
  const { eraseAt } = (await res.clone().json().catch(() => ({}))) as { eraseAt?: number };
  if (eraseAt) await eraseDue("http://localhost", eraseAt);
  return res;
}
