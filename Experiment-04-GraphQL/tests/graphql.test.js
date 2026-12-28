const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const app = require("../server");

function request(port, method, urlPath, body) {
  return new Promise((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : null;
    const headers = payload
      ? { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(payload) }
      : {};
    const req = http.request({ hostname: "127.0.0.1", port, method, path: urlPath, headers }, (res) => {
      let data = "";
      res.on("data", (c) => (data += c));
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body: data }));
    });
    req.on("error", reject);
    if (payload) req.write(payload);
    req.end();
  });
}

test("GraphQL API serves tester and handles queries and mutations", async () => {
  const server = app.listen(0, "127.0.0.1");
  await new Promise((r) => server.once("listening", r));
  const port = server.address().port;
  try {
    const tester = await request(port, "GET", "/");
    assert.equal(tester.status, 200);
    assert.match(tester.body, /GraphQL API Tester/);

    const listRes = await request(port, "POST", "/graphql", {
      query: "{ students { id name age course } }",
    });
    const listData = JSON.parse(listRes.body);
    assert.equal(listRes.status, 200);
    assert.equal(listData.data.students.length, 4);

    const addRes = await request(port, "POST", "/graphql", {
      query: 'mutation { addStudent(input: { name: "Test User", age: 21, course: "B.Tech CSE" }) { id name } }',
    });
    const added = JSON.parse(addRes.body).data.addStudent;
    assert.equal(added.name, "Test User");

    const updRes = await request(port, "POST", "/graphql", {
      query: `mutation { updateStudentAge(id: "${added.id}", age: 22) { id age } }`,
    });
    assert.equal(JSON.parse(updRes.body).data.updateStudentAge.age, 22);

    const delRes = await request(port, "POST", "/graphql", {
      query: `mutation { deleteStudent(id: "${added.id}") }`,
    });
    assert.equal(JSON.parse(delRes.body).data.deleteStudent, true);
  } finally {
    await new Promise((r) => server.close(r));
  }
});
