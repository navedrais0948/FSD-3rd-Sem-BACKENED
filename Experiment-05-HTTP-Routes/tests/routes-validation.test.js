const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const server = require("../server");

function request(port, method, urlPath, rawBody) {
  return new Promise((resolve, reject) => {
    const headers = rawBody
      ? { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(rawBody) }
      : {};
    const req = http.request({ hostname: "127.0.0.1", port, method, path: urlPath, headers }, (res) => {
      let data = "";
      res.on("data", (c) => (data += c));
      res.on("end", () => resolve({ status: res.statusCode, body: JSON.parse(data) }));
    });
    req.on("error", reject);
    if (rawBody) req.write(rawBody);
    req.end();
  });
}

test("HTTP routes support ?course= filtering and reject invalid age/JSON", async () => {
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const port = server.address().port;
  try {
    const filtered = await request(port, "GET", "/students?course=b.tech%20cse");
    assert.equal(filtered.status, 200);
    assert.equal(filtered.body.count, 1);
    assert.equal(filtered.body.data[0].name, "Aarav Sharma");

    const badJson = await request(port, "POST", "/students", "{not-json");
    assert.equal(badJson.status, 400);

    const badAge = await request(port, "POST", "/students", JSON.stringify({ name: "X", age: 200, course: "CSE" }));
    assert.equal(badAge.status, 400);
    assert.match(badAge.body.error, /between 1 and 120/);
  } finally {
    await new Promise((r) => server.close(r));
  }
});
