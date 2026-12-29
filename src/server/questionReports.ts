import "server-only";
import { audit } from "./admin";
import { run } from "./db";

/**
 * Clears the reports about one question, once it is fixed or checked, and logs who did it. `via` is set when an
 * assistant did it with that admin's MCP token. Returns how many reports were removed.
 */
export async function clearQuestionReports(adminEmail: string, unitKey: string, prompt: string, via?: "mcp"): Promise<number> {
  const removed = await run("DELETE FROM question_reports WHERE unit_key = ? AND prompt = ?", [unitKey, prompt]);
  await audit(adminEmail, "reports.clear", unitKey, { prompt: prompt.slice(0, 120), removed, ...(via ? { via } : {}) });
  return removed;
}
