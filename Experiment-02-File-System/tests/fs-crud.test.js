const test = require("node:test");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const dir = path.join(__dirname, "..");

test("fs-crud.js runs all CRUD operations and cleans up sandbox", () => {
  const output = execFileSync("node", [path.join(dir, "fs-crud.js")], { encoding: "utf8" });
  assert.match(output, /\[1\. CREATE\]/);
  assert.match(output, /\[2\. WRITE\]/);
  assert.match(output, /\[3\. READ\]/);
  assert.match(output, /\[4\. APPEND\]/);
  assert.match(output, /\[5\. RENAME\]/);
  assert.match(output, /\[6\. DELETE\]/);
  assert.match(output, /All File System CRUD operations completed successfully!/);
  assert.equal(fs.existsSync(path.join(dir, "sandbox")), false);
});
