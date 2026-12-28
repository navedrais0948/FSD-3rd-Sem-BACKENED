const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const { createNotesApp } = require("../server");

function get(port, urlPath) {
  return new Promise((resolve, reject) => {
    http.get({ hostname: "127.0.0.1", port, path: urlPath }, (res) => {
      let body = "";
      res.on("data", (c) => (body += c));
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body }));
    }).on("error", reject);
  });
}

test("Notes Portal preview endpoint and traversal defenses work strictly", async () => {
  const app = createNotesApp();
  const server = app.listen(0, "127.0.0.1");
  await new Promise((r) => server.once("listening", r));
  const port = server.address().port;

  try {
    const preview = await get(port, "/api/notes/fsd-overview.txt");
    assert.equal(preview.status, 200);
    assert.equal(preview.headers["x-content-type-options"], "nosniff");
    const json = JSON.parse(preview.body);
    assert.equal(json.file, "fsd-overview.txt");
    assert.match(json.content, /MERN stack/);

    assert.equal((await get(port, "/api/notes/missing.txt")).status, 404);
    assert.equal((await get(port, "/api/notes/..%2Fserver.js")).status, 400);
    assert.equal((await get(port, "/download/..%5Cpackage.json")).status, 400);
  } finally {
    await new Promise((r) => server.close(r));
  }
});
