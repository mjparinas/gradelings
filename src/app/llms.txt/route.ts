import { llmsTxt } from "@/components/site/llmsTxt";

export const dynamic = "force-static";

/** A markdown overview of the public site for agents (https://llmstxt.org/). */
export function GET() {
  return new Response(llmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
