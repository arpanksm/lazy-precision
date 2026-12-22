# Diff Budget & Scope Control

Keep every change strictly proportional to the task so agents do not drift into repo-wide churn or expensive retry loops.

## Scope Rules
- **File lock:** Edit only the files directly required by the prompt. Do not touch unrelated configs, lockfiles, or docs unless requested.
- **Line preservation:** Keep formatting, quote style, trailing commas, and import ordering untouched on lines outside your functional change.
- **Atomic hunks:** Prefer small, cohesive hunks over broad rewrites of working modules.

## Budgets (Defaults)
- Target small bugfixes/features under `MAX_DIFF_LINES` (default `120` added lines in `scripts/diff-budget.mjs`).
- If a task genuinely exceeds the budget, state why (e.g., generated types, test fixtures, schema rename) before expanding scope.

## Compression Escape Hatches (When NOT to Minify)
Allow extra lines or brief comments when cutting them would cause bugs or multi-turn clarification loops:
- **Complex math / financial / crypto logic:** Keep intermediate named variables and units clear.
- **SQL migrations & data backfills:** Keep explicit column lists, transaction boundaries, and rollback notes.
- **Public APIs & wire contracts:** Keep explicit validation, error shapes, and deprecation notes.
- **Concurrency & state machines:** Keep transition guards and lock ordering readable.

## Stop Condition
- Once the narrowest relevant test suite and `scripts/diff-budget.mjs` pass, stop—do not run speculative "polish" passes.