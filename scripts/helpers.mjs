// Shared Playwright helpers for the e2e scripts: answer whatever question is on
// screen, create a child, enter the parent PIN.

/** True if the locator matches a visible element (never throws). */
export async function vis(loc) {
  try {
    return (await loc.count()) > 0 && (await loc.first().isVisible());
  } catch {
    return false;
  }
}

/** Answer one thing on screen; a click that lands mid-animation just tries again. */
export async function step(page) {
  try {
    return await stepOnce(page);
  } catch {
    await page.waitForTimeout(200);
    return "wait";
  }
}

/** Answer one thing on screen (randomly, so we see right, retry and revealed paths). */
export async function stepOnce(page) {
  const next = page.getByRole("button", { name: /^(Next →|Finish 🎉)$/ });
  if (await vis(next)) return next.click({ force: true }).then(() => "next");
  const ok = page.locator("[role=status]").getByRole("button", { name: "OK", exact: true });
  if (await vis(ok)) return ok.click({ force: true }).then(() => "ok");
  if (await vis(page.getByRole("button", { name: /Keep going/ }))) return "checkpoint";
  if (await vis(page.getByRole("button", { name: /Play again/ }))) return "summary";

  const choices = page.locator('[data-testid="choice"]:not([disabled])');
  if (await vis(choices)) {
    const n = await choices.count();
    await choices.nth(Math.floor(Math.random() * n)).click({ force: true });
    return "choice";
  }
  if (await vis(page.getByTestId("pool-item"))) {
    for (let i = 0; i < 12 && (await vis(page.getByTestId("pool-item"))); i++) await page.getByTestId("pool-item").first().click({ force: true });
    await page.getByRole("button", { name: /Check/ }).click({ force: true });
    await page.waitForTimeout(600);
    return "order";
  }
  // The newer question kinds: answer them at random, as above.
  if (await vis(page.getByTestId("mistake-step"))) {
    const steps = page.getByTestId("mistake-step");
    await steps.nth(Math.floor(Math.random() * (await steps.count()))).click({ force: true });
    return "mistake";
  }
  if (await vis(page.getByTestId("match-left"))) {
    const open = (side) => page.locator(`[data-testid="match-${side}"]:not([data-state="right"])`);
    for (let i = 0; i < 20 && (await open("left").count()) > 0; i++) {
      const rCount = await open("right").count();
      if (!rCount) break;
      await open("left").first().click({ force: true });
      await open("right").nth(i % rCount).click({ force: true });
      await page.waitForTimeout(150);
      const ok = page.locator("[role=status]").getByRole("button", { name: "OK", exact: true });
      if (await vis(ok)) await ok.click({ force: true });
    }
    return "match";
  }
  if (await vis(page.getByTestId("multi-choice"))) {
    await page.getByTestId("multi-choice").first().click({ force: true });
    await page.getByRole("button", { name: /Check/ }).click({ force: true });
    return "multi";
  }
  if (await vis(page.getByTestId("highlight-word"))) {
    const check = page.getByRole("button", { name: /Check/ });
    const unpressed = page.locator('[data-testid="highlight-word"][aria-pressed="false"]');
    for (let i = 0; i < 6 && (await check.isDisabled()) && (await unpressed.count()) > 0; i++) {
      await unpressed.first().click({ force: true });
      await page.waitForTimeout(60);
    }
    if (await check.isDisabled()) await page.getByTestId("highlight-word").last().click({ force: true });
    await check.click({ force: true });
    return "highlight";
  }
  if (await vis(page.getByTestId("bank-word"))) {
    const blanks = await page.getByTestId("fill-blank").count();
    for (let i = 0; i < blanks; i++) {
      await page.getByTestId("bank-word").first().click({ force: true });
      await page.waitForTimeout(80);
    }
    await page.getByRole("button", { name: /Check/ }).click({ force: true });
    return "fill";
  }
  if (await vis(page.getByTestId("tile"))) {
    for (let i = 0; i < 12 && (await vis(page.getByTestId("tile"))); i++) await page.getByTestId("tile").first().click({ force: true });
    await page.getByRole("button", { name: /Check/ }).click({ force: true });
    return "tiles";
  }
  if (await vis(page.getByTestId("bin"))) {
    const before = await page.getByTestId("sort-item").count();
    const bins = page.getByTestId("bin");
    for (let b = 0; b < (await bins.count()); b++) {
      await bins.nth(b).click({ force: true });
      await page.waitForTimeout(120);
      if ((await page.getByTestId("sort-item").count()) < before) break;
      // Wrong basket: dismiss the "try another" bar, then try the next basket.
      const ok = page.locator("[role=status]").getByRole("button", { name: "OK", exact: true });
      if (await vis(ok)) {
        await ok.click({ force: true });
        await page.waitForTimeout(80);
      }
    }
    return "sort";
  }
  if (await vis(page.getByRole("button", { name: "+ Ten" }))) {
    await page.getByRole("button", { name: "+ Ten" }).click({ force: true });
    await page.getByRole("button", { name: "+ One" }).click({ force: true });
    await page.getByRole("button", { name: /Check/ }).click({ force: true });
    return "build";
  }
  if (await vis(page.getByTestId("shade-part"))) {
    const parts = page.getByTestId("shade-part");
    await parts.nth(Math.floor(Math.random() * (await parts.count()))).click({ force: true });
    await page.getByRole("button", { name: /Check/ }).click({ force: true });
    return "shade";
  }
  if (await vis(page.getByTestId("place-marker"))) {
    const marker = page.getByTestId("place-marker");
    await marker.focus();
    for (let i = 0; i < 1 + Math.floor(Math.random() * 4); i++) await marker.press("ArrowRight");
    await page.getByRole("button", { name: /Check/ }).click({ force: true });
    return "place";
  }
  const coin = page.getByRole("button", { name: /^(?!Take out).*(nickel|dime|quarter|loonie|toonie|bill)/i });
  if (await vis(coin)) {
    await coin.first().click({ force: true });
    await page.getByRole("button", { name: /Check/ }).click({ force: true });
    return "coins";
  }
  if (await vis(page.getByRole("button", { name: "Delete", exact: true }))) {
    for (const k of ["1", "2"]) await page.getByRole("button", { name: k, exact: true }).click({ force: true });
    await page.getByRole("button", { name: /Check/ }).click({ force: true });
    return "input";
  }
  return "wait";
}

/** The PIN every e2e script uses. Pass `create` the first time on a device. */
export async function enterPin(page, create) {
  await page.waitForTimeout(400);
  const type = async () => {
    for (const d of "2468") await page.getByRole("button", { name: d, exact: true }).click();
    await page.getByRole("button", { name: "OK", exact: true }).click();
  };
  await type();
  if (create) await type();
  await page.waitForTimeout(500);
}

/**
 * Sign-up signs nobody in and keeps the typed password aside until the email is confirmed (from the emailed link).
 * Scripts have no inbox, so they confirm in the database the way that link would from the browser that signed up.
 */
export async function confirmEmailInDb(db, email) {
  await db.execute({
    sql: "UPDATE parents SET email_verified_at = ?, password_hash = COALESCE(pending_password_hash, password_hash), pending_password_hash = NULL, signup_cookie_hash = NULL WHERE email = ?",
    args: [Date.now(), email],
  });
}

/** Opens the confirmation link for an address in this page's browser, using a token made in the database (the real one is only in the email). */
export async function openConfirmLink(page, base, email) {
  const { createClient } = await import("@libsql/client");
  const { createHash, randomBytes } = await import("node:crypto");
  const db = createClient({ url: process.env.DATABASE_URL ?? "file:./data/gradelings.db", authToken: process.env.DATABASE_AUTH_TOKEN });
  const token = randomBytes(24).toString("base64url");
  const row = (await db.execute({ sql: "SELECT id FROM parents WHERE email = ?", args: [email] })).rows[0];
  await db.execute({ sql: "DELETE FROM auth_tokens WHERE parent_id = ? AND kind = 'verify'", args: [row.id] });
  await db.execute({
    sql: "INSERT INTO auth_tokens (token_hash, parent_id, kind, expires_at) VALUES (?, ?, 'verify', ?)",
    args: [createHash("sha256").update(token).digest("hex"), row.id, Date.now() + 3_600_000],
  });
  await page.goto(`${base}/account/verify/?token=${token}`);
  await page.getByRole("heading", { name: "Email confirmed" }).waitFor();
}

/** Fills in the new-player screen and starts. */
export async function newChild(page, name, grade) {
  await page.getByLabel("Name").fill(name);
  await page.getByRole("button", { name: grade, exact: true }).click();
  await page.getByRole("button", { name: "Start!" }).click({ force: true });
  await page.waitForTimeout(600);
}

/** Real voice names as Microsoft Edge on Windows reports them. */
export const EDGE_VOICES = [
  { name: "Microsoft David - English (United States)", lang: "en-US", localService: true, default: true },
  { name: "Microsoft Linda - English (Canada)", lang: "en-CA", localService: true, default: false },
  { name: "Microsoft Aria Online (Natural) - English (United States)", lang: "en-US", localService: false, default: false },
  { name: "Microsoft Clara Online (Natural) - English (Canada)", lang: "en-CA", localService: false, default: false },
  { name: "Microsoft Denise Online (Natural) - French (France)", lang: "fr-FR", localService: false, default: false },
];

/**
 * Headless browsers have no voices, so this swaps in a fake speech engine with real
 * voice names that records what it says and with which voice (read with `spoken`).
 */
export async function installFakeVoices(context, voices = EDGE_VOICES) {
  await context.addInitScript((list) => {
    const all = list.map((v) => ({ ...v, voiceURI: v.name }));
    window.__spoken = [];
    const synth = {
      getVoices: () => all,
      speak: (u) => window.__spoken.push({ text: u.text, voice: u.voice ? u.voice.name : null }),
      cancel: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      speaking: false,
      pending: false,
      paused: false,
    };
    Object.defineProperty(window, "speechSynthesis", { value: synth, configurable: true });
    window.SpeechSynthesisUtterance = class {
      constructor(text) {
        this.text = text;
        this.voice = null;
      }
    };
  }, voices);
}

/** Everything the fake speech engine has said so far: [{ text, voice }]. */
export function spoken(page) {
  return page.evaluate(() => window.__spoken ?? []);
}

/**
 * A confirmed teacher with a class: three students, two assigned units (one with a due date and a question
 * count). Made through the API; the email is marked confirmed straight in the local database file
 * (DATABASE_URL, or ./data/gradelings.db), because no email is sent in tests. Returns the session cookie and the class.
 */
export async function teacherFixture(base, { framework = "ca-bc", grade = "3" } = {}) {
  const { createClient } = await import("@libsql/client");
  const email = `teacher-${Date.now()}-${Math.floor(Math.random() * 1e6)}@example.com`;
  let cookie = "";
  const api = async (path, method = "GET", body) => {
    const res = await fetch(`${base}${path}`, {
      method,
      headers: { "content-type": "application/json", ...(cookie ? { cookie } : {}) },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const set = res.headers.get("set-cookie");
    if (set) cookie = set.split(";")[0];
    return { status: res.status, data: await res.json().catch(() => ({})) };
  };
  const must = (res, what) => {
    if (res.status !== 200) throw new Error(`teacher fixture: ${what} answered ${res.status} ${JSON.stringify(res.data)}`);
    return res.data;
  };
  must(await api("/api/auth/signup/", "POST", { email, password: "correct horse" }), "sign up");
  const db = createClient({ url: process.env.DATABASE_URL ?? "file:./data/gradelings.db", authToken: process.env.DATABASE_AUTH_TOKEN });
  await confirmEmailInDb(db, email);
  // Sign-up signs nobody in, and the password only counts once the email is confirmed, so sign in now.
  must(await api("/api/auth/login/", "POST", { email, password: "correct horse" }), "sign in");
  const cls = must(await api("/api/classes/", "POST", { name: "Room 3", grade, framework }), "create a class").class;
  must(await api("/api/classes/assignments/", "POST", { classId: cls.id, unitKey: `${grade}/math/multiplication`, dueAt: Date.now() + 3 * 86_400_000, goal: 5 }), "assign a unit");
  must(await api("/api/classes/assignments/", "POST", { classId: cls.id, unitKey: `${grade}/math/fractions` }), "assign a second unit");
  must(await api("/api/classes/students/", "POST", { classId: cls.id, names: ["Maya", "Sam", "Alex P."] }), "add students");
  const [name, ...value] = cookie.split("=");
  return { cookie: { name, value: value.join("=") }, classId: cls.id, joinCode: cls.joinCode };
}

/** The training videos open by themselves the first time; scripts that are about something else mark them all as seen. */
export async function markTeacherVideosSeen(context) {
  await context.addInitScript(() => {
    try {
      localStorage.setItem("gradelings.trainvideo.seen", JSON.stringify(["teacher-class-setup", "teacher-add-students", "teacher-homework", "teacher-progress", "teacher-live"]));
    } catch {}
  });
}

/** Signs a browser context in as the fixture's teacher. */
export async function signInTeacher(context, base, fixture) {
  await markTeacherVideosSeen(context);
  // A production build names the cookie with the __Host- prefix, which browsers accept only when it is Secure.
  const secure = fixture.cookie.name.startsWith("__Host-");
  // The __Host- prefix also forbids a Domain, which Playwright's url form adds, so name the host and path instead.
  await context.addCookies([{ name: fixture.cookie.name, value: fixture.cookie.value, domain: new URL(base).hostname, path: "/", httpOnly: true, secure }]);
}

/** The teacher area's tabs, in order, with the hash that opens each for a class. */
export const TEACHER_TABS = ["", "/homework", "/live", "/students", "/settings"];

/**
 * Gives the device's first child some practice last week (seven days ago is always in it), then reloads,
 * so the weekly "you grew" recap has something to show. Units are Grade 3 BC by default.
 */
export async function seedLastWeek(page, units = ["3/math/numbers-to-1000", "3/math/facts-to-20", "3/science/grouping-living-things"]) {
  await page.evaluate(async (units) => {
    const db = await new Promise((res, rej) => {
      const r = indexedDB.open("gradelings", 1);
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    const profiles = await new Promise((res) => {
      const g = db.transaction("kv").objectStore("kv").get("profiles");
      g.onsuccess = () => res(g.result);
    });
    const pid = profiles[0].id;
    const t0 = Date.now() - 7 * 86_400_000;
    const tx = db.transaction("events", "readwrite");
    const store = tx.objectStore("events");
    units.forEach((unit, u) => {
      for (let i = 0; i < 10; i++) {
        const event = { id: `lastweek-${u}-${i}`, profileId: pid, t: t0 + u * 600_000 + i * 20_000, type: "answer", unit, correct: true, attempts: 1, revealed: false, ms: 15000, mode: "practice", difficulty: 2 };
        store.put({ event, id: event.id, profileId: pid, synced: 1 });
      }
      const s = { id: `lastweek-s${u}`, profileId: pid, t: t0 + u * 600_000 + 300_000, type: "session", mode: "practice", scope: unit, total: 10, correct: 10, ms: 200000 };
      store.put({ event: s, id: s.id, profileId: pid, synced: 1 });
    });
    await new Promise((res) => (tx.oncomplete = res));
  }, units);
  await page.reload();
  // Wait for the app to be back on screen: in WebKit, a hash change made while it is still starting up is lost.
  await page.locator("main").first().waitFor();
  await page.waitForLoadState("networkidle");
}
