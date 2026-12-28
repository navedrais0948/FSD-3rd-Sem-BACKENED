const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const server = require("../server");

function request(port, method, urlPath) {
  return new Promise((resolve, reject) => {
    const req = http.request({ hostname: "127.0.0.1", port, method, path: urlPath }, (res) => {
      let body = "";
      res.on("data", (c) => (body += c));
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body }));
    });
    req.on("error", reject);
    req.end();
  });
}

test("Experiment 3 returns 404 with plain-text headers for unsupported POST on /", async () => {
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const port = server.address().port;
  try {
    const res = await request(port, "POST", "/");
    assert.equal(res.status, 404);
    assert.equal(res.headers["content-type"], "text/plain; charset=utf-8");
    assert.equal(Number(res.headers["content-length"]), Buffer.byteLength(res.body));
  } finally {
    await new Promise((r) => server.close(r));
  }
});
