// App name: change it here and it updates across the site and the install manifest.
export const APP_NAME = "Gradelings";
/** Per-letter colours for the name, shared by the play screen and the public header. */
export const WORDMARK_COLOURS = ["#4f8ef7", "#e9559a", "#25b47e", "#ff9636", "#8b5cf6", "#06b6d4"] as const;
export const MASCOT_NAME = "Ollie";

// Used by the privacy policy and terms. Replace both before launch (see docs/DEPLOY.md).
export const LEGAL_NAME = "Gradelings";

/** The owner's own test accounts (checkout testing). Admin metrics leave them out, along with ADMIN_EMAILS and SUPPORT_EMAILS accounts. */
export const TEST_ACCOUNT_EMAILS: readonly string[] = ["mjparinas@gmail.com"];
export const CONTACT_EMAIL = "hello@gradelings.com";
/**
 * True for an address on our own mail domain. Resend receives that mail, so it lands in the admin Inbox;
 * family nudges skip these accounts (the Play review login is one of them).
 */
export function isOwnDomainEmail(email: string): boolean {
  const domain = CONTACT_EMAIL.slice(CONTACT_EMAIL.lastIndexOf("@") + 1).toLowerCase();
  return email.trim().toLowerCase().endsWith(`@${domain}`);
}
/**
 * The brand's own social profiles (full https URLs), listed as `sameAs` in the site's Organization structured data so
 * search engines tie them to the site. Add each one once the account exists; never list a profile we don't own.
 */
export const SOCIAL_PROFILES: string[] = [
  "https://www.instagram.com/gradelings_com/",
  "https://www.pinterest.com/gradelings",
  "https://www.facebook.com/people/Gradelings/61595170062640/",
];
/**
 * The social accounts the brand will have (owner's decision, October 2026). Until each one's URL is in
 * `SOCIAL_PROFILES`, the admin panel's to-do list asks for it (`missingSocialPlatforms`), except a platform marked
 * `later`, which the owner has put off (YouTube, October 2026).
 */
export const SOCIAL_PLATFORMS = [
  { name: "Instagram", host: "instagram.com" },
  { name: "YouTube", host: "youtube.com", later: true },
  { name: "Pinterest", host: "pinterest.com" },
  { name: "Facebook", host: "facebook.com" },
] as const;

/** The platform a profile URL belongs to, if it is one of ours. Pinterest's country sites (pinterest.ca) count as Pinterest. */
function platformOf(url: string): (typeof SOCIAL_PLATFORMS)[number] | undefined {
  let host: string;
  try {
    host = new URL(url).hostname.replace(/^(www|m)\./, "");
  } catch {
    return undefined;
  }
  return SOCIAL_PLATFORMS.find((p) => host === p.host || host.split(".")[0] === p.host.split(".")[0]);
}

/** The chosen platforms, not put off for later, with no profile URL listed yet. */
export function missingSocialPlatforms(profiles: readonly string[] = SOCIAL_PROFILES): string[] {
  const listed = new Set(profiles.map(platformOf));
  return SOCIAL_PLATFORMS.filter((p) => !("later" in p && p.later) && !listed.has(p)).map((p) => p.name);
}

/** The listed profiles with their platform's name, in `SOCIAL_PLATFORMS` order, for the site footer. */
export function socialLinks(profiles: readonly string[] = SOCIAL_PROFILES): { name: string; href: string }[] {
  return SOCIAL_PLATFORMS.flatMap((p) => {
    const href = profiles.find((u) => platformOf(u) === p);
    return href ? [{ name: p.name, href }] : [];
  });
}
/** Hostname a parent types into a browser. The Android app names this site because it can't take payment. */
export const SITE_HOST = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://gradelings.com").hostname.replace(/^www\./, "");
/** How soon a person answers mail, shown on Contact and Help. Keep it true. */
export const REPLY_TIME = "one business day";
/** Postal address shown in the legal pages and every email's footer (CASL requires it in commercial email). Nothing is shown while it is empty. */
export const MAILING_ADDRESS = "603 Front Street #810, Lynden, WA 98264";
/** Bump when the privacy policy or terms change. */
export const LEGAL_UPDATED = "December 21, 2026";
/** Date of the AI review of the privacy policy and terms (see docs/DEPLOY.md). This is not a lawyer's review. */
export const LEGAL_AI_REVIEWED = "October 9, 2026";

/** The Android app's Google Play listing (package `com.gradelings.app`). */
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.gradelings.app";
