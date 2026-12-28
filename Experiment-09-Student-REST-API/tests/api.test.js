const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const mongoose = require("mongoose");
const app = require("../server");
const connectDB = require("../config/db");
const Student = require("../models/student");

function request(port, method, urlPath, body) {
  return new Promise((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : null;
    const headers = payload
      ? { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(payload) }
      : {};
    const req = http.request({ hostname: "127.0.0.1", port, method, path: urlPath, headers }, (res) => {
      let data = "";
      res.on("data", (c) => (data += c));
      res.on("end", () => resolve({ status: res.statusCode, body: data }));
    });
    req.on("error", reject);
    if (payload) req.write(payload);
    req.end();
  });
}

test("Mongoose Student schema validates required and formatted fields", () => {
  const invalid = new Student({ name: "A", age: 200, email: "bad-email" });
  const err = invalid.validateSync();
  assert.ok(err.errors.name);
  assert.ok(err.errors.age);
  assert.ok(err.errors.course);
  assert.ok(err.errors.email);
});

test("REST API performs CRUD and error handling against live MongoDB", async () => {
  await connectDB();
  const server = app.listen(0, "127.0.0.1");
  await new Promise((r) => server.once("listening", r));
  const port = server.address().port;
  try {
    assert.equal((await request(port, "GET", "/")).status, 200);
    assert.equal((await request(port, "POST", "/students", { name: "OnlyName" })).status, 400);
    assert.equal((await request(port, "GET", "/students/invalid-id")).status, 400);

    const createRes = await request(port, "POST", "/students", {
      name: "Automated Test Student",
      age: 20,
      course: "B.Tech CSE",
      email: "autotest.student@example.edu",
    });
    assert.equal(createRes.status, 201);
    const id = JSON.parse(createRes.body).data._id;

    const dupRes = await request(port, "POST", "/students", {
      name: "Duplicate",
      age: 21,
      course: "B.Tech IT",
      email: "autotest.student@example.edu",
    });
    assert.equal(dupRes.status, 409);

    const listRes = await request(port, "GET", "/students");
    assert.equal(listRes.status, 200);
    assert.ok(JSON.parse(listRes.body).data.some((s) => s._id === id));

    const updRes = await request(port, "PUT", `/students/${id}`, { age: 22 });
    assert.equal(updRes.status, 200);
    assert.equal(JSON.parse(updRes.body).data.age, 22);

    assert.equal((await request(port, "DELETE", `/students/${id}`)).status, 200);
    assert.equal((await request(port, "GET", `/students/${id}`)).status, 404);
  } finally {
    await new Promise((r) => server.close(r));
    await mongoose.disconnect();
  }
});
