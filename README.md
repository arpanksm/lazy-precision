# lazy-precision

A coding-agent skill and plugin designed to make agents write minimal, behavior-equivalent diffs with lower net token usage—without sacrificing safety or tests.

## Repository Layout
- `.claude-plugin/` — Plugin and marketplace manifests (`plugin.json`, `marketplace.json`)
- `skills/lazy-precision/` — Core `SKILL.md`, `agents/openai.yaml`, `references/*.md`, and `scripts/*.mjs`
- `examples/` — Before/after code fixtures (`before-after-ts`, `before-after-py`) and escape-hatch notes (`anti-golf-exceptions`)
- `test/` — Node test suite (`skill-lint.test.mjs`, `diff-budget.test.mjs`, `examples.test.mjs`)

## Install (Antigravity / Local)
Copy or symlink `skills/lazy-precision` into your agent's skills directory, then run coding tasks normally.

## Run Checks
```powershell
node --test test\*.test.mjs
node skills\lazy-precision\scripts\token-meter.mjs "const x = 1;"
$env:MAX_DIFF_LINES="120"; node skills\lazy-precision\scripts\diff-budget.mjs
```