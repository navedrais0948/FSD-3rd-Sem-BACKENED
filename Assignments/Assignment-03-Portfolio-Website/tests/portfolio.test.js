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

test("Portfolio Website serves HTML sections, CSS, /health, and 404 fallback", async () => {
  const server = app.listen(0, "127.0.0.1");
  await new Promise((r) => server.once("listening", r));
  const port = server.address().port;

  try {
    const home = await get(port, "/");
    assert.equal(home.status, 200);
    assert.match(home.headers["content-type"], /text\/html/);
    for (const id of ['id="home"', 'id="about"', 'id="skills"', 'id="projects"', 'id="contact"']) {
      assert.ok(home.body.includes(id), `Missing section ${id}`);
    }

    const css = await get(port, "/styles.css");
    assert.equal(css.status, 200);
    assert.match(css.headers["content-type"], /text\/css/);

    const health = await get(port, "/health");
    assert.equal(health.status, 200);
    assert.equal(JSON.parse(health.body).status, "ok");

    const notFound = await get(port, "/nonexistent");
    assert.equal(notFound.status, 404);
  } finally {
    await new Promise((r) => server.close(r));
  }
});
