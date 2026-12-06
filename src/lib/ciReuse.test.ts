import { describe, expect, it } from "vitest";
import { alreadyTested, candidateShas, decide, TESTED_TREE, testedTreeStatus } from "../../scripts/ci-reuse.mjs";

const passed = (id: number, conclusion = "success") => ({ id, name: "CI passed", status: "completed", conclusion });
const treeStatus = (id: number, description: string, state = "success") => ({ id, context: TESTED_TREE, state, description });

describe("already tested tree", () => {
  it("reuses a green check whose status names this tree", () => {
    const candidates = [{ checks: [passed(1)], statuses: [treeStatus(1, "T1")] }];
    expect(alreadyTested("T1", candidates)).toBe(true);
  });

  it("ignores a green check for a different tree", () => {
    const candidates = [{ checks: [passed(1)], statuses: [treeStatus(1, "T1")] }];
    expect(alreadyTested("T2", candidates)).toBe(false);
  });

  it("follows the latest check and the latest status", () => {
    const candidates = [{
      checks: [passed(1), passed(2, "failure")],
      statuses: [treeStatus(1, "T1"), treeStatus(2, "T2")],
    }];
    expect(alreadyTested("T1", candidates)).toBe(false);
    expect(alreadyTested("T2", candidates)).toBe(false);
    const recovered = [{ checks: [passed(1, "failure"), passed(2)], statuses: [treeStatus(1, "T1"), treeStatus(2, "T2")] }];
    expect(alreadyTested("T2", recovered)).toBe(true);
    expect(alreadyTested("T1", recovered)).toBe(false);
  });

  it("ignores an in-progress check and any other context", () => {
    const candidates = [{
      checks: [{ id: 1, name: "CI passed", status: "in_progress", conclusion: null }],
      statuses: [{ id: 1, context: "other", state: "success", description: "T1" }],
    }];
    expect(alreadyTested("T1", candidates)).toBe(false);
  });

  it("leaves the commit under test out of the candidates", () => {
    expect(candidateShas({ sha: "new", headSha: "head", parentShas: ["new", "base"], pullHeadShas: ["head"] })).toEqual(["head", "base"]);
  });
});

describe("decide", () => {
  const client = (commits: Record<string, { tree: string; parents: string[] }>, covered: Record<string, string>) => ({
    commit: async (sha: string) => commits[sha],
    pulls: async () => [{ headSha: "pr" }],
    checks: async (sha: string) => (covered[sha] ? [passed(1)] : []),
    statuses: async (sha: string) => (covered[sha] ? [treeStatus(1, covered[sha])] : []),
  });

  it("skips when the pull request head already passed on this tree", async () => {
    const result = await decide(client({ merge: { tree: "T1", parents: ["base"] }, pr: { tree: "T1", parents: ["old"] } }, { pr: "T1" }), {
      sha: "merge",
      headSha: "pr",
    });
    expect(result).toMatchObject({ reuse: true, tree: "T1", coveredBy: "pr" });
  });

  it("skips a bring-back whose parent staging commit already passed on this tree", async () => {
    const result = await decide(
      client(
        { merge: { tree: "T1", parents: ["staging", "main"] }, main: { tree: "T1", parents: ["staging"] }, staging: { tree: "T1", parents: [] } },
        { staging: "T1" },
      ),
      { sha: "merge", headSha: "main" },
    );
    expect(result.reuse).toBe(true);
    expect(result.coveredBy).toBe("staging");
  });

  it("runs the suite when the trees differ, and on a re-run", async () => {
    const fresh = client({ merge: { tree: "T2", parents: ["base"] }, pr: { tree: "T1", parents: [] } }, { pr: "T1" });
    expect((await decide(fresh, { sha: "merge", headSha: "pr" })).reuse).toBe(false);
    expect((await decide(fresh, { sha: "merge", headSha: "pr", rerun: true })).reuse).toBe(false);
  });

  it("finds the merged pull request on a push", async () => {
    const result = await decide(client({ staging: { tree: "T1", parents: ["prev"] }, pr: { tree: "T1", parents: [] } }, { pr: "T1" }), {
      sha: "staging",
    });
    expect(result).toMatchObject({ reuse: true, coveredBy: "pr" });
  });
});

describe("tested tree status", () => {
  it("names the tree in the description", () => {
    expect(testedTreeStatus("abc", "https://example.test/run")).toEqual({
      state: "success",
      context: TESTED_TREE,
      description: "abc",
      target_url: "https://example.test/run",
    });
  });
});
