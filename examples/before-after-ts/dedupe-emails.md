# TypeScript: Deduplicate Active Emails

## Before (single-use wrapper + manual loop)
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

## After (lazy-precision)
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