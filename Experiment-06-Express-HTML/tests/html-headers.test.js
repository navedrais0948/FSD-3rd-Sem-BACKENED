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

test("Experiment 6 sets X-Content-Type-Options on HTML and 404 responses", async () => {
  const server = app.listen(0, "127.0.0.1");
  await new Promise((r) => server.once("listening", r));
  const port = server.address().port;
  try {
    const ok = await get(port, "/about");
    assert.equal(ok.status, 200);
    assert.equal(ok.headers["x-content-type-options"], "nosniff");

    const nf = await get(port, "/missing-page");
    assert.equal(nf.status, 404);
    assert.equal(nf.headers["x-content-type-options"], "nosniff");
  } finally {
    await new Promise((r) => server.close(r));
  }
});
