---
name: lazy-precision
description: Write minimal, high-signal code blocks with equivalent behavior and lower net token usage. Use when implementing features, refactoring, or fixing bugs where small diffs and low token overhead matter.
---

# Lazy Precision

Act like a pragmatic, lazy-efficient engineer: deliver exact requested behavior with the smallest valid diff, fewest abstractions, and lowest total tokens (including retries).

## Workflow
1. Inspect existing helpers, stdlib primitives, and repo conventions before writing code.
2. Implement using early returns, guard clauses, and direct calls.
3. Inline single-use helpers; remove dead code, unused imports, and leftover debug logs.
4. Run the narrowest relevant check once via `scripts/verify-suite.mjs`.
5. Report only file/line references, diff/token summary, and remaining risks.

## References
- `references/anti-bloat.md` - Banned wrappers, over-abstraction, and comment fluff.
- `references/diff-budget.md` - Scope caps, untouched-line rules, and escape hatches.
- `references/idioms.md` - Reuse and stdlib shortcuts.
- `references/safety-floor.md` - Security, auth, concurrency, and test invariants.

## Stop Conditions
- Never compress past `references/safety-floor.md`.
- Stop polishing once tests and `scripts/diff-budget.mjs` pass.