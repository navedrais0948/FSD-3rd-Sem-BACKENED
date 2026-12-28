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

test("Portfolio Website includes skip link, safe external links, and security headers", async () => {
  const server = app.listen(0, "127.0.0.1");
  await new Promise((r) => server.once("listening", r));
  const port = server.address().port;

  try {
    const home = await get(port, "/");
    assert.equal(home.status, 200);
    assert.equal(home.headers["x-content-type-options"], "nosniff");
    assert.equal(home.headers["referrer-policy"], "strict-origin-when-cross-origin");
    assert.ok(home.body.includes('class="skip-link"'));
    assert.ok(home.body.includes('id="main-content"'));
    assert.ok(home.body.includes('rel="noopener noreferrer"'));
  } finally {
    await new Promise((r) => server.close(r));
  }
});
