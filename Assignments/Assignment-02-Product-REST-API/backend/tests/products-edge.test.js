const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const app = require("../server");
const { resetProducts } = require("../models/productModel");

function request(port, method, urlPath, body) {
  return new Promise((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : null;
    const headers = payload
      ? { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(payload) }
      : {};
    const req = http.request({ hostname: "127.0.0.1", port, method, path: urlPath, headers }, (res) => {
      let data = "";
      res.on("data", (c) => (data += c));
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body: JSON.parse(data) }));
    });
    req.on("error", reject);
    if (payload) req.write(payload);
    req.end();
  });
}

test("Product API supports filtering, sorting, security headers and empty PUT check", async () => {
  resetProducts();
  const server = app.listen(0, "127.0.0.1");
  await new Promise((r) => server.once("listening", r));
  const port = server.address().port;

  try {
    const byCat = await request(port, "GET", "/api/products?category=books");
    assert.equal(byCat.status, 200);
    assert.equal(byCat.headers["x-content-type-options"], "nosniff");
    assert.equal(byCat.body.count, 1);

    const bySearch = await request(port, "GET", "/api/products?search=keyboard");
    assert.equal(bySearch.status, 200);
    assert.equal(bySearch.body.count, 1);

    const sorted = await request(port, "GET", "/api/products?sortBy=price");
    assert.equal(sorted.status, 200);
    assert.ok(sorted.body.data[0].price <= sorted.body.data[1].price);

    const emptyPut = await request(port, "PUT", "/api/products/1", {});
    assert.equal(emptyPut.status, 400);
  } finally {
    resetProducts();
    await new Promise((r) => server.close(r));
  }
});
