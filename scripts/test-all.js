/**
 * Root test runner for all FSD practical experiments.
 *
 * Usage:
 *   node scripts/test-all.js              # Runs Experiments 1-6, 8, and 9
 *   node scripts/test-all.js --core-only  # Runs Experiments 1-6 (no MongoDB required)
 */

const { spawnSync } = require("node:child_process");
const path = require("node:path");

const coreOnly = process.argv.includes("--core-only");
const rootDir = path.join(__dirname, "..");

const experiments = [
  { name: "Experiment-01-Node-Events", needsDb: false },
  { name: "Experiment-02-File-System", needsDb: false },
  { name: "Experiment-03-HTTP-Server", needsDb: false },
  { name: "Experiment-04-GraphQL", needsDb: false },
  { name: "Experiment-05-HTTP-Routes", needsDb: false },
  { name: "Experiment-06-Express-HTML", needsDb: false },
  { name: "Experiment-08-MongoDB-CRUD", needsDb: true },
  { name: "Experiment-09-Student-REST-API", needsDb: true },
];

const selected = coreOnly ? experiments.filter((e) => !e.needsDb) : experiments;
const results = [];

for (const exp of selected) {
  const cwd = path.join(rootDir, exp.name);
  console.log(`\n=== Testing ${exp.name} ===`);
  const run = spawnSync("node", ["--test"], { cwd, stdio: "inherit" });
  const passed = run.status === 0;
  results.push({ name: exp.name, passed, code: run.status });
}

console.log("\n=== TEST SUMMARY ===");
for (const r of results) {
  const label = r.passed ? "PASS" : "FAIL";
  console.log(`[${label}] ${r.name}`);
}

const failed = results.filter((r) => !r.passed);
if (failed.length > 0) {
  console.error(`\n${failed.length} experiment suite(s) failed.`);
  process.exit(1);
}

console.log(`\nAll ${results.length} experiment suite(s) passed!`);
