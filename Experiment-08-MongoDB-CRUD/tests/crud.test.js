const test = require("node:test");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const path = require("node:path");

test("MongoDB CRUD script runs all 4 operations against studentDB.students", () => {
  const output = execFileSync("node", [path.join(__dirname, "..", "crud.js")], { encoding: "utf8" });
  assert.match(output, /\[1\. INSERT\] Inserted 5 student records/);
  assert.match(output, /\[2\. FIND\] Students older than 20:/);
  assert.match(output, /\[3\. UPDATE\] Matched: 1, Modified: 1/);
  assert.match(output, /\[4\. DELETE\] Deleted count: 1/);
  assert.match(output, /Total documents in studentDB\.students: 4/);
});
