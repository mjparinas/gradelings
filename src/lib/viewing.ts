// Marks a browser where an admin is viewing as a family (src/server/viewAs.ts), so the apps can show the banner.
// Only a label: the server is what keeps the session view only.

const KEY = "gradelings.viewing";

export interface Viewing {
  email: string;
  /** When the session ends (ms). */
  until: number;
}

export function startViewing(email: string, until: number): void {
  try {
    localStorage.setItem(KEY, JSON.stringify({ email, until }));
  } catch {
    // Storage blocked: the banner doesn't show; the session is still view only.
  }
}

/** The raw marker, a stable string for useSyncExternalStore. */
export function viewingMark(): string {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

export function parseViewing(mark: string): Viewing | null {
  try {
    const v = JSON.parse(mark) as Partial<Viewing>;
    return typeof v?.email === "string" && typeof v.until === "number" ? { email: v.email, until: v.until } : null;
  } catch {
    return null;
  }
}

/** Ends the session and clears the family's data from this browser. */
export async function stopViewing(): Promise<void> {
  await fetch("/api/auth/logout/", { method: "POST", credentials: "same-origin" }).catch(() => undefined);
  const { useStore } = await import("./store");
  await useStore.getState().wipeDevice().catch(() => undefined);
  try {
    localStorage.clear();
  } catch {
    // Nothing was kept.
  }
  window.location.replace("/account/view-as/#ended");
}
