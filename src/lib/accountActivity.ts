import { GRADE_LABEL } from "@/content/subjects";
import { FRAMEWORKS } from "@/content/frameworks";
import type { GradeId } from "@/content/types";

// Who did what on a family's account (owner, January 2, 2027; docs/decisions/2027-01-02-who-did-what-on-an-account.md).
// Each entry names the adult who was signed in and the kind of device, never where they were, and never a child's
// answers or results. Shown to staff on the family's page in the admin panel.

/** How long an entry is kept. */
export const ACTIVITY_DAYS = 365;

export const ACTIVITY_LABELS = {
  "signed-in": "Signed in",
  "signed-out": "Signed out",
  "signed-out-others": "Signed out other devices",
  "password-changed": "Changed the password",
  "password-reset": "Set a new password from an emailed link",
  "child-added": "Added a child",
  "child-changed": "Changed a child's details",
  "child-removed": "Removed a child",
  "adult-invited": "Invited another adult",
  "adult-joined": "Joined the family",
  "adult-removed": "Removed another adult",
  "consent-given": "Gave permission to sync (US)",
  "consent-withdrawn": "Withdrew permission to sync (US)",
  "account-deleted": "Deleted the account",
} as const;
export type ActivityAction = keyof typeof ACTIVITY_LABELS;

/** Changes staff made to a family, from the change log, in the same plain words. Others show their own name. */
const STAFF_LABELS: Record<string, string> = {
  "account.delete": "Deleted the account",
  "account.restore": "Restored the account",
  "account.erase": "Erased the account",
  "child.reset": "Reset a child's progress",
  "user.view-as-link": "Made a link to view the account as the family",
  "user.view-as": "Viewed the account as the family",
  "user.restore-from-backup": "Restored practice from a backup",
  "user.sign-out": "Signed them out everywhere",
  "user.verify-email": "Confirmed the email",
  "user.extend-trial": "Extended the trial",
  "user.grant-access": "Gave access",
  "user.remove-access": "Removed access",
};

export interface ActivityDetail {
  /** How someone signed in: "password", "Google", "an emailed link". */
  how?: string;
  profileId?: string;
  /** What a child's grade or region was and became. */
  grade?: [string, string];
  framework?: [string, string];
  renamed?: boolean;
}

export interface ActivityEntry {
  at: number;
  action: string;
  /** The signed-in adult's email, a staff member's, or null when nobody signed in (or the adult has left). */
  who: string | null;
  staff: boolean;
  device: string | null;
  /** Four characters that tell one sign-in from another on the same kind of device. */
  session: string | null;
  /** The child's first name, when the entry is about one. */
  child: string | null;
  detail: ActivityDetail | null;
}

const grade = (g: string) => GRADE_LABEL[g as GradeId] ?? g;
const region = (f: string) => FRAMEWORKS.find((x) => x.id === f)?.region ?? f;

/** "Changed Maya's details: curriculum from Florida to British Columbia". */
export function describeActivity(e: Pick<ActivityEntry, "action" | "child" | "detail">): string {
  const label = ACTIVITY_LABELS[e.action as ActivityAction] ?? STAFF_LABELS[e.action] ?? e.action;
  const d = e.detail ?? {};
  const said = e.child ? label.replace("a child's", `${e.child}'s`).replace("a child", e.child) : label;
  const parts = [
    d.how ? `with ${d.how}` : "",
    d.grade ? `grade from ${grade(d.grade[0])} to ${grade(d.grade[1])}` : "",
    d.framework ? `curriculum from ${region(d.framework[0])} to ${region(d.framework[1])}` : "",
    d.renamed ? "name" : "",
  ].filter(Boolean);
  if (!parts.length) return said;
  return d.how ? `${said} ${parts.join(", ")}` : `${said}: ${parts.join(", ")}`;
}
