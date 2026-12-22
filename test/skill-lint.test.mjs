import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const toLf = (text) => text.replace(/\r\n/g, "\n");

test("SKILL.md exists with valid frontmatter and reference links", () => {
  const skillPath = path.join(root, "skills/lazy-precision/SKILL.md");
  const content = toLf(fs.readFileSync(skillPath, "utf8"));

  assert.match(content, /^---\nname:\s*lazy-precision\b/m);
  assert.match(content, /^description:\s*.+/m);
  assert.ok(!content.includes("\ufffd"), "SKILL.md contains replacement characters");

  for (const ref of [
    "references/anti-bloat.md",
    "references/diff-budget.md",
    "references/idioms.md",
    "references/safety-floor.md",
  ]) {
    assert.ok(content.includes(ref), `SKILL.md missing link to ${ref}`);
    assert.ok(
      fs.existsSync(path.join(root, "skills/lazy-precision", ref)),
      `Missing reference file ${ref}`
    );
  }
});

test("plugin manifest and openai.yaml match lazy-precision", () => {
  const plugin = JSON.parse(
    fs.readFileSync(path.join(root, ".claude-plugin/plugin.json"), "utf8")
  );
  assert.equal(plugin.name, "lazy-precision");
  assert.ok(plugin.skills.includes("./skills/lazy-precision"));

  const yamlPath = path.join(
    root,
    "skills/lazy-precision/agents/openai.yaml"
  );
  const yaml = toLf(fs.readFileSync(yamlPath, "utf8"));
  assert.match(yaml, /display_name:\s*"Lazy Precision"/);
});

test("scripts exist and are non-empty", () => {
  for (const script of [
    "diff-budget.mjs",
    "token-meter.mjs",
    "verify-suite.mjs",
  ]) {
    const full = path.join(root, "skills/lazy-precision/scripts", script);
    assert.ok(fs.existsSync(full), `Missing script ${script}`);
    assert.ok(fs.statSync(full).size > 0, `Empty script ${script}`);
  }
});