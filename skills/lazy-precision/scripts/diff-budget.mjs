import { execSync } from "node:child_process";

const maxLines = Number(process.env.MAX_DIFF_LINES ?? 120);
const diff = execSync("git diff --unified=0", { encoding: "utf8" });

const added = diff
  .split("\n")
  .filter((line) => line.startsWith("+") && !line.startsWith("+++"));

const debugHits = added.filter((line) =>
  /\b(console\.log|debugger|print\()\b/.test(line)
);

console.log(
  JSON.stringify(
    { addedLines: added.length, debugHits: debugHits.length, maxLines },
    null,
    2
  )
);

if (added.length > maxLines) {
  console.error(`Diff exceeded budget: ${added.length} > ${maxLines}`);
  process.exit(1);
}