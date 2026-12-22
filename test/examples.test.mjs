import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

test("example folders contain non-empty fixtures", () => {
  const dirs = [
    "examples/before-after-ts",
    "examples/before-after-py",
    "examples/anti-golf-exceptions",
  ];

  for (const rel of dirs) {
    const full = path.join(root, rel);
    assert.ok(fs.existsSync(full), `Missing ${rel}`);

    const files = fs
      .readdirSync(full)
      .filter((f) => fs.statSync(path.join(full, f)).isFile());

    assert.ok(files.length > 0, `No files found in ${rel}`);
    for (const file of files) {
      const size = fs.statSync(path.join(full, file)).size;
      assert.ok(size > 0, `Empty example file: ${rel}/${file}`);
    }
  }
});