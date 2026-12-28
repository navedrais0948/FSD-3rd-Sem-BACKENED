const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const app = require("../server");
const { resetProducts } = require("../models/productModel");

function request(port, method, urlPath, body) {
  return new Promise((resolve, reject) => {
    const payload = typeof body === "string" ? body : body ? JSON.stringify(body) : null;
    const headers = payload
      ? { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(payload) }
      : {};
    const req = http.request({ hostname: "127.0.0.1", port, method, path: urlPath, headers }, (res) => {
      let data = "";
      res.on("data", (c) => (data += c));
      res.on("end", () => resolve({ status: res.statusCode, body: JSON.parse(data) }));
    });
    req.on("error", reject);
    if (payload) req.write(payload);
    req.end();
  });
}

test("Product REST API supports full CRUD and validation", async () => {
  resetProducts();
  const server = app.listen(0, "127.0.0.1");
  await new Promise((r) => server.once("listening", r));
  const port = server.address().port;

  try {
    const list = await request(port, "GET", "/api/products");
    assert.equal(list.status, 200);
    assert.equal(list.body.count, 3);

    const one = await request(port, "GET", "/api/products/1");
    assert.equal(one.status, 200);
    assert.equal(one.body.data.id, 1);

    assert.equal((await request(port, "GET", "/api/products/abc")).status, 400);
    assert.equal((await request(port, "GET", "/api/products/999")).status, 404);
    assert.equal((await request(port, "POST", "/api/products", "{bad-json")).status, 400);
    assert.equal((await request(port, "POST", "/api/products", { name: "X", price: -10 })).status, 400);

    const created = await request(port, "POST", "/api/products", {
      name: "USB-C Hub",
      category: "Accessories",
      price: 1599,
      stock: 10,
      description: "7-in-1 aluminum hub",
    });
    assert.equal(created.status, 201);
    const id = created.body.data.id;

    const updated = await request(port, "PUT", `/api/products/${id}`, { price: 1499, stock: 12 });
    assert.equal(updated.status, 200);
    assert.equal(updated.body.data.price, 1499);
    assert.equal(updated.body.data.stock, 12);

    const deleted = await request(port, "DELETE", `/api/products/${id}`);
    assert.equal(deleted.status, 200);
    assert.equal((await request(port, "GET", `/api/products/${id}`)).status, 404);
  } finally {
    resetProducts();
    await new Promise((r) => server.close(r));
  }
});
