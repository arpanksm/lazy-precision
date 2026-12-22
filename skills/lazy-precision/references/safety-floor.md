# Safety Floor (Non-Negotiable Invariants)

Token and line savings are strictly subordinate to correctness, security, and data integrity.

## Never Remove or Weaken
- **Authentication & authorization:** Keep session/token verification, RBAC/ownership checks, and tenant scoping intact.
- **Input & boundary validation:** Keep schema checks, bounds checks, and safe parsing on untrusted/external inputs.
- **Injection defenses:** Keep parameterized queries, safe HTML/template escaping, and non-shell command execution (`execFile`/arg arrays).
- **Secrets & PII:** Never hardcode credentials, log tokens/secrets, or weaken redaction to simplify debugging.
- **Concurrency & transactions:** Keep DB transactions, idempotency keys, optimistic/pessimistic locks, and atomic writes.
- **Regression tests:** Never delete or skip failing tests just to get a green diff; fix the root cause or report the blocker.

## Escalation Rule
If a requested "minimal fix" requires bypassing any invariant above, stop, flag the exact risk, and propose the smallest safe alternative.