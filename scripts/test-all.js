/**
 * Root test runner for all FSD practical experiments.
 *
 * Usage:
 *   node scripts/test-all.js              # Runs Experiments 1-6, 8, 9 & Assignments 1-5
 *   node scripts/test-all.js --core-only  # Runs non-DB suites (Experiments 1-6 & Assignments 1-5)
 */

const { spawnSync } = require("node:child_process");
const path = require("node:path");

const coreOnly = process.argv.includes("--core-only");
const rootDir = path.join(__dirname, "..");

const suites = [
  { name: "Experiment-01-Node-Events", needsDb: false },
  { name: "Experiment-02-File-System", needsDb: false },
  { name: "Experiment-03-HTTP-Server", needsDb: false },
  { name: "Experiment-04-GraphQL", needsDb: false },
  { name: "Experiment-05-HTTP-Routes", needsDb: false },
  { name: "Experiment-06-Express-HTML", needsDb: false },
  { name: "Experiment-08-MongoDB-CRUD", needsDb: true },
  { name: "Experiment-09-Student-REST-API", needsDb: true },
  { name: "Assignments/Assignment-01-Student-Records", needsDb: false },
  { name: "Assignments/Assignment-02-Product-REST-API/backend", needsDb: false },
  { name: "Assignments/Assignment-03-Portfolio-Website", needsDb: false },
  { name: "Assignments/Assignment-04-Campus-Help-Desk", needsDb: false },
  { name: "Assignments/Assignment-05-Notes-Portal", needsDb: false },
];

const selected = coreOnly ? suites.filter((e) => !e.needsDb) : suites;
const results = [];

for (const suite of selected) {
  const cwd = path.join(rootDir, suite.name);
  console.log(`\n=== Testing ${suite.name} ===`);
  const run = spawnSync("node", ["--test"], { cwd, stdio: "inherit" });
  const passed = run.status === 0;
  results.push({ name: suite.name, passed, code: run.status });
}

console.log("\n=== TEST SUMMARY ===");
for (const r of results) {
  const label = r.passed ? "PASS" : "FAIL";
  console.log(`[${label}] ${r.name}`);
}

const failed = results.filter((r) => !r.passed);
if (failed.length > 0) {
  console.error(`\n${failed.length} test suite(s) failed.`);
  process.exit(1);
}

console.log(`\nAll ${results.length} test suite(s) passed!`);
