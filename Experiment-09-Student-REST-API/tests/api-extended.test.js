const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const mongoose = require("mongoose");
const app = require("../server");
const connectDB = require("../config/db");

function request(port, method, urlPath, body) {
  return new Promise((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : null;
    const headers = payload
      ? { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(payload) }
      : {};
    const req = http.request({ hostname: "127.0.0.1", port, method, path: urlPath, headers }, (res) => {
      let data = "";
      res.on("data", (c) => (data += c));
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body: data }));
    });
    req.on("error", reject);
    if (payload) req.write(payload);
    req.end();
  });
}

test("REST API serves /health, /openapi.yaml, query filters, and input validation", async () => {
  await connectDB();
  const server = app.listen(0, "127.0.0.1");
  await new Promise((r) => server.once("listening", r));
  const port = server.address().port;
  let createdId = null;

  try {
    const health = await request(port, "GET", "/health");
    assert.equal(health.status, 200);
    assert.equal(JSON.parse(health.body).database, "connected");

    const spec = await request(port, "GET", "/openapi.yaml");
    assert.equal(spec.status, 200);
    assert.match(spec.body, /openapi: 3\.0\.3/);

    const badAge = await request(port, "POST", "/students", { name: "Young", age: 200, course: "CSE" });
    assert.equal(badAge.status, 400);

    const badMinAge = await request(port, "GET", "/students?minAge=abc");
    assert.equal(badMinAge.status, 400);

    const createRes = await request(port, "POST", "/students", {
      name: "Filter Test Student",
      age: 25,
      course: "B.Tech AI",
    });
    assert.equal(createRes.status, 201);
    createdId = JSON.parse(createRes.body).data._id;

    const filterRes = await request(port, "GET", "/students?course=b.tech%20ai&minAge=24&maxAge=26");
    assert.equal(filterRes.status, 200);
    const list = JSON.parse(filterRes.body);
    assert.ok(list.data.some((s) => s._id === createdId));
  } finally {
    if (createdId) {
      await request(port, "DELETE", `/students/${createdId}`);
    }
    await new Promise((r) => server.close(r));
    await mongoose.disconnect();
  }
});
