/**
 * Experiment 4: GraphQL API using Node.js, Express, and graphql-http
 *
 * Endpoints:
 * - GET  /         -> Built-in offline GraphQL test page (no CDN needed)
 * - ALL  /graphql  -> GraphQL API endpoint (POST recommended for queries/mutations)
 *
 * Note: We use `graphql-http` because the older `express-graphql` package is
 * deprecated and incompatible with newer versions of `graphql`.
 */

const express = require("express");
const { createHandler } = require("graphql-http/lib/use/express");
const { schema, rootValue } = require("./schema");

const app = express();
const PORT = process.env.PORT || 4000;

// Parse JSON request bodies for GraphQL POST requests
app.use(express.json());

// Mount the GraphQL handler at /graphql
app.all(
  "/graphql",
  createHandler({
    schema,
    rootValue,
  })
);

// Serve a lightweight built-in HTML test client at /
app.get("/", (req, res) => {
  res.type("html").send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Experiment 4 - GraphQL API Tester</title>
  <style>
    body { font-family: Arial, sans-serif; max-width: 820px; margin: 2rem auto; padding: 0 1rem; color: #1f2937; }
    h1 { color: #1d4ed8; }
    textarea { width: 100%; height: 180px; font-family: monospace; font-size: 14px; padding: 0.75rem; box-sizing: border-box; }
    .buttons { display: flex; flex-wrap: wrap; gap: 0.5rem; margin: 0.75rem 0; }
    button { padding: 0.5rem 0.9rem; cursor: pointer; border: 1px solid #cbd5e1; background: #f8fafc; border-radius: 4px; }
    button.primary { background: #1d4ed8; color: white; border-color: #1d4ed8; font-weight: bold; }
    pre { background: #0f172a; color: #e2e8f0; padding: 1rem; border-radius: 6px; overflow-x: auto; min-height: 120px; }
  </style>
</head>
<body>
  <h1>Experiment 4: GraphQL API Tester</h1>
  <p>Endpoint: <code>POST /graphql</code></p>
  <div class="buttons">
    <button onclick="setQuery(queries.list)">Query: All Students</button>
    <button onclick="setQuery(queries.one)">Query: Student #1</button>
    <button onclick="setQuery(queries.add)">Mutation: Add Student</button>
    <button onclick="setQuery(queries.update)">Mutation: Update Age</button>
    <button onclick="setQuery(queries.remove)">Mutation: Delete Student</button>
    <button onclick="setQuery(queries.byCourse, '{\\n  &quot;course&quot;: &quot;B.Tech CSE&quot;\\n}')">Query with Variables</button>
  </div>
  <textarea id="queryInput"></textarea>
  <label for="varsInput" style="display:block;margin-top:0.5rem;font-weight:bold;">Variables (JSON, optional)</label>
  <textarea id="varsInput" style="height:80px;"></textarea>
  <div class="buttons">
    <button class="primary" onclick="runQuery()">Run Query</button>
  </div>
  <h3>Response</h3>
  <pre id="output">Click "Run Query" to send a request to /graphql</pre>
  <script>
    const queries = {
      list: \`query {\\n  students {\\n    id\\n    name\\n    age\\n    course\\n  }\\n}\`,
      one: \`query {\\n  student(id: "1") {\\n    id\\n    name\\n    age\\n    course\\n  }\\n}\`,
      byCourse: \`query ($course: String!) {\\n  studentsByCourse(course: $course) {\\n    id\\n    name\\n    age\\n  }\\n}\`,
      add: \`mutation {\\n  addStudent(input: { name: "Karan Joshi", age: 21, course: "B.Tech CSE" }) {\\n    id\\n    name\\n    age\\n    course\\n  }\\n}\`,
      update: \`mutation {\\n  updateStudentAge(id: "1", age: 23) {\\n    id\\n    name\\n    age\\n    course\\n  }\\n}\`,
      remove: \`mutation {\\n  deleteStudent(id: "4")\\n}\`
    };
    const queryInput = document.getElementById("queryInput");
    const varsInput = document.getElementById("varsInput");
    const output = document.getElementById("output");
    function setQuery(q, v = "") { queryInput.value = q; varsInput.value = v; }
    setQuery(queries.list);
    async function runQuery() {
      output.textContent = "Loading...";
      try {
        const body = { query: queryInput.value };
        if (varsInput.value.trim()) {
          body.variables = JSON.parse(varsInput.value);
        }
        const res = await fetch("/graphql", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body)
        });
        const data = await res.json();
        output.textContent = JSON.stringify(data, null, 2);
      } catch (err) {
        output.textContent = "Error: " + err.message;
      }
    }
  </script>
</body>
</html>`);
});

// Start the server only when executed directly (allows importing app for tests)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`GraphQL API running at http://localhost:${PORT}/graphql`);
    console.log(`Browser test client available at http://localhost:${PORT}/`);
    console.log("Press Ctrl+C to stop the server.");
  });
}

module.exports = app;
