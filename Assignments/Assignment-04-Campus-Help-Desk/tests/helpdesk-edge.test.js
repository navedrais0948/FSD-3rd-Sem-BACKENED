const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { createHelpDeskApp } = require("../server");

function request(port, method, urlPath, body) {
  return new Promise((resolve, reject) => {
    const payload = typeof body === "string" ? body : body ? JSON.stringify(body) : null;
    const headers = payload
      ? { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(payload) }
      : {};
    const req = http.request({ hostname: "127.0.0.1", port, method, path: urlPath, headers }, (res) => {
      let data = "";
      res.on("data", (c) => (data += c));
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body: JSON.parse(data) }));
    });
    req.on("error", reject);
    if (payload) req.write(payload);
    req.end();
  });
}

test("Help Desk supports /health, security headers, rollNumber filter and error cases", async () => {
  const tempFile = path.join(os.tmpdir(), `helpdesk-edge-${Date.now()}.json`);
  const app = createHelpDeskApp(tempFile);
  const server = app.listen(0, "127.0.0.1");
  await new Promise((r) => server.once("listening", r));
  const port = server.address().port;

  try {
    const health = await request(port, "GET", "/health");
    assert.equal(health.status, 200);
    assert.equal(health.headers["x-content-type-options"], "nosniff");

    const badJson = await request(port, "POST", "/api/requests", "{bad-json");
    assert.equal(badJson.status, 400);

    const badCat = await request(port, "POST", "/api/requests", {
      studentName: "Rohan",
      rollNumber: "CSE999",
      category: "InvalidCategory",
      description: "Testing invalid category error",
    });
    assert.equal(badCat.status, 400);

    await request(port, "POST", "/api/requests", {
      studentName: "Rohan",
      rollNumber: "CSE999",
      category: "Hostel",
      description: "Water cooler maintenance needed.",
    });

    const filtered = await request(port, "GET", "/api/requests?rollNumber=cse999");
    assert.equal(filtered.status, 200);
    assert.equal(filtered.body.count, 1);
    assert.equal(filtered.body.data[0].rollNumber, "CSE999");

    assert.equal((await request(port, "GET", "/api/requests/notanid")).status, 400);
  } finally {
    await new Promise((r) => server.close(r));
    fs.rmSync(tempFile, { force: true });
  }
});
