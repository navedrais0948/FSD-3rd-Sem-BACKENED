const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const server = require("../server");

function get(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let body = "";
      res.on("data", (c) => (body += c));
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body }));
    }).on("error", reject);
  });
}

test("HTTP server serves /, /health, headers, and 404 for unknown routes", async () => {
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const port = server.address().port;
  try {
    const ok = await get(`http://127.0.0.1:${port}/`);
    assert.equal(ok.status, 200);
    assert.equal(ok.headers["content-type"], "text/plain; charset=utf-8");
    assert.equal(ok.headers["x-powered-by"], "Node.js HTTP Module");
    assert.equal(Number(ok.headers["content-length"]), Buffer.byteLength(ok.body));
    assert.equal(ok.body.trim(), "Hello World");

    const health = await get(`http://127.0.0.1:${port}/health`);
    assert.equal(health.status, 200);
    assert.equal(health.headers["content-type"], "application/json; charset=utf-8");
    assert.equal(JSON.parse(health.body).status, "ok");

    const notFound = await get(`http://127.0.0.1:${port}/unknown`);
    assert.equal(notFound.status, 404);
  } finally {
    await new Promise((r) => server.close(r));
  }
});
