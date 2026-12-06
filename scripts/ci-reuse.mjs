// A pull request tests a merge commit, then the merge onto staging (and, later, the promote onto
// main) is often that same tree again. Re-running the suite there costs a quarter hour and, on a
// busy day, cancels the "CI passed" check the nightly promote is waiting for.
//
// The "CI passed" job records the tree it checked out as a commit status (`ci/tested-tree`) on the
// pull request's head, and only when the suite actually ran. A later run whose tree matches that,
// and whose candidate commit's latest "CI passed" check is green, stamps the check and skips.
// A docs-only pull request never built, so it records nothing and the staging push still runs.
//
//   node scripts/ci-reuse.mjs decide     (sets the `reuse` output; an API error runs the suite)
//   node scripts/ci-reuse.mjs record     (after a green run; posts the status for the tree HEAD is)

import { execFileSync } from "node:child_process";
import { appendFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export const TESTED_TREE = "ci/tested-tree";

/** The item with the greatest `id`, or null. GitHub's ids grow as checks and statuses are posted. */
export function latestById(items) {
  let latest = null;
  for (const item of items ?? []) {
    if (!latest || item.id > latest.id) latest = item;
  }
  return latest;
}

/**
 * True when some candidate commit's latest "CI passed" check is green and its latest
 * tested-tree status names exactly `tree`. An older green check does not count once a newer
 * one has failed, and a status for a different tree does not cover this one.
 */
export function alreadyTested(tree, candidates) {
  return candidates.some((candidate) => {
    const check = latestById((candidate.checks ?? []).filter((item) => item.name === "CI passed"));
    const status = latestById((candidate.statuses ?? []).filter((item) => item.context === TESTED_TREE));
    return check?.status === "completed" && check.conclusion === "success" && status?.state === "success" && status.description === tree;
  });
}

/**
 * Commits that might already have covered `sha`, never `sha` itself (that check is this run).
 * @param {{ sha: string, headSha?: string, parentShas?: string[], pullHeadShas?: string[] }} args
 * @returns {string[]}
 */
export function candidateShas({ sha, headSha, parentShas = [], pullHeadShas = [] }) {
  const out = new Set();
  if (headSha) out.add(headSha);
  for (const item of parentShas) if (item) out.add(item);
  for (const item of pullHeadShas) if (item) out.add(item);
  out.delete(sha);
  return [...out];
}

/**
 * @param {{ commit: (sha: string) => Promise<{ tree: string, parents: string[] }>, pulls: (sha: string) => Promise<{ headSha: string }[]>, checks: (sha: string) => Promise<object[]>, statuses: (sha: string) => Promise<object[]> }} client
 * @param {{ sha: string, headSha?: string, rerun?: boolean }} query
 */
export async function decide(client, { sha, headSha, rerun }) {
  if (rerun) return { reuse: false, tree: "" };
  const commit = await client.commit(sha);
  const pullHeads = headSha ? [headSha] : (await client.pulls(sha)).map((pull) => pull.headSha);
  const parentShas = [...commit.parents];
  if (headSha && headSha !== sha) parentShas.push(...(await client.commit(headSha)).parents);
  const shas = candidateShas({ sha, headSha, parentShas, pullHeadShas: pullHeads });
  for (const candidate of shas) {
    const [checks, statuses] = await Promise.all([client.checks(candidate), client.statuses(candidate)]);
    if (alreadyTested(commit.tree, [{ checks, statuses }])) return { reuse: true, tree: commit.tree, coveredBy: candidate };
  }
  return { reuse: false, tree: commit.tree };
}

/** Body for the commit status a green run posts. `description` is the tree that was checked out. */
export function testedTreeStatus(tree, targetUrl) {
  const body = { state: "success", context: TESTED_TREE, description: tree };
  if (targetUrl) body.target_url = targetUrl;
  return body;
}

function output(key, value) {
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `${key}=${value}\n`);
}

function headers() {
  return {
    Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "gradelings-ci-reuse",
  };
}

async function gh(path, init) {
  const res = await fetch(`https://api.github.com${path}`, { ...init, headers: { ...headers(), ...init?.headers } });
  if (!res.ok) throw new Error(`${res.status} ${path}: ${(await res.text()).slice(0, 300)}`);
  return res.json();
}

/** Follows the check-run and status lists, which come back either as an array or as `{ check_runs }`. */
async function ghAll(path) {
  const out = [];
  for (let page = 1; page <= 10; page++) {
    const sep = path.includes("?") ? "&" : "?";
    const data = await gh(`${path}${sep}per_page=100&page=${page}`);
    const batch = Array.isArray(data) ? data : (data.check_runs ?? []);
    out.push(...batch);
    const total = Array.isArray(data) ? null : data.total_count;
    if (batch.length < 100 || (total != null && out.length >= total)) break;
  }
  return out;
}

function apiClient() {
  const repo = process.env.GITHUB_REPOSITORY;
  return {
    async commit(sha) {
      const data = await gh(`/repos/${repo}/commits/${sha}`);
      return { tree: data.commit.tree.sha, parents: data.parents.map((parent) => parent.sha) };
    },
    async pulls(sha) {
      const data = await gh(`/repos/${repo}/commits/${sha}/pulls?per_page=100`);
      return data.map((pull) => ({ headSha: pull.head.sha }));
    },
    checks: (sha) => ghAll(`/repos/${repo}/commits/${sha}/check-runs`),
    statuses: (sha) => ghAll(`/repos/${repo}/commits/${sha}/statuses`),
  };
}

async function decideCli() {
  try {
    const { reuse, tree, coveredBy } = await decide(apiClient(), {
      sha: process.env.GITHUB_SHA,
      headSha: process.env.PR_HEAD_SHA || "",
      rerun: Number(process.env.GITHUB_RUN_ATTEMPT) > 1,
    });
    console.log(reuse ? `Tree ${tree} already passed on ${coveredBy}. Skipping the suite.` : `Tree ${tree} is not covered yet.`);
    output("reuse", reuse ? "true" : "false");
  } catch (error) {
    console.error(`Could not tell whether this tree already passed (${error.message}). Running the suite.`);
    output("reuse", "false");
  }
}

async function recordCli() {
  if (process.env.SAME_REPO === "false") {
    console.log("Fork pull request; not recording the tested tree.");
    return;
  }
  const tree = execFileSync("git", ["rev-parse", "HEAD^{tree}"], { encoding: "utf8" }).trim();
  const target = process.env.TARGET_SHA || process.env.GITHUB_SHA;
  const repo = process.env.GITHUB_REPOSITORY;
  await gh(`/repos/${repo}/statuses/${target}`, {
    method: "POST",
    body: JSON.stringify(testedTreeStatus(tree, process.env.RUN_URL || "")),
  });
  console.log(`Recorded tested tree ${tree} on ${target}.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const command = process.argv[2];
  if (command === "decide") await decideCli();
  else if (command === "record") await recordCli();
  else {
    console.error("Usage: node scripts/ci-reuse.mjs decide|record");
    process.exit(1);
  }
}
