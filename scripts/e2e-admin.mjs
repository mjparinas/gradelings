// End-to-end check of the admin panel: the admin signs in, sees the overview and its charts, saves the
// monthly costs, opens the list behind a tile (and a family from it), switches the Shop off
// (and the kids' app hides it), makes a code, saves an A/B test, finds a family and gives it access,
// works the to-do list, writes an email to a family (no email is really sent: the server has no email keys),
// opens the Emails, Inbox, Funnel, Traffic, Automations and System tabs, the billing panel and the CSV download, turns maintenance mode on and off, and every tab passes the axe-core accessibility scan. A non-admin account
// is turned away.
//
//   ADMIN_EMAILS=admin-e2e@example.com npm start      # in one terminal, after npm run build
//   node scripts/e2e-admin.mjs http://localhost:3000 e2e-shots/admin
// It marks the accounts' emails as confirmed straight in the local database file (DATABASE_URL, or
// ./data/gradelings.db), because no email is sent in tests.
import fs from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { createClient } from "@libsql/client";
import { chromium } from "playwright";
import { confirmEmailInDb, newChild, vis } from "./helpers.mjs";

const BASE = process.argv[2] || "http://localhost:3000";
const OUT = process.argv[3] || "e2e-shots/admin";
const ADMIN = process.env.E2E_ADMIN_EMAIL || "admin-e2e@example.com";
const PASSWORD = "correct horse battery";
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
fs.mkdirSync(OUT, { recursive: true });
const errors = [];
const fail = (msg) => {
  console.error("FAIL:", msg);
  process.exitCode = 1;
};
const check = (cond, msg) => {
  if (!cond) fail(msg);
  else console.log("ok  ", msg);
};

// Opened after the first sign-up, which is when the server creates the database file.
let db;
async function account(email) {
  const res = await fetch(`${BASE}/api/auth/signup/`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email, password: PASSWORD }) });
  check(res.status === 200 || res.status === 409, `account ${email} exists`);
  db ??= createClient({ url: process.env.DATABASE_URL ?? "file:./data/gradelings.db", authToken: process.env.DATABASE_AUTH_TOKEN });
  await confirmEmailInDb(db, email);
}
const parentEmail = `parent-${Date.now()}@example.com`;
await account(ADMIN);
await account(parentEmail);
// Signed up 5 days ago and never practised, so the parent is on the admin's to-do list.
await db.execute({ sql: "UPDATE families SET created_at = ? WHERE id = (SELECT family_id FROM parents WHERE email = ?)", args: [Date.now() - 5 * 86_400_000, parentEmail] });

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
const page = await context.newPage();
page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
page.on("console", (m) => {
  if (m.type() !== "error") return;
  const t = m.text();
  // The panel asks "am I an admin?" before signing in, which answers 404 on purpose.
  if (/Failed to load resource|40[14]/.test(t)) return;
  errors.push(`console: ${t}`);
});
const shot = (name) => page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
async function scanOn(target, name) {
  await target.waitForTimeout(300);
  const { violations } = await new AxeBuilder({ page: target }).withTags(TAGS).analyze();
  for (const v of violations) fail(`${name}: ${v.id} (${v.impact}) ${v.help}, e.g. ${v.nodes[0]?.target.join(" ")}`);
  if (!violations.length) console.log(`ok   ${name} has no automated accessibility problems`);
}
const scan = (name) => scanOn(page, name);
/** Which area owns each tab after the nav was grouped (AdminApp NAV_GROUPS). */
const TAB_AREA = {
  "To Do": "Work",
  Users: "Work",
  Inbox: "Work",
  Feedback: "Work",
  Reports: "Work",
  Overview: "Numbers",
  Funnel: "Reach",
  Traffic: "Reach",
  Emails: "Reach",
  Automations: "Reach",
  Codes: "Money",
  Sales: "Money",
  Flags: "Configure",
  "A/B Tests": "Configure",
  System: "Configure",
  Log: "Configure",
};
const tab = async (name) => {
  const area = TAB_AREA[name];
  if (area) {
    const areas = page.getByRole("navigation", { name: "Admin areas" });
    const areaBtn = areas.getByRole("button", { name: new RegExp(`^${area}`) });
    if ((await areaBtn.getAttribute("aria-current")) !== "true") await areaBtn.click();
  }
  // "To Do" carries a count after its name.
  await page.getByRole("navigation", { name: "Admin sections" }).getByRole("button", name === "To Do" ? { name: /^To Do/ } : { name, exact: true }).click();
  await page.waitForTimeout(400);
};
/** Opens a closed Overview metric disclosure. */
const expand = async (name) => {
  const btn = page.getByRole("button", { name, exact: true });
  if ((await btn.getAttribute("aria-expanded")) !== "true") await btn.click();
};
async function signIn(email) {
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(PASSWORD);
  await page.getByRole("button", { name: "Sign In" }).click();
}
// Lifetime access and turning off a default-on flag ask the browser to confirm.
page.on("dialog", (d) => d.accept());

// A parent is not an admin.
await page.goto(`${BASE}/admin/`);
await page.getByRole("heading", { name: "Admin Sign In" }).waitFor();
await scan("admin sign-in");
await signIn(parentEmail);
check(await page.getByRole("heading", { name: "Not an Admin Account" }).waitFor({ timeout: 8000 }).then(() => true, () => false), "a parent account is turned away");
await page.getByRole("button", { name: "Sign Out" }).click();

// The admin gets in.
await page.getByRole("heading", { name: "Admin Sign In" }).waitFor();
await signIn(ADMIN);
check(await page.getByRole("heading", { name: "Needs you" }).waitFor({ timeout: 15000 }).then(() => true, () => false), "the admin sees the overview");
check(await page.getByRole("img", { name: "Revenue by Month" }).first().waitFor({ timeout: 15000 }).then(() => true, () => false), "the overview charts revenue by month");
await expand("Customers");
await expand("Growth");
check(await page.getByText("Families", { exact: true }).first().waitFor({ timeout: 15000 }).then(() => true, () => false), "the overview lists families");
check(await page.getByRole("img", { name: "Sign-Ups per Week" }).first().waitFor({ timeout: 15000 }).then(() => true, () => false), "the overview charts sign-ups");
check(await page.getByRole("heading", { name: "Trial to Paid" }).waitFor({ timeout: 8000 }).then(() => true, () => false), "the overview has the trial-to-paid insights");
check(await page.getByRole("heading", { name: "Where Sign-Ups Come From" }).waitFor({ timeout: 8000 }).then(() => true, () => false), "the overview has the sign-up sources insights");
await page.getByLabel("Monthly running costs (CAD)").fill("120");
await page.getByRole("button", { name: "Save Costs" }).click();
check(await page.getByText("Monthly costs saved.").waitFor({ timeout: 8000 }).then(() => true, () => false), "the admin saves monthly costs for profit");
check(await page.getByText("with costs of $120.00 a month").waitFor({ timeout: 8000 }).then(() => true, () => false), "the projected profit uses the costs");
await shot("overview");
await scan("overview");

// A tile opens the list behind it; an email in the list opens that family in Users.
await page.getByRole("button", { name: /^Families \d/ }).click();
const list = page.getByRole("dialog", { name: "Families" });
check(await list.getByRole("button", { name: parentEmail }).waitFor({ timeout: 8000 }).then(() => true, () => false), "the Families tile lists the families");
await page.screenshot({ path: `${OUT}/overview-families.png` });
await page.setViewportSize({ width: 360, height: 740 });
await page.waitForTimeout(200);
check(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), "on a phone the list window doesn't scroll the page sideways");
await page.screenshot({ path: `${OUT}/overview-families-phone.png` });
await page.setViewportSize({ width: 1280, height: 900 });
await scan("families list");
await page.keyboard.press("Escape");
check(!(await vis(list)), "Escape closes the list");
await page.getByRole("button", { name: /^Profit this month / }).click();
check(await vis(page.getByRole("dialog", { name: "Profit by Month" })), "the profit tile breaks profit down by month");
await page.getByRole("button", { name: "Close" }).click();
await page.getByRole("button", { name: /^Families \d/ }).click();
await list.getByRole("button", { name: parentEmail }).click();
check(await page.getByRole("heading", { name: "Account Snapshot" }).waitFor({ timeout: 8000 }).then(() => true, () => false), "an email in the list opens the family in Users");
await page.getByRole("navigation", { name: "Family sections" }).getByRole("button", { name: "Access" }).click();
check(await page.getByRole("button", { name: "Give Lifetime Access" }).waitFor({ timeout: 8000 }).then(() => true, () => false), "the family Access section offers lifetime access");
await tab("Overview");
await expand("Customers");
await expand("Growth");

// Switch the Shop off, and the kids' app hides it. The switch shows the saved state, so it changes
// once the server has answered.
await tab("Flags");
const shop = page.getByRole("listitem").filter({ hasText: "The pretend coin shop." }).getByRole("switch");
async function setShop(on) {
  if ((await shop.isChecked()) !== on) await shop.click({ force: true }); // the checkbox is visually hidden behind its switch
  for (let i = 0; i < 40 && (await shop.isChecked()) !== on; i++) await page.waitForTimeout(150);
  return (await shop.isChecked()) === on;
}
check(await setShop(false), "the Shop flag is off");
await shot("flags");
await scan("flags");

const kid = await (await browser.newContext({ viewport: { width: 1180, height: 820 }, hasTouch: true, reducedMotion: "reduce" })).newPage();
await kid.goto(`${BASE}/play/`);
await kid.getByRole("button", { name: /Let.s go/ }).click({ force: true });
await newChild(kid, "Sam", "Grade 3");
await kid.getByRole("button", { name: /Adventure/ }).waitFor();
await kid.waitForTimeout(1000);
check(!(await vis(kid.getByRole("button", { name: /Shop.*to spend/ }))), "the kids' app hides the Shop while the flag is off");
check(await vis(kid.getByRole("button", { name: /Trophies/ })), "other tiles still show");

check(await setShop(true), "the Shop flag is on again");
await kid.reload();
await kid.getByRole("button", { name: /Adventure/ }).waitFor();
await kid.waitForTimeout(1000);
check(await vis(kid.getByRole("button", { name: /Shop.*to spend/ })), "the Shop comes back when the flag is on again");

// Make a code.
await tab("Codes");
await page.getByLabel("Use limit (optional)").fill("10");
await page.getByLabel("Note (who it's for, optional)").fill("e2e");
await page.getByRole("button", { name: "Make Code" }).click();
check(await page.getByText(/New code:/).waitFor({ timeout: 8000 }).then(() => true, () => false), "the admin makes an access code");
await shot("codes");
await scan("codes");

// Save an A/B test and start it.
await tab("A/B Tests");
const key = `e2e-${Date.now()}`;
await page.getByLabel(/^Key/).fill(key);
await page.getByRole("button", { name: "Save Draft" }).click();
await page.getByRole("heading", { name: key }).waitFor();
await page.getByRole("listitem").filter({ has: page.getByRole("heading", { name: key }) }).getByRole("button", { name: "Start" }).click();
check(await page.getByText(/Running since/).first().waitFor({ timeout: 8000 }).then(() => true, () => false), "the admin starts an A/B test");
await shot("experiments");
await scan("experiments");

// The to-do list suggests a "getting started" email to the parent who never practised.
await tab("To Do");
const item = page.getByRole("listitem").filter({ hasText: parentEmail });
check(await item.getByText("Signed up, never practised").waitFor({ timeout: 8000 }).then(() => true, () => false), "the to-do list shows a family that never practised");
await item.getByRole("button", { name: "Write Email" }).click();
check(await vis(item.getByLabel("Preview").getByText(/One minute to set up/)), "the to-do item opens a getting-started email");
await shot("todo");
await scan("to do");

// The Emails tab counts who a group send would reach; nothing is sent.
await tab("Emails");
check(await page.getByText(/This send reaches|Nobody in this group/).waitFor({ timeout: 8000 }).then(() => true, () => false), "the Emails tab counts who a group send reaches");
check(await vis(page.getByRole("region", { name: "Emails sent" })), "the email log lists account emails");
await shot("emails");
await scan("emails");

await tab("Inbox");
check(await page.getByText(/Email isn.t set up yet/).waitFor({ timeout: 8000 }).then(() => true, () => false), "the inbox says when email isn't set up");
await scan("inbox");

// Find the parent and give lifetime access.
await tab("Users");
await page.getByLabel("Search by email or family id").fill(parentEmail);
await page.getByRole("button", { name: "Search", exact: true }).click();
await page.getByRole("button", { name: parentEmail }).click();
const familyNav = () => page.getByRole("navigation", { name: "Family sections" });
check(await page.getByText(/Last sign-in:/).waitFor({ timeout: 8000 }).then(() => true, () => false), "a family's page shows the last sign-in");
await familyNav().getByRole("button", { name: "Access" }).click();
await page.getByRole("button", { name: "Give Lifetime Access" }).click();
check(await page.getByText("Lifetime access given.").waitFor({ timeout: 8000 }).then(() => true, () => false), "the admin gives a family lifetime access");
// Access reloads on the same tab; Remove Access only appears once accessUntil is set.
check(await page.getByRole("button", { name: "Remove Access" }).waitFor({ timeout: 8000 }).then(() => true, () => false), "the family shows lifetime access");
await familyNav().getByRole("button", { name: "Summary" }).click();
check(await page.getByText("Lifetime", { exact: true }).first().waitFor({ timeout: 8000 }).then(() => true, () => false), "Summary lists lifetime under code or admin access");
await familyNav().getByRole("button", { name: "Billing" }).click();
check(await vis(page.getByRole("heading", { name: "Email This Family" })), "a family's page offers to email them");
// With no email keys on the server, sending is refused and nothing goes out.
await page.getByRole("button", { name: "Send Email" }).click();
check(await page.getByText("The email couldn't be sent. Check the email settings.").waitFor({ timeout: 8000 }).then(() => true, () => false), "sending without email keys says so");
check(await vis(page.getByRole("heading", { name: "Billing" })), "a family's page shows its billing");
check(await vis(page.getByText(/Stripe isn.t set up/)), "billing says when Stripe isn't set up");
await shot("user");
await scan("user");

// Seed a child with practice on the parent's account, then check Account Activity, View as, Reset Progress, Delete and Restore.
const jsonHeaders = { "content-type": "application/json", origin: BASE, "user-agent": "Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X)" };
const parentLogin = await fetch(`${BASE}/api/auth/login/`, { method: "POST", headers: jsonHeaders, body: JSON.stringify({ email: parentEmail, password: PASSWORD }) });
check(parentLogin.status === 200, "the parent signs in before deletion");
const parentCookie = (parentLogin.headers.get("set-cookie") ?? "").split(";")[0];
const kidId = `maya-${Date.now()}`;
const synced = await fetch(`${BASE}/api/sync/`, {
  method: "POST",
  headers: { ...jsonHeaders, cookie: parentCookie },
  body: JSON.stringify({
    profiles: [{ id: kidId, name: "Maya", grade: "3", framework: "ca-bc", avatar: "ollie", colour: "#fff", createdAt: 1, updatedAt: 1000 }],
    events: [{
      id: `ev-${kidId}`, profileId: kidId, type: "answer", t: Date.now() - 1000,
      unit: "3/math/fractions", correct: true, attempts: 1, revealed: false, ms: 3000, mode: "practice",
    }],
  }),
});
check(synced.status === 200, "the parent syncs a child and an answer");

await page.getByRole("button", { name: "← All Users" }).click();
await page.getByRole("button", { name: parentEmail }).click();
check(await page.getByText("Added Maya").waitFor({ timeout: 8000 }).then(() => true, () => false), "Account Activity shows who added the child");
await page.getByLabel("Why are you viewing it?").fill("e2e check");
await page.getByRole("button", { name: "Make Link" }).click();
const linkInput = page.getByLabel(/Open this in a private window/);
await linkInput.waitFor({ timeout: 8000 });
const viewUrl = await linkInput.inputValue();
check(viewUrl.includes("/account/view-as/#"), "the admin makes a one-time view-as link");
await scan("user with activity and view-as link");

const viewerCtx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
const viewer = await viewerCtx.newPage();
viewer.on("pageerror", (e) => errors.push(`viewer pageerror: ${e.message}`));
await viewer.goto(viewUrl);
await viewer.getByRole("heading", { name: "View as a family" }).waitFor();
await scanOn(viewer, "view-as start");
await viewer.getByRole("button", { name: "Start viewing" }).click();
check(await viewer.getByRole("heading", { name: /You.re viewing as a family/ }).waitFor({ timeout: 10000 }).then(() => true, () => false), "the view-as link starts a view-only session");
await scanOn(viewer, "view-as ready");
await viewer.getByRole("link", { name: /Open the kids. app/ }).click();
const viewBanner = viewer.getByRole("region", { name: "Viewing as a family" });
check(await viewBanner.getByText(/View only: nothing you do here is saved/).waitFor({ timeout: 10000 }).then(() => true, () => false), "the kids' app shows the view-only banner");
const mayaTile = viewer.getByRole("button", { name: /Maya/ });
check(await mayaTile.waitFor({ timeout: 10000 }).then(() => true, () => false), "the view-only session loads the family's child");
await mayaTile.click();
check(await viewer.getByRole("button", { name: /Adventure/ }).waitFor({ timeout: 10000 }).then(() => true, () => false), "the view-only session opens the child's hub");
await scanOn(viewer, "kids' app while viewing as a family");
await viewBanner.getByRole("button", { name: "Stop viewing" }).click();
check(await viewer.getByRole("heading", { name: "Viewing ended" }).waitFor({ timeout: 10000 }).then(() => true, () => false), "stopping viewing returns to the end screen");
check((await viewerCtx.request.get(`${BASE}/api/auth/me/`)).status() === 401, "stopping viewing signs the browser out");
await viewer.goto(`${BASE}/play/`);
await viewer.getByRole("button", { name: /Let.s go/ }).waitFor({ timeout: 10000 });
check(!(await viewBanner.count()) && !(await mayaTile.count()), "reopening the app after viewing shows no family or banner");
await viewerCtx.close();

await familyNav().getByRole("button", { name: "Danger" }).click();
await scan("user danger");
await page.getByLabel("Child").selectOption(kidId);
await page.getByLabel("Type RESET to confirm").fill("RESET");
await page.getByRole("button", { name: "Reset Progress" }).click();
check(await page.getByText(/Progress reset/).waitFor({ timeout: 8000 }).then(() => true, () => false), "the admin resets a child's progress");

await page.getByLabel(/Type the account.s email to confirm/).fill(parentEmail);
await page.getByRole("button", { name: "Delete Account" }).click();
check(await page.getByText("Deleted. You can restore it until it is erased.").waitFor({ timeout: 8000 }).then(() => true, () => false), "the admin puts an account in the delete queue");
check(await vis(page.getByRole("button", { name: "Restore Account" })), "a deleted account offers Restore Account");
await scan("user deleted");
const lockedLogin = await fetch(`${BASE}/api/auth/login/`, { method: "POST", headers: jsonHeaders, body: JSON.stringify({ email: parentEmail, password: PASSWORD }) });
check(lockedLogin.status === 403, "a deleted account cannot sign in while waiting to be erased");

await page.getByRole("button", { name: "Restore Account" }).click();
check(await page.getByText("Restored. They can sign in again.").waitFor({ timeout: 8000 }).then(() => true, () => false), "the admin restores a deleted account");
const restoredLogin = await fetch(`${BASE}/api/auth/login/`, { method: "POST", headers: jsonHeaders, body: JSON.stringify({ email: parentEmail, password: PASSWORD }) });
check(restoredLogin.status === 200, "a restored account can sign in again");

await familyNav().getByRole("button", { name: "Summary" }).click();
check(await vis(page.getByText("Viewed the account as the family")), "Account Activity records the view-as session");
check(await vis(page.getByText("Restored the account")), "Account Activity records restoring the account");

// The CSV downloads hold accounts, never children.
const csv = await page.evaluate(async () => (await fetch("/api/admin/export/?type=users")).text());
check(csv.startsWith("family_id,email,signed_up") && csv.includes(parentEmail) && !csv.includes("Sam"), "the accounts CSV lists the parent and no child's name");
const payCsv = await page.evaluate(async () => (await fetch("/api/admin/export/?type=payments")).headers.get("content-disposition"));
check(/^attachment; filename="payments-\d{4}-\d{2}-\d{2}\.csv"$/.test(payCsv ?? ""), "the payments CSV downloads as a file");

// The funnel shows how far families got and links each stuck group to the Emails tab.
await tab("Funnel");
check(await page.getByRole("heading", { name: "1. Signed Up" }).waitFor({ timeout: 8000 }).then(() => true, () => false), "the Funnel tab shows the steps");
await shot("funnel");
await scan("funnel");
const stuck = page.getByRole("button", { name: /^Email the Families/ }).first();
if (await vis(stuck)) {
  await stuck.click();
  check(await page.getByText(/This send reaches|Nobody in this group/).waitFor({ timeout: 8000 }).then(() => true, () => false), "a funnel link opens the Emails tab on that group");
}

// Traffic: without Google or Vercel keys, each part says which settings to add.
await tab("Traffic");
check(await page.getByText(/GOOGLE_SERVICE_ACCOUNT_KEY/).waitFor({ timeout: 15000 }).then(() => true, () => false), "the Traffic tab says how to set up Search Console");
check(await vis(page.getByRole("heading", { name: "Visits to the Public Pages" })), "the Traffic tab has a visits section");
check(await page.locator('[aria-busy="true"]').first().waitFor({ state: "detached", timeout: 15000 }).then(() => true, () => false), "both Traffic parts finish loading");
await shot("traffic");
await scan("traffic");

// Automations: every nudge starts off, and nothing is switched on here.
await tab("Automations");
check(await page.getByRole("heading", { name: "Alerts to You" }).waitFor({ timeout: 8000 }).then(() => true, () => false), "the Automations tab shows the alerts");
const nudges = page.getByRole("listitem").filter({ has: page.getByRole("button", { name: "Edit the Email" }) });
await nudges.first().waitFor({ timeout: 8000 });
check((await nudges.count()) >= 4 && (await nudges.getByText("On", { exact: true }).count()) === 0, "every automatic nudge starts off");
await nudges.first().getByRole("button", { name: "Turn On" }).click();
check(await nudges.first().getByRole("button", { name: "Start Sending" }).isDisabled(), "turning a nudge on waits for TURN ON to be typed");
await shot("automations");
await scan("automations");

// Saved replies in the inbox.
await tab("Inbox");
await page.getByRole("button", { name: /^Edit \(\d+\)$/ }).click();
check(await vis(page.getByRole("button", { name: "Add a Reply" })), "the inbox offers saved replies to edit");
await scan("saved replies");

// The System page checks every service from the server; tokens never reach the browser. The status pages are
// read live, so only the parts that don't depend on the network are checked here. Every card shows at once and
// fills in when its own check is done.
await tab("System");
check(await page.getByRole("heading", { name: "Database", exact: true }).waitFor({ timeout: 5000 }).then(() => true, () => false), "the System tab shows every card straight away");
const database = page.locator("li").filter({ has: page.getByRole("heading", { name: "Database", exact: true }) });
check(await database.getByText(/answered in \d+ ms/).waitFor({ timeout: 30000 }).then(() => true, () => false), "the database card fills in when its check is done");
check(await page.locator('[aria-busy="true"]').first().waitFor({ state: "detached", timeout: 30000 }).then(() => true, () => false), "every card finishes loading");
check(await vis(page.getByRole("heading", { name: "Provider Status Pages" })), "the System tab shows the providers' status pages");
check(await vis(page.getByText(/Set VERCEL_TOKEN/)), "a check that isn't set up says which settings to add");
await shot("system");
await scan("system");

// Maintenance mode: only the home page and this panel keep working, and every tab shows a banner.
const maintenance = page.getByRole("region", { name: "Maintenance Mode" });
await maintenance.getByRole("button", { name: "Turn On Maintenance Mode…" }).click();
await maintenance.getByLabel("Type TURN ON to confirm").fill("TURN ON");
await maintenance.getByRole("button", { name: "Start Maintenance" }).click();
const banner = page.getByRole("region", { name: /Maintenance Mode Is On/ });
check(await banner.waitFor({ timeout: 8000 }).then(() => true, () => false), "turning on maintenance mode shows a banner");
await scan("maintenance");
const home = await page.request.get(`${BASE}/`);
const play = await page.request.get(`${BASE}/play/`);
const sync = await page.request.post(`${BASE}/api/sync/`, { data: {} });
check(home.status() === 200, "the home page still works during maintenance");
check(play.status() === 503 && (await play.text()).includes("is under maintenance"), "other pages show the maintenance message");
check(sync.status() === 503 && sync.headers()["x-maintenance"] === "on", "sync waits during maintenance");
await tab("Codes");
check(await vis(banner), "the banner shows on every admin tab");
await banner.getByRole("button", { name: "Turn Off Maintenance Mode" }).click();
check(await banner.waitFor({ state: "detached", timeout: 8000 }).then(() => true, () => false), "turning maintenance mode off hides the banner");
check((await page.request.get(`${BASE}/play/`)).status() === 200, "pages work again once maintenance mode is off");

for (const name of ["Reports", "Log"]) {
  await tab(name);
  await scan(name.toLowerCase());
}
check(await vis(page.getByText("user.grant-access")), "the change log records the change");
check(await vis(page.getByText("user.view-as")), "the change log records viewing as a family");
check(await vis(page.getByText("child.reset")), "the change log records resetting a child's progress");
check(await vis(page.getByText("account.delete")), "the change log records deleting an account");
check(await vis(page.getByText("account.restore")), "the change log records restoring an account");
check(await vis(page.getByText("maintenance.on")), "the change log records maintenance mode");

await browser.close();
if (errors.length) fail(`console errors:\n${errors.join("\n")}`);
console.log(process.exitCode ? "admin e2e FAILED" : "admin e2e passed");
