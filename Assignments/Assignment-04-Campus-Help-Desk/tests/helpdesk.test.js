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
      res.on("end", () => resolve({ status: res.statusCode, body: JSON.parse(data) }));
    });
    req.on("error", reject);
    if (payload) req.write(payload);
    req.end();
  });
}

test("Campus Help Desk supports async JSON CRUD and validation", async () => {
  const tempFile = path.join(os.tmpdir(), `helpdesk-test-${Date.now()}.json`);
  const app = createHelpDeskApp(tempFile);
  const server = app.listen(0, "127.0.0.1");
  await new Promise((r) => server.once("listening", r));
  const port = server.address().port;

  try {
    const empty = await request(port, "GET", "/api/requests");
    assert.equal(empty.status, 200);
    assert.equal(empty.body.count, 0);

    const invalid = await request(port, "POST", "/api/requests", { studentName: "A" });
    assert.equal(invalid.status, 400);

    const created = await request(port, "POST", "/api/requests", {
      studentName: "Riya Sharma",
      rollNumber: "cse2024010",
      category: "Library",
      description: "Need access to IEEE journals.",
    });
    assert.equal(created.status, 201);
    assert.equal(created.body.data.rollNumber, "CSE2024010");
    assert.equal(created.body.data.status, "Open");
    const id = created.body.data.id;

    const one = await request(port, "GET", `/api/requests/${id}`);
    assert.equal(one.status, 200);

    const badStatus = await request(port, "PUT", `/api/requests/${id}`, { status: "Invalid" });
    assert.equal(badStatus.status, 400);

    const updated = await request(port, "PUT", `/api/requests/${id}`, { status: "Resolved" });
    assert.equal(updated.status, 200);
    assert.equal(updated.body.data.status, "Resolved");

    const filtered = await request(port, "GET", "/api/requests?status=Resolved");
    assert.equal(filtered.body.count, 1);

    const del = await request(port, "DELETE", `/api/requests/${id}`);
    assert.equal(del.status, 200);
    assert.equal((await request(port, "GET", `/api/requests/${id}`)).status, 404);
  } finally {
    await new Promise((r) => server.close(r));
    fs.rmSync(tempFile, { force: true });
  }
});
