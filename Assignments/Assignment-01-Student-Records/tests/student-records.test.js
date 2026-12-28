const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { createAppServer, escapeHtml } = require("../server");

function request(port, method, urlPath, body) {
  return new Promise((resolve, reject) => {
    const headers = body
      ? {
          "Content-Type": "application/x-www-form-urlencoded",
          "Content-Length": Buffer.byteLength(body),
        }
      : {};
    const req = http.request({ hostname: "127.0.0.1", port, method, path: urlPath, headers }, (res) => {
      let data = "";
      res.on("data", (c) => (data += c));
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body: data }));
    });
    req.on("error", reject);
    if (body) req.write(body);
    req.end();
  });
}

test("escapeHtml neutralizes HTML injection", () => {
  assert.equal(escapeHtml('<script>alert("x")</script>'), "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;");
});

test("Student Records supports add, duplicate rejection, search, XSS safety, and delete", async () => {
  const tempFile = path.join(os.tmpdir(), `students-test-${Date.now()}.json`);
  const server = createAppServer(tempFile);
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const port = server.address().port;

  try {
    // 1. Add valid student
    const addRes = await request(
      port,
      "POST",
      "/add",
      "rollNumber=CSE101&name=%3Cscript%3ERiya%3C%2Fscript%3E&course=B.Tech+CSE&semester=3&email=riya%40example.edu"
    );
    assert.equal(addRes.status, 303);

    // 2. Duplicate roll number -> 409
    const dupRes = await request(
      port,
      "POST",
      "/add",
      "rollNumber=CSE101&name=Another&course=B.Tech+IT&semester=3"
    );
    assert.equal(dupRes.status, 409);

    // 3. Invalid input -> 400
    const badRes = await request(port, "POST", "/add", "rollNumber=A&name=B&course=&semester=99");
    assert.equal(badRes.status, 400);

    // 4. Verify HTML escaping on rendered page
    const page = await request(port, "GET", "/?q=CSE101");
    assert.equal(page.status, 200);
    assert.equal(page.body.includes("<script>Riya</script>"), false);
    assert.ok(page.body.includes("&lt;script&gt;Riya&lt;/script&gt;"));

    // 5. Verify JSON API search by name
    const api = await request(port, "GET", "/api/students?q=riya");
    assert.equal(api.status, 200);
    assert.equal(JSON.parse(api.body).count, 1);

    // 6. Delete student
    const del = await request(port, "POST", "/delete", "rollNumber=CSE101");
    assert.equal(del.status, 303);

    // 7. Confirm deletion
    const afterDel = await request(port, "GET", "/api/students");
    assert.equal(JSON.parse(afterDel.body).count, 0);
  } finally {
    await new Promise((r) => server.close(r));
    fs.rmSync(tempFile, { force: true });
  }
});
