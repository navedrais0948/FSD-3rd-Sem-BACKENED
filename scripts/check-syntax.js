/**
 * Root syntax & JSON validator.
 * Checks every .js file with `node --check` and parses every .json file
 * (excluding node_modules and package-lock.json).
 */

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const rootDir = path.join(__dirname, "..");
const ignoredDirs = new Set(["node_modules", ".git", "sandbox", "dist", "build"]);

function walk(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignoredDirs.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(full));
    } else {
      files.push(full);
    }
  }
  return files;
}

const allFiles = walk(rootDir);
let errors = 0;

for (const file of allFiles) {
  const rel = path.relative(rootDir, file);
  if (file.endsWith(".js")) {
    const check = spawnSync("node", ["--check", file], { stdio: "pipe", encoding: "utf8" });
    if (check.status !== 0) {
      console.error(`[JS FAIL] ${rel}: ${check.stderr.trim()}`);
      errors++;
    }
  } else if (file.endsWith(".json") && !file.endsWith("package-lock.json")) {
    try {
      JSON.parse(fs.readFileSync(file, "utf8"));
    } catch (err) {
      console.error(`[JSON FAIL] ${rel}: ${err.message}`);
      errors++;
    }
  }
}

if (errors > 0) {
  console.error(`\nFound ${errors} syntax/JSON error(s).`);
  process.exit(1);
}

console.log(`Syntax and JSON checks passed across ${allFiles.length} project files.`);
