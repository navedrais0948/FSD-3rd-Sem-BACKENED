const test = require("node:test");
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const path = require("node:path");

test("verify-connection.js exits non-zero cleanly when port is closed", () => {
  const script = path.join(__dirname, "..", "verify-connection.js");
  const res = spawnSync("node", [script], {
    encoding: "utf8",
    env: { ...process.env, MONGO_HOST: "127.0.0.1", MONGO_PORT: "59999" },
  });
  assert.equal(res.status, 1);
  assert.match(res.stderr, /\[FAIL\]/);
});
