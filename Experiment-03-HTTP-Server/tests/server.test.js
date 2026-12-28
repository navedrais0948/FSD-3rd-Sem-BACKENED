const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const { spawn } = require("node:child_process");
const path = require("node:path");

function get(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let body = "";
      res.on("data", (c) => (body += c));
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body }));
    }).on("error", reject);
  });
}

test("HTTP server responds with Hello World and 404 for unknown routes", async () => {
  const proc = spawn("node", [path.join(__dirname, "..", "server.js")], {
    env: { ...process.env, PORT: "3913" },
  });
  await new Promise((r) => setTimeout(r, 400));
  try {
    const ok = await get("http://127.0.0.1:3913/");
    assert.equal(ok.status, 200);
    assert.equal(ok.headers["content-type"], "text/plain; charset=utf-8");
    assert.equal(ok.body.trim(), "Hello World");

    const notFound = await get("http://127.0.0.1:3913/unknown");
    assert.equal(notFound.status, 404);
  } finally {
    proc.kill();
  }
});
