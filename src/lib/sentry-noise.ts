import type { ErrorEvent } from "@sentry/nextjs";

// Browser errors that say nothing about our code, and errors that would otherwise arrive as dozens
// of separate issues.

/**
 * Errors from scripts other apps put in the page (Zalo's in-app browser, zaloJSV2), and a device
 * whose storage is full or cancels a write: the browser cannot save to IndexedDB or localStorage,
 * which nothing we ship can fix. The app keeps working from memory and syncs again later.
 */
export const IGNORE_ERRORS = [
  /\bzaloJSV2\b/,
  /QuotaExceededError/,
  /Encountered disk full/,
  /FILE_ERROR_NO_SPACE/,
  /AbortError: The device's storage cancelled a save/i,
  // Chrome's IndexedDB failing inside the browser itself (storage fault); sync.ts already treats UnknownError as a storage problem.
  /UnknownError: An internal error was encountered in the Indexed Database server/i,
];

/**
 * Stack frames from a hashed `/__DLD__…/resources/frontend.min.js` script. That path is not ours
 * (it 404s on the site); a third-party script reports under our origin and shows up as
 * "TypeError: Failed to fetch" with no request URL. Drop the whole event when every frame is from
 * that file so it never opens a Sentry issue.
 */
const FOREIGN_FRONTEND = /\/__DLD__[a-f0-9]+\/resources\/frontend(?:\.min)?\.js(?:$|\?)/i;

/** Also passed to Sentry as denyUrls so matching script URLs are filtered before beforeSend. */
export const DENY_URLS = [FOREIGN_FRONTEND];

export function isForeignFrontend(event: ErrorEvent): boolean {
  const frames = event.exception?.values?.flatMap((v) => v.stacktrace?.frames ?? []) ?? [];
  if (frames.length === 0) return false;
  return frames.every((f) => FOREIGN_FRONTEND.test(f.filename ?? f.abs_path ?? ""));
}

/**
 * A build file that came back as an HTML page (a school web filter or captive portal answering a
 * script request) fails with "Unexpected token '<'" once per file, and each file name made its own
 * issue. Group them all as one.
 */
export function groupEvent(event: ErrorEvent): ErrorEvent {
  const ex = event.exception?.values?.[0];
  if (ex?.type === "SyntaxError" && /Unexpected token '<'|expected expression, got '<'|Invalid or unexpected token/.test(ex.value ?? "")) {
    event.fingerprint = ["script-served-as-html"];
  }
  // Truncated or garbled scripts can also fail with these messages. A parse error has no stack frames;
  // the same message thrown while a script runs does, and stays a separate issue.
  if (
    ex?.type === "SyntaxError" &&
    /^(Unexpected end of input|Invalid regular expression: missing \/)$/.test(ex.value ?? "") &&
    !ex.stacktrace?.frames?.length
  ) {
    event.fingerprint = ["script-served-as-html"];
  }
  return event;
}
