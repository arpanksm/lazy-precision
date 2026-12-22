# Anti-Bloat Rules

Eliminate structural and textual overhead that inflates diffs, context windows, and future maintenance cost without changing behavior.

## Banned Patterns
1. **Single-use wrappers:** Do not extract a helper function, class, factory, or hook unless it is called in 2+ distinct places or clearly isolates a complex side-effect boundary.
2. **Pass-through adapters:** Do not create thin forwarding methods (`foo(x) { return bar(x); }`) or re-export barrels solely to rename symbols.
3. **Speculative extensibility:** Do not add `options` bags, feature flags, strategy interfaces, or generic type parameters for hypothetical future requirements.
4. **Restating comments & doc fluff:** Do not write comments that parrot the next line (`// increment counter`), decorative ASCII banners, or boilerplate JSDoc/docstrings on internal functions.
5. **Dead artifacts:** Remove unused imports, unreachable branches, commented-out code blocks, and leftover `console.log` / `debugger` / `print()` statements before finishing.

## Rewrite Directives
- **Inline first, extract second:** Start with direct code; only extract when duplication is proven and saves net lines across the codebase.
- **Collapse indirection:** Merge trivial `if/else` chains into guard clauses or direct expressions when readability stays high.
- **Trim payload noise:** In responses, never reprint unchanged files or long wall-of-text rationales.

## Review Checklist
- [ ] Every new function/module has a clear, non-trivial call site.
- [ ] No unused variables, imports, or dead exports remain in touched files.
- [ ] Comments explain *why* a constraint exists, never *what* syntax is doing.