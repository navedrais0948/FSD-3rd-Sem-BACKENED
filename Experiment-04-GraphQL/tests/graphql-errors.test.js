const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const app = require("../server");
const { resetStudentsData } = require("../schema");

function postGraphQL(port, body) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify(body);
    const req = http.request(
      {
        hostname: "127.0.0.1",
        port,
        method: "POST",
        path: "/graphql",
        headers: { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(payload) },
      },
      (res) => {
        let data = "";
        res.on("data", (c) => (data += c));
        res.on("end", () => resolve({ status: res.statusCode, body: JSON.parse(data) }));
      }
    );
    req.on("error", reject);
    req.write(payload);
    req.end();
  });
}

test("GraphQL supports variables and rejects invalid mutation inputs", async () => {
  resetStudentsData();
  const server = app.listen(0, "127.0.0.1");
  await new Promise((r) => server.once("listening", r));
  const port = server.address().port;
  try {
    const byCourse = await postGraphQL(port, {
      query: "query ($course: String!) { studentsByCourse(course: $course) { id name } }",
      variables: { course: "B.Tech CSE" },
    });
    assert.equal(byCourse.body.data.studentsByCourse.length, 2);

    const badAge = await postGraphQL(port, {
      query: 'mutation { addStudent(input: { name: "Bad", age: 150, course: "CSE" }) { id } }',
    });
    assert.ok(badAge.body.errors && badAge.body.errors.length > 0);
    assert.match(badAge.body.errors[0].message, /Age must be between 1 and 120/);

    const notFound = await postGraphQL(port, {
      query: 'mutation { updateStudentAge(id: "999", age: 21) { id } }',
    });
    assert.ok(notFound.body.errors && notFound.body.errors.length > 0);
    assert.match(notFound.body.errors[0].message, /not found/);
  } finally {
    resetStudentsData();
    await new Promise((r) => server.close(r));
  }
});
