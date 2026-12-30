// Feature flags and A/B tests. The flags themselves are defined here, in code, so the admin panel can
// only switch things that exist; their on/off state, rollout and per-family overrides live in the
// database (`src/server/flags.ts`). Experiments are created in the admin panel; code reads a variant
// with `useVariant(key)` (kids' app) or `variantsFor` (server). Everything here is pure, so it can run on
// the server and be tested without a database.

export type FlagScope = "app" | "server";

export interface FlagDef {
  key: string;
  label: string;
  description: string;
  /** Where the switch takes effect: the kids' app on each device, or the server. */
  scope: FlagScope;
  /** The value before an admin has ever changed it. */
  defaultOn: boolean;
}

export const FLAGS: readonly FlagDef[] = [
  { key: "daily-challenge", label: "Daily Challenge", description: "The Daily Challenge tile on the kids' home screen.", scope: "app", defaultOn: true },
  { key: "speed-run", label: "Speed Run", description: "The Speed Run tile and screen.", scope: "app", defaultOn: true },
  { key: "math-facts", label: "Math Facts", description: "Math Facts: addition and subtraction facts to 20, times tables and division facts, tracked fact by fact, with a line on parent reports.", scope: "app", defaultOn: true },
  { key: "arcade", label: "Arcade", description: "The arcade games (still limited by each family's game-time settings).", scope: "app", defaultOn: true },
  { key: "seasonal-events", label: "Seasonal festivals", description: "Four festivals a year (Leaf, Snow, Sprout and Sun), each with its own sticker page, a home screen card and 50 coins for filling the page. Off: the card, the page and the coins go away; festival stickers already found still count toward trophies.", scope: "app", defaultOn: true },
  { key: "holiday-themes", label: "Holiday themes", description: "For a few weeks before Valentine's Day, St. Patrick's Day, Easter, Halloween, Thanksgiving, Christmas, Lunar New Year, Diwali and Eid al-Fitr, the kids' app, the parent area and the public home page get a festive look and every character wears a matching hat. Off: the normal look all year.", scope: "app", defaultOn: true },
  { key: "buddy-facts", label: "Buddy fun facts", description: "After a lesson, the subject's guide shares one short \"Did you know?\" fact. The facts suit every province and state. Off: no fact card.", scope: "app", defaultOn: true },
  { key: "mystery-rewards", label: "Mystery boxes", description: "About one lesson in three (at most 3 a day) ends with a box to open: coins or a surprise sticker, picked from the lesson's own id. Off: no new boxes; what was already found stays.", scope: "app", defaultOn: true },
  { key: "parent-highlight", label: "Parent week highlight", description: "A warm one-line summary and one small next step at the top of each child's card on the parent Overview, read from the last seven days of practice. Off: the card goes away and the Overview opens on the numbers as before.", scope: "app", defaultOn: true },
  { key: "weekly-recap", label: "Weekly \"you grew\" recap", description: "Once a week, a card for each child about last week: days practised, lessons that grew a level, new lessons, stickers, stories and trophies, read from their practice. Older kids see it on the home screen until they open or close it; little kids find it in My Treasures. Off: no card and no recap screen.", scope: "app", defaultOn: true },
  { key: "resume-lesson", label: "Finish your lesson", description: "A lesson left partway (the app closed, or another player took over) shows a \"Finish your lesson?\" card on the home screen for 48 hours, and picks up at the next question with the answers so far still counted. Off: no card; a lesson left partway starts again from the beginning.", scope: "app", defaultOn: true },
  { key: "sticker-book", label: "Sticker Book", description: "The Sticker Book tile and screen.", scope: "app", defaultOn: true },
  { key: "my-room", label: "My Room", description: "The My Room tile and screen.", scope: "app", defaultOn: true },
  { key: "shop", label: "Shop", description: "The pretend coin shop.", scope: "app", defaultOn: true },
  { key: "piper-auto-download", label: "Offline voice download", description: "Downloads the offline natural voice in the background when the app opens, for children with read-aloud on (not on mobile data). Off: parents can still download it in Settings.", scope: "app", defaultOn: true },
  { key: "video-help", label: "Video help", description: "After a second miss, members see \"Watch a short video\" next to \"Ask a grown-up\" for units that have one: a captioned player (pause, replay, speed), then \"Try one more\". The parent Overview shows videos watched and how the next question went. Off: the button and the Overview card go away.", scope: "app", defaultOn: false },
  { key: "recent-problems", label: "Recent problems for parents", description: "On each child's parent Overview card, the questions they missed on the first try in the last 14 days, with their wrong answer and the right one, and \"Show me how\" when step-by-step solutions are on. Also keeps the right answer and the first wrong answer with each missed answer from now on. Off: the card goes away and nothing extra is kept.", scope: "app", defaultOn: false },
  { key: "common-slips", label: "Common slips for teachers", description: "In a teacher's most-missed questions, the wrong answer students gave most often. Also keeps the right answer and the first wrong answer with each missed answer from now on. Off: only the counts show, and nothing extra is kept.", scope: "app", defaultOn: false },
  { key: "worked-solutions", label: "Step-by-step solutions", description: "After a revealed answer to a plain arithmetic question (adding, taking away, multiplying, dividing, decimals, fractions, a percent of a number), a \"Show me step by step\" button draws the working one step at a time on a little board. Scripted, not AI; shown only when its own answer matches the question's. Nothing is scored or saved. Off: the button goes away.", scope: "app", defaultOn: false },
  { key: "articles", label: "Articles", description: "Short original non-fiction articles about science and our world for Grades 2 to 9, read along with two quick questions. Nothing is scored or saved. Off: the tile and the screens go away.", scope: "app", defaultOn: true },
  { key: "explore-cards", label: "Explore cards", description: "Short original \"did you know\" cards about science and our world, eight for each age group, read along with one quick question. Nothing is scored or saved. Little kids find it in My Treasures, older kids get a home-screen tile. Off: the tile, the Treasures entry and the screens go away.", scope: "app", defaultOn: true },
  { key: "story-problems", label: "Story problems", description: "Five short word problems at a time with a fresh set every round (add, take away, equal groups, sharing, fractions, percents and more by age), for Grade 1 and up. Nothing is scored or saved. Little kids find it in My Treasures, older kids get a home-screen tile. Off: the tile, the Treasures entry and the screen go away.", scope: "app", defaultOn: true },
  { key: "rhymes", label: "Rhymes", description: "Twelve short original rhymes for Pre-K to Grade 4, read along line by line with the line lit up, then two \"which word rhymes?\" questions. Nothing is scored or saved. Little kids find it in My Treasures, Grades 2 to 4 get a home-screen tile. Off: the tile, the Treasures entry and the screens go away.", scope: "app", defaultOn: true },
  { key: "brain-breaks", label: "Brain breaks", description: "A short rest between lessons: five light puzzles (riddles, odd one out, patterns, little logic) with no score, no XP and nothing saved. Older kids get a home-screen tile; little kids find it in My Treasures. Off: the tile, the Treasures entry and the screen go away.", scope: "app", defaultOn: true },
  { key: "story-library", label: "Story Library", description: "Short read-along stories for every grade, read aloud with the sentence lit up and a few questions at the end, grouped around each child's reading level. Off: the Stories tile, its screen and its quests go away; stories already read still count.", scope: "app", defaultOn: true },
  { key: "spanish", label: "Spanish", description: "Spanish as a second language, Grades 3 to 9, in every province and state: parents can turn it on per child in Settings > Subjects, like Core French. Off: the switch is hidden and the Spanish stories stay out of the Story Library. The public /spanish/ pages are always on.", scope: "app", defaultOn: false },
  { key: "reading-level-match", label: "Reading level matching", description: "Language arts passages are chosen to suit each child's estimated reading level (worked out from their answers on passage questions) instead of only their grade. Off: passages follow the unit's usual difficulty.", scope: "app", defaultOn: true },
  { key: "secrets", label: "Easter eggs", description: "The hidden surprises: the Konami code, secret words and the moose on the kids' home screen and the public home page.", scope: "app", defaultOn: true },
  { key: "save-progress-card", label: "Save progress card", description: "Asks a grown-up to make a free account at the end of a lesson on a device with no account (after the first, second, third, fifth and seventh lessons, then daily in the trial's last week).", scope: "app", defaultOn: true },
  { key: "app-badge", label: "App icon badge", description: "A number on the installed app's icon for the active child's unfinished homework and a lesson left partway, worked out on the device. No notifications, nothing sent to the child. Calm mode shows none. Off: no number.", scope: "app", defaultOn: false },
  { key: "push-notifications", label: "Push notifications", description: "A parent can switch on notifications for their own device (a weekly summary ready, and a reminder after a few quiet days) or for a child who uses the device (homework waiting). A short sentence and a link, never a child's results. Needs the VAPID keys on the server. Off: the Account switch goes away, nothing is sent and the server refuses new devices.", scope: "server", defaultOn: false },
  { key: "quick-five", label: "Just 5 questions", description: "A small \"Just 5 questions\" button under Adventure on the home screen of children in Grade 2 and up, shown only until they have practised that day. It starts a five-question Adventure that counts for the day and the streak like any lesson. Nothing is pushed or counted against a child who skips it. Off: no button.", scope: "app", defaultOn: false },
  { key: "win-replay", label: "Warm-up from past wins", description: "A small \"Warm-up\" button on the home screen of children in Grade 2 and up who have at least three units they grew in (Proficient or better) and haven't touched for a week: five easy questions from those units, so a return starts with a win. Counts like any lesson, never says anything was forgotten. Off: no button.", scope: "app", defaultOn: false },
  { key: "parent-cheer", label: "Parent cheer notifications", description: "A parent's notification-enabled device gets one kind line when a child reaches a 3, 7, 14, 30, 50 or 100 day practice streak (\"Maya is on a 3-day streak\"), so they can say well done. Needs push-notifications. Never results or scores, never about a missed day, at most one a day, and it doesn't use up the weekly summary. Off: nothing is sent.", scope: "server", defaultOn: false },
  { key: "app-feedback", label: "How's Gradelings? feedback", description: "The quiet rating card on the parent Overview after a good week, and the Feedback link in the parent and teacher areas. Off: both go away and the server refuses new feedback.", scope: "app", defaultOn: true },
  { key: "share-good-week", label: "Share after a good week", description: "A quiet card on the parent Overview after a child practised on 3 of the last 7 days, with a button to share a link to the site (the parent's invite code when known, nothing about the child). Not in the store apps.", scope: "app", defaultOn: true },
  { key: "weekly-email-invite", label: "Invite line in the weekly email", description: "On the first Sunday of the month, the weekly email for a week with practice adds one line with the parent's invite link (a family that joins earns them a free month). Off: no line.", scope: "server", defaultOn: true },
  { key: "school-year", label: "School-year prompts", description: "Cards on the parent Overview that follow the school year (move children up a grade from August 1 to September 30, a summer sneak peek at next grade's lessons, and the report-card conversation sheet when report cards usually come home), the same lines in the weekly email, and the sneak peek on the kids' Lessons screen in summer.", scope: "app", defaultOn: true },
  { key: "subject-levels", label: "A level for each subject", description: "Parents can let a child practise one subject above or below their own grade, from the placement test (Reports > Placement test). Practice, Adventure, Review, Speed Run, the Daily Challenge and the home screen cards then use that grade's lessons for the subject. Off: every subject follows the child's grade again; the choice is kept for when it comes back on.", scope: "app", defaultOn: true },
  { key: "practice-sheets", label: "Practice sheets", description: "Reports > Practice sheet: a printable sheet for each child made from the units they find trickiest, with an answer key, for families on the plan (and in the trial). Off: the tab goes away.", scope: "app", defaultOn: true },
  { key: "year-in-review", label: "Year in review", description: "In June and July, a card on the parent Overview pointing to each child's printable year in review (Reports > Year in review, open all year to members and during the trial), and one email in the second half of June to parents with progress emails on. Off: no card and no email.", scope: "app", defaultOn: true },
  { key: "personal-paywall", label: "What you'd lose, by name", description: "The parent area's subscribe banner and Subscription page, and the trial emails, name each child's own started units that the free plan keeps closed (\"Maya has started 9 units. 6 of them lock when the trial ends: Fractions, Place value and 4 more.\"). Off: the usual wording for every family.", scope: "app", defaultOn: true },
  { key: "members-reports", label: "Full reports for members", description: "On the free plan (after the trial), parent Reports keep the summary (totals, strengths, things worth practising, math facts, reading level, trophies) and show what members see instead of the charts, the every-unit table, \"Is it working?\", 30 and 90 days, printing and sharing, the report-card conversation sheet and Year in review. Off: every report is open on the free plan, as before.", scope: "app", defaultOn: true },
  { key: "homeschool-pack", label: "Homeschool pack", description: "Two more views under Reports for families: an hours log (learning time per day and subject, printable and as a spreadsheet) and a printable portfolio (units, levels, sample questions and stories read between two dates). Members only; the free plan sees what they are and how to get them. Off: the two views go away.", scope: "app", defaultOn: true },
  { key: "parent-homework", label: "Homework for parents", description: "Parents of a child in a class see the teacher's current homework on the Overview (what was assigned, when it is due and whether it is done) and the same in the weekly email. Off: the card and the email lines go away; the child's own list is unchanged.", scope: "app", defaultOn: true },
  { key: "goal-plans", label: "Goal plans", description: "Members can set a goal for a child on the parent Overview (ready for next grade in a subject by a day, or catch up on a few units) and get a week-by-week plan of units, with progress on the Overview and in the weekly email; Adventure picks the units up next more often. Families without the plan see what it does and a Subscribe link (never in the store apps). Off: the card, the email lines and the Adventure boost go away; saved goals are kept.", scope: "app", defaultOn: true },
  { key: "weekly-email-extras", label: "Fuller weekly email", description: "The weekly email also says how many math facts each child knows (and how many are new this week), how many stories they read, and gives one short idea to try at home. Off: the weekly email goes back to minutes, questions, a strength and next steps.", scope: "server", defaultOn: true },
  { key: "teacher-monday-email", label: "Monday class email", description: "A Monday email to teachers who turned it on: homework done and not started, units to reteach and students to check in with, per class, first names only. Off: the switch disappears from the teacher area and no email is sent.", scope: "server", defaultOn: true },
  { key: "signups", label: "New sign-ups", description: "Creating new parent and teacher accounts. Turn off to pause sign-ups.", scope: "server", defaultOn: true },
  { key: "google-sign-in", label: "Google sign-in", description: "The Continue with Google button for parents and teachers (never admins). Off: the button disappears and Google sign-in stops. Email and password keep working, and an account that only signs in with Google can ask for a password link.", scope: "server", defaultOn: true },
  { key: "magic-link", label: "Sign-in links", description: "Emailing parents and teachers a one-time link that signs them in without a password. Off: the option disappears and links already sent stop working. Never for admin or support accounts, or accounts with two-step sign-in.", scope: "server", defaultOn: true },
  { key: "redeem-codes", label: "Redeeming codes", description: "Parents entering access or discount codes under Subscription.", scope: "server", defaultOn: true },
  { key: "gift-plans", label: "Gift a plan", description: "Buying one year of the family plan as a gift code at /account/gift/. Off until Stripe checkout has been tried with a test gift: the page then says gifts aren't open yet.", scope: "server", defaultOn: false },
  { key: "new-classes", label: "New classes", description: "Teachers creating new classes. Existing classes keep working.", scope: "server", defaultOn: true },
  { key: "live-questions", label: "Live class questions", description: "Teachers asking their class a question in real time from the teacher area, and students' devices showing it on the home screen. Off: no new live questions start and devices stop showing them; homework and practice are unchanged.", scope: "server", defaultOn: true },
  { key: "roster-import", label: "Roster import", description: "Teachers bringing in classes and students from Google Classroom, Clever or ClassLink (each also needs its keys set on the server). Off until the providers' keys are in and an import has been tried.", scope: "server", defaultOn: false },
  { key: "school-plan", label: "School plan", description: "Roster import needs the school plan: a teacher account the owner has switched it on for under Users. Off: every teacher with roster import on may use it. Turn on only once the school price is decided.", scope: "server", defaultOn: false },
  { key: "class-timer", label: "Class timer", description: "A countdown a teacher starts for the whole class, shown on the teacher's screen and on students' devices. Off: no new timers start and devices stop showing them; practice is unchanged.", scope: "server", defaultOn: true },
  { key: "voice-practice", label: "Voice practice", description: "Children can answer some Pre-K to Grade 1 questions (naming a picture, counting) out loud. Speech is recognised on the device by a downloaded model; audio is never sent or saved. On by default for Pre-K to Grade 1 children (a parent can turn it off per child in Settings > Advanced options), and the model downloads by itself (see voice-auto-download). Off: those questions are plain tap-to-answer questions and the switch is hidden.", scope: "app", defaultOn: true },
  { key: "voice-auto-download", label: "Voice model download", description: "Downloads the listening model (about 60 MB) in the background for Pre-K to Grade 1 children who have voice practice on, never on mobile data or Data Saver. Off: parents download it in Settings.", scope: "app", defaultOn: true },
  { key: "class-goal", label: "Class goal", description: "A weekly question goal a teacher sets for the whole class, shown to students as a shared progress bar with counts only. Off: no new goals are set and devices stop showing them; practice is unchanged.", scope: "server", defaultOn: true },
  { key: "live-away", label: "Live questions: away on desks", description: "A teacher's live-question desks show a quiet \"away\" for a student whose device has gone quiet or said it was leaving (tab hidden or closed). Times only, kept for a day, never shown to students or parents. Off: no presence is recorded and desks show no away.", scope: "server", defaultOn: true },
  { key: "training-videos", label: "Training videos", description: "Short how-to videos for teachers and parents: each opens once the first time a person uses its feature, and a Training videos library lets them watch any of them again. Off: nothing opens by itself and the library link goes away.", scope: "app", defaultOn: true },
  { key: "practice-routine", label: "Practice routine cues", description: "An optional daily practice cue (after school, after snack, before dinner and more) a parent can pick under Ways to help, paired with a warm greeting on the home screen, a positive summary badge when kept, and gentle push reminder wording. Off: the picker and cues go away.", scope: "app", defaultOn: true },
  { key: "buddy-moments", label: "Buddy celebration moments", description: "Positive-only buddy moments on the lesson summary: high-five tricks unlocked as the buddy grows, and celebratory buddy postcards whenever a practised unit grows a level. Off: the summary shows the usual buddy.", scope: "app", defaultOn: true },
  { key: "next-time-teaser", label: "Clean stopping points and next-time teasers", description: "On the lesson summary, a peaceful stopping-point line once today's learning goal is reached and one calm teaser for next time (a unit within 3 right answers of levelling up, an unread story or a fresh unit). Off: only the usual Coming up lines show.", scope: "app", defaultOn: true },
  { key: "warm-start", label: "Warm-start confidence questions", description: "Opens Adventure, Review and Practice sessions with up to two confidence-building questions (familiar skills or one difficulty step gentler) before moving to full adaptive difficulty. Off: every question uses the usual difficulty and weights from the start.", scope: "app", defaultOn: true },
  { key: "goal-gradient-stakes", label: "Goal-gradient paywall stakes", description: "On the parent subscribe banner and Subscription page, highlight the locked unit each child is closest to levelling up in (\"Maya is 2 right answers from Proficient in Fractions...\") instead of only listing started unit counts. Needs personal-paywall on. Off: the usual started-unit line.", scope: "app", defaultOn: false },
  { key: "locked-interest", label: "Remember what a child tried to open", description: "When a child on the free plan taps a locked unit or mode (\"Ask a grown-up\"), remember it on this device for 7 days and show one factual line on the parent subscribe banner and Subscription page (\"Maya tried to open Fractions today.\"). Never synced and never shown in store apps. Off: nothing is remembered or shown.", scope: "app", defaultOn: false },
  { key: "week-one-rhythm", label: "Week-1 weekly rhythm picker", description: "For a child added in the last 7 days with no weekly goal yet, show a calm one-tap \"Pick a gentle weekly rhythm\" card on the parent Overview (2 to 5 days a week, or Not now). Saves the existing weekly goal setting. Off: the weekly goal stays inside Ways to help.", scope: "app", defaultOn: false },
  { key: "peak-moment-banner", label: "Peak-moment subscribe banner", description: "When a child on a trial or free plan reached Proficient in a unit or practised on 3+ days in the last week, lead the parent subscribe banner with that real win instead of a generic heading. Never shown in store apps. Off: the usual heading.", scope: "app", defaultOn: false },
  { key: "trial-ended-email", label: "Trial-ended follow-up email", description: "Sends one calm email after a free trial ends (within 7 days of expiry, to confirmed family owners whose children practised during the trial) letting them know progress is safe, the first units stay free, and started units reopen anytime. Off: no post-trial email is sent.", scope: "server", defaultOn: false },
  { key: "cancel-comeback-email", label: "Cancel comeback email", description: "Sends one warm email within 7 days after a cancelled family plan ends (confirmed owner, had Stripe billing, no code access) with a soft apology, the COMEBACK redeem code when redeem-codes is on, and a reminder that progress is safe. Off: no post-cancel comeback email is sent.", scope: "server", defaultOn: false },
  { key: "mcp-public", label: "Public MCP", description: "Lets anyone call read-only curriculum, report-card and help-at-home tools at /api/mcp/ with no sign-in and no child data.", scope: "server", defaultOn: true },
  { key: "mcp-family", label: "Parent and teacher MCP", description: "Lets a signed-in parent or teacher make a read-only token so an assistant they choose can read what they already see. Off until turned on. Never for class students.", scope: "server", defaultOn: false },
  { key: "mcp-admin", label: "Admin MCP", description: "Lets staff who have passed two-step sign-in make an admin token: read-only, or (admins only) one that can also clear question reports and hide to-do items. Never children's answers. Off until turned on.", scope: "server", defaultOn: false },
];

export type FlagKey = (typeof FLAGS)[number]["key"];

export const flagDef = (key: string): FlagDef | undefined => FLAGS.find((f) => f.key === key);

/** The stored state of one flag. Missing means it was never changed, so its default applies. */
export interface FlagState {
  enabled: boolean;
  /** Percentage of families (0 to 100) that get the flag while it is on. */
  rollout: number;
}

/** A stable number from 0 to 9999 for a string, so a family always lands in the same bucket. FNV-1a. */
export function bucket(seed: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0) % 10_000;
}

/**
 * Whether a flag is on for one family or device. An override for the family wins; otherwise a flag that
 * is off is off for everyone, and a partial rollout picks families by a stable bucket. A device with no
 * id (nothing to bucket by) only gets a flag that is rolled out to everyone.
 */
export function flagOn(def: FlagDef, state: FlagState | undefined, override: boolean | undefined, id: string | null): boolean {
  if (override !== undefined) return override;
  if (!state) return def.defaultOn;
  if (!state.enabled) return false;
  if (state.rollout >= 100) return true;
  if (state.rollout <= 0 || !id) return false;
  return bucket(`flag:${def.key}:${id}`) < state.rollout * 100;
}

// ---------- A/B tests ----------

export type ExperimentStatus = "draft" | "running" | "stopped";

export interface Variant {
  name: string;
  /** Relative share of families, a whole number from 1 to 100. */
  weight: number;
}

export interface Experiment {
  key: string;
  description: string;
  status: ExperimentStatus;
  variants: Variant[];
  /** Once stopped, everyone gets this variant (or the first one if none was picked). */
  winner: string | null;
  startedAt: number | null;
  stoppedAt: number | null;
}

/** The variant one family or device sees. The first variant is the control, shown to anyone not in a running test. */
export function pickVariant(exp: Pick<Experiment, "key" | "status" | "variants" | "winner">, id: string | null): string {
  const control = exp.variants[0]?.name ?? "control";
  if (exp.status === "stopped") return exp.winner && exp.variants.some((v) => v.name === exp.winner) ? exp.winner : control;
  if (exp.status !== "running" || !id) return control;
  const total = exp.variants.reduce((n, v) => n + v.weight, 0);
  if (total <= 0) return control;
  let at = bucket(`exp:${exp.key}:${id}`) % total;
  for (const v of exp.variants) {
    if (at < v.weight) return v.name;
    at -= v.weight;
  }
  return control;
}

export const EXPERIMENT_KEY = /^[a-z0-9][a-z0-9-]{1,39}$/;
const VARIANT_NAME = /^[a-z0-9][a-z0-9-]{0,23}$/;

/** Checks an experiment's key and variants. Returns an error message, or null when it is fine. */
export function validateExperiment(e: { key?: unknown; description?: unknown; variants?: unknown }): string | null {
  if (typeof e.key !== "string" || !EXPERIMENT_KEY.test(e.key)) return "Use 2 to 40 lower-case letters, digits or dashes for the key.";
  if (e.description != null && (typeof e.description !== "string" || e.description.length > 300)) return "Keep the description to 300 characters.";
  if (!Array.isArray(e.variants) || e.variants.length < 2 || e.variants.length > 5) return "An experiment needs 2 to 5 variants.";
  const names = new Set<string>();
  for (const v of e.variants as Partial<Variant>[]) {
    if (typeof v?.name !== "string" || !VARIANT_NAME.test(v.name)) return "Name each variant with lower-case letters, digits or dashes (up to 24).";
    if (!(Number.isInteger(v.weight) && v.weight! >= 1 && v.weight! <= 100)) return "Each variant's weight must be a whole number from 1 to 100.";
    if (names.has(v.name)) return "Each variant needs its own name.";
    names.add(v.name);
  }
  return null;
}

/** "control 50, new-copy 50" or one per line into variants. */
export function parseVariants(text: string): Variant[] {
  return text
    .split(/[\n,]+/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const [name, weight] = part.split(/\s+/);
      return { name: (name ?? "").toLowerCase(), weight: weight === undefined ? 50 : Number(weight) };
    });
}

/**
 * Two-sided p-value for the difference between two conversion rates (a two-proportion z-test).
 * Null when either group is empty or nobody (or everybody) converted, where the test says nothing.
 */
export function pValue(n1: number, x1: number, n2: number, x2: number): number | null {
  if (n1 <= 0 || n2 <= 0) return null;
  const pooled = (x1 + x2) / (n1 + n2);
  if (pooled <= 0 || pooled >= 1) return null;
  const se = Math.sqrt(pooled * (1 - pooled) * (1 / n1 + 1 / n2));
  const z = Math.abs(x1 / n1 - x2 / n2) / se;
  return Math.min(1, 2 * (1 - normalCdf(z)));
}

/** Standard normal CDF (Abramowitz and Stegun 7.1.26, accurate to about 1e-7). */
export function normalCdf(z: number): number {
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const erf = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return z >= 0 ? (1 + erf) / 2 : (1 - erf) / 2;
}
