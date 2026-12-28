const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const server = require("../server");

function request(port, method, urlPath, body) {
  return new Promise((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : null;
    const headers = payload
      ? { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(payload) }
      : {};
    const req = http.request({ hostname: "127.0.0.1", port, method, path: urlPath, headers }, (res) => {
      let data = "";
      res.on("data", (c) => (data += c));
      res.on("end", () => resolve({ status: res.statusCode, body: data }));
    });
    req.on("error", reject);
    if (payload) req.write(payload);
    req.end();
  });
}

test("Pure Node HTTP routes support GET, POST, PUT, DELETE and status codes", async () => {
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const port = server.address().port;
  try {
    assert.equal((await request(port, "GET", "/")).status, 200);
    assert.equal(JSON.parse((await request(port, "GET", "/students")).body).count, 3);

    const created = await request(port, "POST", "/students", { name: "Test", age: 20, course: "CSE" });
    assert.equal(created.status, 201);
    const id = JSON.parse(created.body).data.id;

    assert.equal((await request(port, "POST", "/students", { name: "" })).status, 400);

    const updated = await request(port, "PUT", `/students/${id}`, { age: 22 });
    assert.equal(updated.status, 200);
    assert.equal(JSON.parse(updated.body).data.age, 22);

    assert.equal((await request(port, "DELETE", `/students/${id}`)).status, 200);
    assert.equal((await request(port, "GET", `/students/${id}`)).status, 404);
    assert.equal((await request(port, "PATCH", "/students")).status, 405);
  } finally {
    await new Promise((r) => server.close(r));
  }
});
