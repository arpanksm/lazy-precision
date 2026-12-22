import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const scriptPath = path.join(
  root,
  "skills/lazy-precision/scripts/diff-budget.mjs"
);

test("diff-budget.mjs runs cleanly when inside a git repo", (t) => {
  if (!fs.existsSync(path.join(root, ".git"))) {
    t.skip("Not a git repository yet");
    return;
  }

  const out = execFileSync(process.execPath, [scriptPath], {
    env: { ...process.env, MAX_DIFF_LINES: "500" },
    encoding: "utf8",
  });
  const parsed = JSON.parse(out);

  assert.equal(typeof parsed.addedLines, "number");
  assert.equal(typeof parsed.debugHits, "number");
  assert.equal(parsed.maxLines, 500);
});