const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { createAppServer } = require("../server");

function request(port, method, urlPath) {
  return new Promise((resolve, reject) => {
    const req = http.request({ hostname: "127.0.0.1", port, method, path: urlPath }, (res) => {
      let data = "";
      res.on("data", (c) => (data += c));
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body: data }));
    });
    req.on("error", reject);
    req.end();
  });
}

test("Student Records sets security headers, serves /health, and handles edge cases", async () => {
  const tempFile = path.join(os.tmpdir(), `students-edge-${Date.now()}.json`);
  const server = createAppServer(tempFile);
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const port = server.address().port;

  try {
    const health = await request(port, "GET", "/health");
    assert.equal(health.status, 200);
    assert.equal(health.headers["x-content-type-options"], "nosniff");
    assert.equal(health.headers["x-frame-options"], "DENY");
    assert.equal(JSON.parse(health.body).status, "ok");

    const delMissing = await request(port, "GET", "/delete?rollNumber=DOESNOTEXIST");
    assert.equal(delMissing.status, 404);

    const delEmpty = await request(port, "GET", "/delete");
    assert.equal(delEmpty.status, 400);

    // Corrupted JSON file returns 500 instead of crashing server process
    fs.writeFileSync(tempFile, "{corrupted json", "utf8");
    const corrupt = await request(port, "GET", "/api/students");
    assert.equal(corrupt.status, 500);
  } finally {
    await new Promise((r) => server.close(r));
    fs.rmSync(tempFile, { force: true });
  }
});
