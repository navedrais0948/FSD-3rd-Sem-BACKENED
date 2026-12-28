const test = require("node:test");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const path = require("node:path");

const dir = path.join(__dirname, "..");

test("greet-exit.js emits greet twice and exit only once", () => {
  const output = execFileSync("node", [path.join(dir, "greet-exit.js")], { encoding: "utf8" });
  const greetMatches = output.match(/\[greet\]/g) || [];
  const exitMatches = output.match(/\[exit\] Application is shutting down/g) || [];
  assert.equal(greetMatches.length, 2);
  assert.equal(exitMatches.length, 1);
});

test("dom-events.js simulates add/dispatch/removeEventListener", () => {
  const output = execFileSync("node", [path.join(dir, "dom-events.js")], { encoding: "utf8" });
  assert.match(output, /\[change\] #student-name updated value -> "Riya Sharma"/);
  const clickMatches = output.match(/\[click\] #submit-btn clicked!/g) || [];
  const analyticsMatches = output.match(/\[analytics\]/g) || [];
  assert.equal(clickMatches.length, 2);
  assert.equal(analyticsMatches.length, 1);
});

test("event-loop.js orders sync, nextTick, Promise, and I/O setImmediate before setTimeout", () => {
  const output = execFileSync("node", [path.join(dir, "event-loop.js")], { encoding: "utf8" });
  assert.ok(output.indexOf("1. [Sync]") < output.indexOf("2. [Sync]"));
  assert.ok(output.indexOf("2. [Sync]") < output.indexOf("3. [process.nextTick]"));
  assert.ok(output.indexOf("3. [process.nextTick]") < output.indexOf("4. [Promise.then]"));
  assert.ok(output.indexOf("A. [I/O -> process.nextTick]") < output.indexOf("B. [I/O -> Promise.then]"));
  assert.ok(output.indexOf("B. [I/O -> Promise.then]") < output.indexOf("C. [I/O -> setImmediate]"));
  assert.ok(output.indexOf("C. [I/O -> setImmediate]") < output.indexOf("D. [I/O -> setTimeout 0ms]"));
});
