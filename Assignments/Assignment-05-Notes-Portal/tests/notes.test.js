const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const { createNotesApp, resolveSafeNotePath } = require("../server");

function get(port, urlPath) {
  return new Promise((resolve, reject) => {
    http.get({ hostname: "127.0.0.1", port, path: urlPath }, (res) => {
      let body = "";
      res.on("data", (c) => (body += c));
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body }));
    }).on("error", reject);
  });
}

test("resolveSafeNotePath blocks path traversal and non-txt filenames", () => {
  assert.equal(resolveSafeNotePath("../package.json"), null);
  assert.equal(resolveSafeNotePath("..\\server.js"), null);
  assert.equal(resolveSafeNotePath("secret.js"), null);
  assert.equal(resolveSafeNotePath("sub/note.txt"), null);
  assert.ok(resolveSafeNotePath("fsd-overview.txt"));
});

test("Notes Portal lists notes, serves downloads, and rejects invalid/missing files", async () => {
  const app = createNotesApp();
  const server = app.listen(0, "127.0.0.1");
  await new Promise((r) => server.once("listening", r));
  const port = server.address().port;

  try {
    const home = await get(port, "/");
    assert.equal(home.status, 200);
    assert.match(home.body, /FSD Notes Portal/);

    const list = await get(port, "/api/notes");
    assert.equal(list.status, 200);
    const json = JSON.parse(list.body);
    assert.ok(json.count >= 3);
    assert.ok(json.data.some((n) => n.file === "fsd-overview.txt"));
    assert.ok(json.data.some((n) => n.file === "javascript-fundamentals.txt"));
    assert.ok(json.data.some((n) => n.file === "react-basics.txt"));

    const dl = await get(port, "/download/react-basics.txt");
    assert.equal(dl.status, 200);
    assert.match(dl.headers["content-disposition"], /attachment/);
    assert.match(dl.body, /React Basics/);

    const missing = await get(port, "/download/does-not-exist.txt");
    assert.equal(missing.status, 404);

    const traversal = await get(port, "/download/..%2Fpackage.json");
    assert.equal(traversal.status, 400);

    const wrongExt = await get(port, "/download/server.js");
    assert.equal(wrongExt.status, 400);
  } finally {
    await new Promise((r) => server.close(r));
  }
});
