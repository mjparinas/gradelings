import type { ErrorEvent } from "@sentry/nextjs";
import { describe, expect, it } from "vitest";
import { DENY_URLS, IGNORE_ERRORS, groupEvent, isForeignFrontend } from "./sentry-noise";

const event = (type: string, value: string): ErrorEvent => ({ type: undefined, exception: { values: [{ type, value }] } });

describe("Sentry noise", () => {
  it("groups every script that came back as an HTML page into one issue", () => {
    expect(groupEvent(event("SyntaxError", "Unexpected token '<'")).fingerprint).toEqual(["script-served-as-html"]);
    expect(groupEvent(event("SyntaxError", "expected expression, got '<'")).fingerprint).toEqual(["script-served-as-html"]);
    // Chrome's wording when a filter or proxy rewrites or garbles a script instead of replacing it.
    expect(groupEvent(event("SyntaxError", "Invalid or unexpected token")).fingerprint).toEqual(["script-served-as-html"]);
  });

  it.each(["Unexpected end of input", "Invalid regular expression: missing /"])("groups a truncated or garbled script with blocked build files: %s", (message) => {
    expect(groupEvent(event("SyntaxError", message)).fingerprint).toEqual(["script-served-as-html"]);
    const runtime = event("SyntaxError", message);
    runtime.exception!.values![0].stacktrace = { frames: [{ filename: "/_next/static/chunks/app.js", function: "run" }] };
    expect(groupEvent(runtime).fingerprint).toBeUndefined();
  });

  it("leaves other errors to Sentry's own grouping", () => {
    expect(groupEvent(event("SyntaxError", "Unexpected end of JSON input")).fingerprint).toBeUndefined();
    expect(groupEvent(event("SyntaxError", "Unexpected token '}'")).fingerprint).toBeUndefined();
    expect(groupEvent(event("TypeError", "Unexpected token '<'")).fingerprint).toBeUndefined();
    expect(groupEvent({ type: undefined }).fingerprint).toBeUndefined();
  });

  it("ignores errors from Zalo's in-app browser and nothing of ours", () => {
    const ignored = (m: string) => IGNORE_ERRORS.some((r) => r.test(m));
    expect(ignored("ReferenceError: Can't find variable: zaloJSV2")).toBe(true);
    expect(ignored("ReferenceError: Can't find variable: speak")).toBe(false);
  });

  it("ignores a device with a full disk", () => {
    const ignored = (m: string) => IGNORE_ERRORS.some((r) => r.test(m));
    expect(ignored("QuotaExceededError: Encountered disk full while committing transaction.")).toBe(true);
    expect(ignored("UnknownError: Connection is closing because of: IO error: 000003.log: FILE_ERROR_NO_SPACE (ChromeMethodBFE)")).toBe(true);
    expect(ignored("UnknownError: Connection is closing because of: IO error: corrupt")).toBe(false);
  });

  it("ignores Chrome's own IndexedDB internal error", () => {
    const ignored = (m: string) => IGNORE_ERRORS.some((r) => r.test(m));
    expect(ignored("UnknownError: An internal error was encountered in the Indexed Database server")).toBe(true);
  });

  it("ignores a browser-cancelled storage transaction", () => {
    const ignored = (m: string) => IGNORE_ERRORS.some((r) => r.test(m));
    expect(ignored("AbortError: The device's storage cancelled a save.")).toBe(true);
    expect(ignored("AbortError: The user cancelled the request.")).toBe(false);
  });

  it("drops Failed-to-fetch noise whose stack is only a foreign /__DLD__/ frontend bundle", () => {
    const foreign = "/__DLD__39e5750368b30edc75af3b176c449b445e076d021fbf70ee5f56abcf5138c2ce/resources/frontend.min.js";
    expect(
      isForeignFrontend({
        type: undefined,
        exception: {
          values: [
            {
              type: "TypeError",
              value: "Failed to fetch",
              stacktrace: {
                frames: [
                  { filename: foreign, function: "sp.flush" },
                  { filename: foreign, function: "Iv.fetch", abs_path: `https://www.gradelings.com${foreign}` },
                ],
              },
            },
          ],
        },
      }),
    ).toBe(true);
    expect(DENY_URLS.some((r) => r.test(foreign))).toBe(true);
    expect(
      isForeignFrontend({
        type: undefined,
        exception: {
          values: [
            {
              type: "TypeError",
              value: "Failed to fetch",
              stacktrace: { frames: [{ filename: "/_next/static/chunks/app.js", function: "load" }] },
            },
          ],
        },
      }),
    ).toBe(false);
    expect(isForeignFrontend(event("TypeError", "Failed to fetch"))).toBe(false);
  });
});
