# lazy-precision

A coding-agent skill and plugin that enforces minimal, behavior-equivalent diffs with lower net token overheadw ithout compressing away security, auth, concurrency, or test invariants.

## What It Does
Most coding agents over-engineer simple edits: single-use wrapper functions, verbose loops, leftover debug logs, and unnecessary refactors. `lazy-precision` steers agents to act like pragmatic engineers:

- **Reuse first:** Prefer standard library primitives, existing repo helpers, and direct calls over new abstractions.
- **Stay flat:** Use early returns and guard clauses instead of nested conditionals or boilerplate wrappers.
- **Cap the diff:** Keep changes scoped to the task and strip dead code, unused imports, and debug logs.
- **Protect the safety floor:** Never golf away auth/tenant checks, transaction boundaries, parameterized SQL, or explicit error handling.
- **Verify narrowly:** Run the smallest relevant test/lint command and report concise file/line references plus remaining risks.

## How It Works
```mermaid
flowchart LR
    A[Task Prompt] --> B{Coding Agent}
    
    B -- Without Skill --> C["Verbose Output<br/>• Single-use wrappers<br/>• Boilerplate loops<br/>• Leftover debug logs"]
    C --> D["❌ High Token Burn<br/>Noisy, bloated PR diff"]

    B -- With lazy-precision --> E["Pragmatic Steering<br/>• Stdlib & flat guards<br/>• Safety floor preserved<br/>• Diff budget enforced"]
    E --> F["✅ Minimal Diff<br/>~40–60% fewer lines & tokens"]

    style C fill:#3b1c1c,stroke:#f85149,color:#fff
    style D fill:#3b1c1c,stroke:#f85149,color:#fff
    style E fill:#163322,stroke:#3fb950,color:#fff
    style F fill:#163322,stroke:#3fb950,color:#fff
```

## Examples

### TypeScript: Deduplicate Active Emails
**Before** (single-use wrapper + manual loop):
```ts
function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function collectActiveEmails(
  users: Array<{ email: string; active: boolean }>
): string[] {
  const out: string[] = [];
  for (const u of users) {
    if (!u.active) continue;
    const normalized = normalizeEmail(u.email);
    if (!out.includes(normalized)) out.push(normalized);
  }
  return out;
}
```

**After** (`lazy-precision`):
```ts
export const collectActiveEmails = (
  users: Array<{ email: string; active: boolean }>
): string[] => [
  ...new Set(
    users
      .filter((u) => u.active)
      .map((u) => u.email.trim().toLowerCase())
  ),
];
```

### Python: Filter Positive Amounts
**Before** (boilerplate predicate + loop):
```python
def is_positive(value: float) -> bool:
    return value > 0

def positive_amounts(values: list[float]) -> list[float]:
    result: list[float] = []
    for v in values:
        if is_positive(v):
            result.append(v)
    return result
```

**After** (`lazy-precision`):
```python
def positive_amounts(values: list[float]) -> list[float]:
    return [v for v in values if v > 0]
```

### Escape Hatch: When *Not* to Compress
See `examples/anti-golf-exceptions/auth-and-sql.md` and `skills/lazy-precision/references/safety-floor.md`. Do **not** compress away:
- Ownership/tenant checks before reading or mutating records.
- Explicit transaction boundaries (`BEGIN`/`COMMIT`/`ROLLBACK`) and idempotency guards.
- Parameterized queries and explicit error mapping.

## Repository Layout
- `.claude-plugin/`   Plugin and marketplace manifests (`plugin.json`, `marketplace.json`)
- `skills/lazy-precision/`   Core `SKILL.md`, `agents/openai.yaml`, `references/*.md`, and zero-dependency `scripts/*.mjs`
- `examples/`   Before/after fixtures (`before-after-ts/`, `before-after-py/`) and escape-hatch notes (`anti-golf-exceptions/`)
- `test/`   `node:test` suite (`skill-lint.test.mjs`, `diff-budget.test.mjs`, `examples.test.mjs`)

## Install & Use

### Agents with Skill/Plugin Support
Copy or symlink `skills/lazy-precision` into your coding agent's skills directory (or load `.claude-plugin/plugin.json` if your client supports plugins), then start a fresh session so `SKILL.md` and `agents/openai.yaml` are picked up.

### Other Coding Agents / IDE Chats
For tools that do not auto-discover `SKILL.md`, copy the contents of `skills/lazy-precision/SKILL.md` (and `references/safety-floor.md` if needed) into your project's instruction file (`AGENTS.md`, `CLAUDE.md`, or equivalent). Note that Markdown rules are advisory use the scripts below in your shell or CI to enforce diff budgets deterministically.

## Run Checks & Scripts

```powershell
# Run the full test suite (lint, fixtures, manifests, git diff budget)
node --test test\*.test.mjs

# Estimate bytes and approximate tokens for a snippet
node skills\lazy-precision\scripts\token-meter.mjs "const x = 1;"

# Enforce a maximum added-line diff budget and scan for debug logs
$env:MAX_DIFF_LINES="120"; node skills\lazy-precision\scripts\diff-budget.mjs

# Run a narrow verification command via the wrapper script
node skills\lazy-precision\scripts\verify-suite.mjs "node --test test\*.test.mjs"
```

## License
MIT   see [LICENSE](LICENSE).
