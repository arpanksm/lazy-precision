import { execSync } from "node:child_process";

const cmd = process.argv[2];
if (!cmd) {
  console.error('Usage: node verify-suite.mjs "<narrow-test-or-lint-command>"');
  process.exit(1);
}

execSync(cmd, { stdio: "inherit" });