const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const app = require("../server");

function get(port, urlPath) {
  return new Promise((resolve, reject) => {
    http.get({ hostname: "127.0.0.1", port, path: urlPath }, (res) => {
      let body = "";
      res.on("data", (c) => (body += c));
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body }));
    }).on("error", reject);
  });
}

test("Express HTML server serves /, /about, /contact and escapes 404 paths", async () => {
  const server = app.listen(0, "127.0.0.1");
  await new Promise((r) => server.once("listening", r));
  const port = server.address().port;
  try {
    for (const [route, text] of [
      ["/", "Welcome to the Home Page"],
      ["/about", "About This Practical"],
      ["/contact", "Contact Information"],
    ]) {
      const res = await get(port, route);
      assert.equal(res.status, 200);
      assert.match(res.headers["content-type"], /text\/html/);
      assert.ok(res.body.includes(text));
    }

    const health = await get(port, "/health");
    assert.equal(health.status, 200);
    assert.equal(JSON.parse(health.body).status, "ok");

    const notFound = await get(port, "/missing");
    assert.equal(notFound.status, 404);
    assert.match(notFound.body, /404 - Page Not Found/);
    assert.match(notFound.body, /\/missing/);

    const xss = await get(port, "/<script>alert(1)</script>");
    assert.equal(xss.status, 404);
    assert.equal(xss.body.includes("<script>"), false);
  } finally {
    await new Promise((r) => server.close(r));
  }
});
