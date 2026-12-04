import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

// Homework goals and live class questions against the real route handlers and a throwaway SQLite file.

const dir = mkdtempSync(join(tmpdir(), "gradelings-live-"));
process.env.DATABASE_URL = `file:${join(dir, "test.db")}`;
delete process.env.RESEND_API_KEY;

type Mod = Record<string, (req: Request) => Promise<Response>>;
let signup: Mod, sync: Mod, classes: Mod, assignments: Mod, join_: Mod, teacherLive: Mod, childLive: Mod, studentRoutes: Mod, studentLogin: Mod;
let dbm: typeof import("@/server/db");
let live: typeof import("@/server/live");

beforeAll(async () => {
  [signup, sync, classes, assignments, join_, teacherLive, childLive, studentRoutes, studentLogin] = (await Promise.all([
    import("@/server/testing/signupWithSession"),
    import("@/app/api/sync/route"),
    import("@/app/api/classes/route"),
    import("@/app/api/classes/assignments/route"),
    import("@/app/api/classes/join/route"),
    import("@/app/api/classes/live/route"),
    import("@/app/api/live/route"),
    import("@/app/api/classes/students/route"),
    import("@/app/api/students/login/route"),
  ])) as unknown as Mod[];
  dbm = await import("@/server/db");
  live = await import("@/server/live");
});
afterAll(() => rmSync(dir, { recursive: true, force: true }));

let ip = 0;
const req = (path: string, method: string, body?: unknown, cookie?: string) =>
  new Request(`http://localhost${path}`, {
    method,
    headers: { "content-type": "application/json", "x-forwarded-for": `10.4.0.${++ip}`, ...(cookie ? { cookie } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

async function account(email: string) {
  const res = await signup.POST(req("/api/auth/signup/", "POST", { email, password: "correct horse" }));
  await dbm.run("UPDATE parents SET email_verified_at = ? WHERE email = ?", [Date.now(), email]);
  return (res.headers.get("set-cookie") ?? "").split(";")[0];
}

const UNIT = "2/math/tens-and-ones";

const answers = (profileId: string, n: number, t: number, unit = UNIT) =>
  Array.from({ length: n }, (_, i) => ({ id: `${profileId}-${t}-${i}`, profileId, type: "answer", t: t + i, unit, correct: i % 2 === 0, attempts: 1, revealed: false, ms: 5000, mode: "practice", difficulty: 1 }));

async function classWithChild(tag: string) {
  const teacher = await account(`${tag}-teacher@example.com`);
  const { class: cls } = await (await classes.POST(req("/api/classes/", "POST", { name: "Room 7", grade: "2" }, teacher))).json();
  const parent = await account(`${tag}-parent@example.com`);
  const now = Date.now();
  await sync.POST(req("/api/sync/", "POST", { profiles: [{ id: `${tag}-kid`, name: "Maya", grade: "2", avatar: "ollie", colour: "#fff", updatedAt: now }] }, parent));
  expect((await join_.POST(req("/api/classes/join/", "POST", { code: cls.joinCode, profileId: `${tag}-kid` }, parent))).status).toBe(200);
  return { teacher, parent, cls: cls as { id: string; joinCode: string }, kid: `${tag}-kid` };
}

describe("homework", () => {
  it("counts questions answered since a unit was assigned, for the teacher and on the child's device", async () => {
    const { teacher, parent, cls, kid } = await classWithChild("hw");
    // Practice from before the homework was set doesn't count toward it.
    await sync.POST(req("/api/sync/", "POST", { events: answers(kid, 4, Date.now() - 86_400_000) }, parent));
    expect((await assignments.POST(req("/api/classes/assignments/", "POST", { classId: cls.id, unitKey: UNIT, goal: 6 }, teacher))).status).toBe(200);
    expect((await assignments.PATCH(req("/api/classes/assignments/", "PATCH", { classId: cls.id, unitKey: UNIT, goal: 99 }, teacher))).status).toBe(400);
    await sync.POST(req("/api/sync/", "POST", { events: answers(kid, 3, Date.now() + 10) }, parent));

    const view = await (await classes.GET(req(`/api/classes/?id=${cls.id}`, "GET", undefined, teacher))).json();
    expect(view.goal).toEqual({ [UNIT]: 6 });
    expect(view.students[0].units[0]).toMatchObject({ key: UNIT, attempts: 7, done: 3 });

    const down = await (await sync.POST(req("/api/sync/", "POST", {}, parent))).json();
    expect(down.classwork[0].goal).toEqual({ [UNIT]: 6 });
    expect(down.classwork[0].since[UNIT]).toBeGreaterThan(Date.now() - 60_000);

    // The goal can be changed or cleared (back to "done at Proficient").
    expect((await assignments.PATCH(req("/api/classes/assignments/", "PATCH", { classId: cls.id, unitKey: UNIT, goal: null }, teacher))).status).toBe(200);
    expect((await (await classes.GET(req(`/api/classes/?id=${cls.id}`, "GET", undefined, teacher))).json()).goal).toEqual({});
    // A due date still works the way it did.
    expect((await assignments.PATCH(req("/api/classes/assignments/", "PATCH", { classId: cls.id, unitKey: UNIT, dueAt: Date.now() + 86_400_000 }, teacher))).status).toBe(200);
  });
});

describe("most-missed questions", () => {
  it("lists a question two students missed on the first try, for the units the teacher assigned", async () => {
    const { teacher, parent, cls, kid } = await classWithChild("missed");
    const kid2 = "missed-kid2";
    await sync.POST(req("/api/sync/", "POST", { profiles: [{ id: kid2, name: "Sam", grade: "2", avatar: "ollie", colour: "#fff", updatedAt: Date.now() }] }, parent));
    expect((await join_.POST(req("/api/classes/join/", "POST", { code: cls.joinCode, profileId: kid2 }, parent))).status).toBe(200);
    expect((await assignments.POST(req("/api/classes/assignments/", "POST", { classId: cls.id, unitKey: UNIT }, teacher))).status).toBe(200);
    const t = Date.now() + 10;
    const ev = (profileId: string, i: number, q: string, correct: boolean) => ({ id: `${profileId}-m${i}`, profileId, type: "answer", t: t + i, unit: UNIT, q, correct, attempts: 1, revealed: false, ms: 5000, mode: "practice" });
    await sync.POST(req("/api/sync/", "POST", { events: [ev(kid, 1, "34 + 8", false), ev(kid2, 2, "34 + 8", false), ev(kid, 3, "5 + 5", false), ev(kid2, 4, "5 + 5", true)] }, parent));
    const view = await (await classes.GET(req(`/api/classes/?id=${cls.id}`, "GET", undefined, teacher))).json();
    expect(view.missed).toEqual({ [UNIT]: [{ q: "34 + 8", missed: 2, tried: 2 }] });
  });
});

describe("live questions", () => {
  it("asks the class a question, takes one answer per child and shows the answer when the teacher says", async () => {
    const { teacher, parent, cls, kid } = await classWithChild("live");
    const childGet = async (cookie: string, profile = kid) => (await (await childLive.GET(req(`/api/live/?profile=${profile}`, "GET", undefined, cookie))).json()).live;
    expect(await childGet(parent)).toBeNull();

    expect((await teacherLive.POST(req("/api/classes/live/", "POST", { classId: cls.id, unitKey: "5/math/whatever" }, teacher))).status).toBe(400);
    const started = await teacherLive.POST(req("/api/classes/live/", "POST", { classId: cls.id, unitKey: UNIT }, teacher));
    expect(started.status).toBe(200);
    const asked = (await started.json()).live;
    expect(asked.question.choices.some((c: { id: string }) => c.id === asked.question.answer)).toBe(true);

    // The child sees the question but not the answer.
    const seen = await childGet(parent);
    expect(seen).toMatchObject({ id: asked.id, className: "Room 7", mine: null });
    expect(seen.answer).toBeUndefined();
    expect(JSON.stringify(seen)).not.toContain('"hint"');

    const wrong = asked.question.choices.find((c: { id: string }) => c.id !== asked.question.answer).id;
    const send = (cookie: string, choice: string, profileId = kid) => childLive.POST(req("/api/live/", "POST", { questionId: asked.id, profileId, choice }, cookie));
    expect((await send(parent, "not-a-choice")).status).toBe(404);
    expect((await send(parent, wrong)).status).toBe(200);
    // Only the first tap counts.
    expect((await send(parent, asked.question.answer)).status).toBe(200);
    expect((await childGet(parent)).mine).toBe(wrong);

    // Another family can neither see nor answer this class's question.
    const stranger = await account("live-stranger@example.com");
    expect(await childGet(stranger)).toBeNull();
    expect((await send(stranger, wrong)).status).toBe(404);

    const tally = (await (await teacherLive.GET(req(`/api/classes/live/?classId=${cls.id}`, "GET", undefined, teacher))).json()).live;
    expect(tally.answers).toEqual([{ profileId: kid, choice: wrong, correct: false }]);
    // Strangers to the class can't read it.
    expect((await teacherLive.GET(req(`/api/classes/live/?classId=${cls.id}`, "GET", undefined, stranger))).status).toBe(404);

    // Showing the answer closes the question.
    const shown = (await (await teacherLive.PATCH(req("/api/classes/live/", "PATCH", { classId: cls.id, action: "reveal" }, teacher))).json()).live;
    expect(shown.revealed).toBe(true);
    expect((await childGet(parent)).answer).toBe(asked.question.answer);
    expect((await send(parent, wrong)).status).toBe(409);

    // Live answers are not practice: no events were added.
    expect((await dbm.query<{ n: number }>("SELECT COUNT(*) AS n FROM events WHERE profile_id = ?", [kid]))[0].n).toBe(0);

    // The next question replaces it; ending clears it from every screen.
    const next = (await (await teacherLive.POST(req("/api/classes/live/", "POST", { classId: cls.id, unitKey: UNIT }, teacher))).json()).live;
    expect(next.id).not.toBe(asked.id);
    expect((await childGet(parent)).id).toBe(next.id);
    expect((await teacherLive.DELETE(req(`/api/classes/live/?classId=${cls.id}`, "DELETE", undefined, teacher))).status).toBe(200);
    expect(await childGet(parent)).toBeNull();
  });

  it("makes the teacher's preview once per question and swap, not on every refresh", async () => {
    const { teacher, parent, cls, kid } = await classWithChild("lv-cache");
    const asked = (await (await teacherLive.POST(req("/api/classes/live/", "POST", { classId: cls.id, unitKey: UNIT }, teacher))).json()).live;
    const stored = async () => (await dbm.query<{ next_data: string | null }>("SELECT next_data FROM live_questions WHERE id = ?", [asked.id]))[0].next_data;
    expect(JSON.parse((await stored()) ?? "null").shown.data.prompt).toBe(asked.next.prompt);
    // Refreshing reads the kept copy: a marker put in it comes back.
    const cache = JSON.parse((await stored())!);
    cache.shown.data.prompt = "kept copy";
    await dbm.run("UPDATE live_questions SET next_data = ? WHERE id = ?", [JSON.stringify(cache), asked.id]);
    const polled = (await (await teacherLive.GET(req(`/api/classes/live/?classId=${cls.id}`, "GET", undefined, teacher))).json()).live;
    expect(polled.next.prompt).toBe("kept copy");
    // A swap replaces it, and the child's poll carries their answer in the same read.
    const swapped = (await (await teacherLive.PATCH(req("/api/classes/live/", "PATCH", { classId: cls.id, action: "swap-next" }, teacher))).json()).live;
    expect(swapped.next.prompt).not.toBe("kept copy");
    expect(JSON.parse((await stored())!).shown.data.prompt).toBe(swapped.next.prompt);
    await childLive.POST(req("/api/live/", "POST", { questionId: asked.id, profileId: kid, choice: asked.question.answer }, parent));
    const seen = (await (await childLive.GET(req(`/api/live/?profile=${kid}`, "GET", undefined, parent))).json()).live;
    expect(seen.mine).toBe(asked.question.answer);
  });

  it("previews the next question for the teacher only, swaps it, and asks the one that was shown", async () => {
    const { teacher, parent, cls, kid } = await classWithChild("preview");
    const post = async () => (await (await teacherLive.POST(req("/api/classes/live/", "POST", { classId: cls.id, unitKey: UNIT }, teacher))).json()).live;
    const swap = () => teacherLive.PATCH(req("/api/classes/live/", "PATCH", { classId: cls.id, action: "swap-next" }, teacher));
    const asked = await post();
    expect(asked.next.prompt).not.toBe(asked.question.prompt);
    // Polling shows the same preview until it is swapped, and children never get it.
    const polled = (await (await teacherLive.GET(req(`/api/classes/live/?classId=${cls.id}`, "GET", undefined, teacher))).json()).live;
    expect(polled.next).toEqual(asked.next);
    const seen = JSON.stringify(await (await childLive.GET(req(`/api/live/?profile=${kid}`, "GET", undefined, parent))).json());
    expect(seen).not.toContain(asked.next.prompt);
    // A swap shows a different question, still not a repeat of the one on screen.
    const swapped = (await (await swap()).json()).live;
    expect(swapped.next).not.toEqual(asked.next);
    expect(swapped.next.prompt).not.toBe(asked.question.prompt);
    // A stranger can't swap it, and with nothing open there's nothing to swap.
    const stranger = await account("preview-stranger@example.com");
    expect((await teacherLive.PATCH(req("/api/classes/live/", "PATCH", { classId: cls.id, action: "swap-next" }, stranger))).status).toBe(404);
    // "Next question" asks what the teacher was shown.
    const next = await post();
    expect(next.question).toEqual({ ...swapped.next, readAloud: true });
    await teacherLive.DELETE(req(`/api/classes/live/?classId=${cls.id}`, "DELETE", undefined, teacher));
    expect((await swap()).status).toBe(409);
  });

  it("finds another question to swap in when many in a row share a prompt (blocks pictures)", async () => {
    // This class's seeds give "What number do the blocks show?" (a different picture each time) for ten
    // variants in a row, which a look through only eight couldn't get past.
    const teacher = await account("swap-run-teacher@example.com");
    const { class: made } = await (await classes.POST(req("/api/classes/", "POST", { name: "Room 9", grade: "2" }, teacher))).json();
    const id = "de75492b-3c79-480e-868e-9c639d027e72";
    await dbm.run("UPDATE classes SET id = ? WHERE id = ?", [id, made.id]);
    const cls = (await dbm.query<import("@/server/classroom").ClassRow>("SELECT * FROM classes WHERE id = ?", [id]))[0];
    expect(await live.startLive(cls, UNIT, "t", Date.now())).not.toBeNull();
    expect(await live.swapNextLive(cls)).toBe(true);
  });

  it("doesn't repeat a question from the same unit when five are asked in a row (an exit ticket)", async () => {
    const { teacher, cls } = await classWithChild("ticket");
    const post = async () => (await (await teacherLive.POST(req("/api/classes/live/", "POST", { classId: cls.id, unitKey: UNIT }, teacher))).json()).live;
    const prompts: string[] = [];
    for (let i = 0; i < 5; i++) prompts.push((await post()).question.prompt);
    expect(new Set(prompts).size).toBe(5);
  });

  it("works for class student accounts, stops when the flag is off and is deleted with the class", async () => {
    const teacher = await account("live2-teacher@example.com");
    const { class: cls } = await (await classes.POST(req("/api/classes/", "POST", { name: "Room 8", grade: "2" }, teacher))).json();
    const added = await (await studentRoutes.POST(req("/api/classes/students/", "POST", { classId: cls.id, names: ["Ava"] }, teacher))).json();
    const [ava] = added.students as { loginCode: string; profileId: string }[];
    const login = await studentLogin.POST(req("/api/students/login/", "POST", { classCode: cls.joinCode, studentCode: ava.loginCode }));
    const student = (login.headers.get("set-cookie") ?? "").split(";")[0];
    const asked = (await (await teacherLive.POST(req("/api/classes/live/", "POST", { classId: cls.id, unitKey: UNIT }, teacher))).json()).live;
    const seen = (await (await childLive.GET(req(`/api/live/?profile=${ava.profileId}`, "GET", undefined, student))).json()).live;
    expect(seen.id).toBe(asked.id);
    expect((await childLive.POST(req("/api/live/", "POST", { questionId: asked.id, profileId: ava.profileId, choice: asked.question.answer }, student))).status).toBe(200);
    // A student session still can't use the teacher's side.
    expect((await teacherLive.GET(req(`/api/classes/live/?classId=${cls.id}`, "GET", undefined, student))).status).toBe(401);

    const flags = await import("@/server/flags");
    await flags.setFlag("live-questions", { enabled: false, rollout: 100 });
    expect((await (await childLive.GET(req(`/api/live/?profile=${ava.profileId}`, "GET", undefined, student))).json()).live).toBeNull();
    expect((await teacherLive.POST(req("/api/classes/live/", "POST", { classId: cls.id, unitKey: UNIT }, teacher))).status).toBe(503);
    await dbm.run("DELETE FROM feature_flags WHERE key = 'live-questions'");
    flags.clearFlagCache();

    expect((await classes.DELETE(req(`/api/classes/?id=${cls.id}`, "DELETE", undefined, teacher))).status).toBe(200);
    expect((await dbm.query<{ n: number }>("SELECT COUNT(*) AS n FROM live_questions WHERE class_id = ?", [cls.id]))[0].n).toBe(0);
    expect((await dbm.query<{ n: number }>("SELECT COUNT(*) AS n FROM live_answers WHERE profile_id = ?", [ava.profileId]))[0].n).toBe(0);
  });

  it("recaps the day's questions with their answers, for teachers of the class only", async () => {
    const { teacher, parent, cls, kid } = await classWithChild("recap");
    const asked = (await (await teacherLive.POST(req("/api/classes/live/", "POST", { classId: cls.id, unitKey: UNIT }, teacher))).json()).live;
    await childLive.POST(req("/api/live/", "POST", { questionId: asked.id, profileId: kid, choice: asked.question.answer }, parent));
    await teacherLive.POST(req("/api/classes/live/", "POST", { classId: cls.id, unitKey: UNIT }, teacher));
    await teacherLive.DELETE(req(`/api/classes/live/?classId=${cls.id}`, "DELETE", undefined, teacher));
    const recap = (await (await teacherLive.GET(req(`/api/classes/live/?classId=${cls.id}&recap=1`, "GET", undefined, teacher))).json()).recap;
    expect(recap).toHaveLength(2);
    expect(recap[0]).toMatchObject({ id: asked.id, unitKey: UNIT });
    expect(recap[0].answers).toEqual([{ profileId: kid, choice: asked.question.answer, correct: true }]);
    expect(recap[1].answers).toEqual([]);
    // Anything older than a day is already gone.
    await dbm.run("UPDATE live_questions SET created_at = ? WHERE id = ?", [Date.now() - live.LIVE_KEEP - 5000, asked.id]);
    expect((await (await teacherLive.GET(req(`/api/classes/live/?classId=${cls.id}&recap=1`, "GET", undefined, teacher))).json()).recap).toHaveLength(1);
    const stranger = await account("recap-stranger@example.com");
    expect((await teacherLive.GET(req(`/api/classes/live/?classId=${cls.id}&recap=1`, "GET", undefined, stranger))).status).toBe(404);
  });

  it("forgets live questions after a day", async () => {
    const { teacher, cls } = await classWithChild("prune");
    const asked = (await (await teacherLive.POST(req("/api/classes/live/", "POST", { classId: cls.id, unitKey: UNIT }, teacher))).json()).live;
    await live.pruneLive(Date.now() + live.LIVE_KEEP + 1000);
    expect(await dbm.query("SELECT id FROM live_questions WHERE id = ?", [asked.id])).toEqual([]);
  });

  it("picks the same question for the same class and number, and only tap-to-answer ones", async () => {
    const cls = { id: "c1", grade: "2" as const, framework: "ca-bc" as const };
    const a = await live.pickLiveQuestion(cls, UNIT, 3);
    expect(a).toEqual(await live.pickLiveQuestion(cls, UNIT, 3));
    expect(a!.choices.some((c) => c.id === a!.answer)).toBe(true);
    expect(await live.pickLiveQuestion(cls, "2/math/nope", 0)).toBeNull();
  });
});

describe("read-aloud on live questions", () => {
  it("lets the teacher turn read-aloud off for a question, and tells the child's device", async () => {
    const { teacher, parent, cls, kid } = await classWithChild("ra");
    const ask = async (body: object) => (await (await teacherLive.POST(req("/api/classes/live/", "POST", { classId: cls.id, unitKey: UNIT, ...body }, teacher))).json()).live;
    // On unless said otherwise.
    expect((await ask({})).question.readAloud).toBe(true);
    expect((await ask({ readAloud: false })).question.readAloud).toBe(false);
    const seen = await (await childLive.GET(req(`/api/live/?profile=${kid}`, "GET", undefined, parent))).json();
    expect(seen.live.question.readAloud).toBe(false);
    expect(seen.live.question.answer).toBeUndefined();

    // Changing it while the question is open reaches the child on the next poll.
    const patch = (body: object) => teacherLive.PATCH(req("/api/classes/live/", "PATCH", { classId: cls.id, ...body }, teacher));
    expect((await patch({ action: "read-aloud", on: true })).status).toBe(200);
    expect((await (await childLive.GET(req(`/api/live/?profile=${kid}`, "GET", undefined, parent))).json()).live.question.readAloud).toBe(true);
    expect((await patch({ action: "read-aloud", on: "yes" })).status).toBe(400);
    expect((await patch({ action: "other" })).status).toBe(400);
  });
});

describe("waiting for a change (long-polling)", () => {
  it("answers at once with a signature, holds an unchanged one, and wakes the moment the teacher asks, shows or ends", async () => {
    const { resetLiveWatch } = await import("@/server/liveWatch");
    resetLiveWatch();
    const { teacher, parent, cls, kid } = await classWithChild("watch");
    const get = async (query: string) => (await childLive.GET(req(`/api/live/?profile=${kid}&watch=1${query}`, "GET", undefined, parent))).json();
    // Without ?watch the answer is as it always was; with it, it carries a signature and whether to look often.
    expect(await (await childLive.GET(req(`/api/live/?profile=${kid}`, "GET", undefined, parent))).json()).not.toHaveProperty("v");
    const first = await get("");
    expect(first).toMatchObject({ live: null, hot: false });
    expect(typeof first.v).toBe("string");

    // Nothing changes: the request is held for the wait, then answered with the same signature.
    const { waitForChange } = await import("@/server/liveWatch");
    const t0 = Date.now();
    expect((await waitForChange("x", "y", "", 5)).sig).toBe("");
    const familyId = (await dbm.query<{ family_id: string }>("SELECT family_id FROM class_members WHERE profile_id = ?", [kid]))[0].family_id;
    const held = await waitForChange(familyId, kid, first.v, 1_200);
    expect(held.sig).toBe(first.v);
    expect(Date.now() - t0).toBeGreaterThanOrEqual(1_000);

    // A request waiting with the old signature is answered the moment the teacher asks a question.
    const waiting = get(`&v=${encodeURIComponent(first.v)}`);
    await new Promise((r) => setTimeout(r, 100));
    const start = Date.now();
    await teacherLive.POST(req("/api/classes/live/", "POST", { classId: cls.id, unitKey: UNIT }, teacher));
    const asked = await waiting;
    // Bound is loose so a busy CI machine (many Vitest workers) doesn't flake; the hold itself is up to ~12 s.
    expect(Date.now() - start).toBeLessThan(5_000);
    expect(asked.live).not.toBeNull();
    expect(asked).toMatchObject({ hot: true });
    expect(asked.v).not.toBe(first.v);

    // Showing the answer and ending the question change the signature too.
    const shownWait = get(`&v=${encodeURIComponent(asked.v)}`);
    await new Promise((r) => setTimeout(r, 100));
    await teacherLive.PATCH(req("/api/classes/live/", "PATCH", { classId: cls.id, action: "reveal" }, teacher));
    const shown = await shownWait;
    expect(shown.live.answer).toBeDefined();
    const endWait = get(`&v=${encodeURIComponent(shown.v)}`);
    await new Promise((r) => setTimeout(r, 100));
    await teacherLive.DELETE(req(`/api/classes/live/?classId=${cls.id}`, "DELETE", undefined, teacher));
    expect((await endWait).live).toBeNull();
  });

  it("marks devices hot while a teacher's Live tab is open, and only for that teacher's class", async () => {
    const { resetLiveWatch } = await import("@/server/liveWatch");
    resetLiveWatch();
    const { teacher, parent, cls, kid } = await classWithChild("here");
    const hot = async () => (await (await childLive.GET(req(`/api/live/?profile=${kid}&watch=1`, "GET", undefined, parent))).json()).hot;
    expect(await hot()).toBe(false);
    const stranger = await account("here-stranger@example.com");
    expect((await teacherLive.PATCH(req("/api/classes/live/", "PATCH", { classId: cls.id, action: "here" }, stranger))).status).toBe(404);
    expect((await teacherLive.PATCH(req("/api/classes/live/", "PATCH", { classId: cls.id, action: "here" }, teacher))).status).toBe(200);
    resetLiveWatch();
    expect(await hot()).toBe(true);
    // Long ago, it no longer counts.
    await dbm.run("UPDATE class_presence SET seen_at = ?", [Date.now() - 120_000]);
    resetLiveWatch();
    expect(await hot()).toBe(false);
  });
});

describe("away on the desks", () => {
  it("shows a student as away once they say they are leaving or go quiet, and as here again when they ask", async () => {
    const { teacher, parent, cls, kid } = await classWithChild("away");
    await teacherLive.POST(req("/api/classes/live/", "POST", { classId: cls.id, unitKey: UNIT }, teacher));
    const away = async () => (await (await teacherLive.GET(req(`/api/classes/live/?classId=${cls.id}`, "GET", undefined, teacher))).json()).live.away as string[];
    // Never heard from: not claimed to be away.
    expect(await away()).toEqual([]);
    await childLive.GET(req(`/api/live/?profile=${kid}`, "GET", undefined, parent));
    expect(await away()).toEqual([]);
    // The device says it is leaving (the tab was hidden or closed).
    expect((await childLive.POST(req("/api/live/", "POST", { profileId: kid, leaving: true }, parent))).status).toBe(200);
    expect(await away()).toEqual([kid]);
    // Back and asking again.
    await childLive.GET(req(`/api/live/?profile=${kid}`, "GET", undefined, parent));
    expect(await away()).toEqual([]);
    // Gone quiet for longer than the polls allow.
    await dbm.run("UPDATE live_presence SET seen_at = ? WHERE profile_id = ?", [Date.now() - 60_000, kid]);
    expect(await away()).toEqual([kid]);
  });

  it("does not record a child who is in no class, and is deleted with the class and with old data", async () => {
    const { parent, cls, kid, teacher } = await classWithChild("away2");
    await childLive.GET(req("/api/live/?profile=stranger", "GET", undefined, parent));
    expect(await dbm.query("SELECT * FROM live_presence WHERE profile_id = ?", ["stranger"])).toHaveLength(0);
    await childLive.GET(req(`/api/live/?profile=${kid}`, "GET", undefined, parent));
    expect(await dbm.query("SELECT * FROM live_presence WHERE class_id = ?", [cls.id])).toHaveLength(1);
    await dbm.run("UPDATE live_presence SET seen_at = ? WHERE class_id = ?", [Date.now() - 2 * 86_400_000, cls.id]);
    await live.pruneLive();
    expect(await dbm.query("SELECT * FROM live_presence WHERE class_id = ?", [cls.id])).toHaveLength(0);
    await childLive.GET(req(`/api/live/?profile=${kid}`, "GET", undefined, parent));
    await dbm.batch(live.liveClassStatements("?", [cls.id]));
    expect(await dbm.query("SELECT * FROM live_presence WHERE class_id = ?", [cls.id])).toHaveLength(0);
    void teacher;
  });
});
