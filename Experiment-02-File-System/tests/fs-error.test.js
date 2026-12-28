const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { runFileSystemCRUD } = require("../fs-crud");

test("runFileSystemCRUD cleans up even when sandbox already holds extra files", async () => {
  const tempSandbox = path.join(os.tmpdir(), `fsd-exp2-test-${Date.now()}`);
  fs.mkdirSync(tempSandbox, { recursive: true });
  fs.writeFileSync(path.join(tempSandbox, "leftover.txt"), "temp", "utf8");

  await runFileSystemCRUD(tempSandbox);
  assert.equal(fs.existsSync(tempSandbox), false);
});
