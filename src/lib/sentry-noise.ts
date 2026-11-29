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
];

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
  return event;
}
