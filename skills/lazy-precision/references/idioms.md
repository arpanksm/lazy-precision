# Idioms & Reuse First

Reuse existing repository utilities and language standard libraries before inventing new abstractions.

## Discovery Order
1. Search the repo for existing helpers, validators, formatters, HTTP clients, and test utilities.
2. Check language standard library / built-in primitives (e.g., `Map`/`Set`, `URL`, `Array.prototype` methods, `pathlib`, `itertools`, `dataclasses`, `errors.Is`).
3. Only then write minimal local logic.

## Control Flow Preferences
- **Guard clauses & early returns:** Fail fast at the top of functions to avoid deep `if/else` nesting.
- **Declarative transforms:** Use concise pipelines/comprehensions when they are shorter *and* easier to read than loops.
- **Destructuring & defaults:** Bind only the fields you consume; avoid cloning whole objects when a single property suffices.

## Anti-Golf Rule
- Brevity ends where comprehension breaks. Avoid nested ternaries, clever bitwise tricks, or dense regexes if a 3-line guard clause is clearer to debug.