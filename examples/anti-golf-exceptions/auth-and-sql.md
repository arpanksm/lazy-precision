# Escape Hatch: Auth & Transactional SQL

Do **not** compress or golf away:
- Ownership/tenant checks before reading or mutating records.
- Explicit transaction boundaries (`BEGIN`/`COMMIT`/`ROLLBACK`) and idempotency guards.
- Parameterized queries and explicit error mapping.