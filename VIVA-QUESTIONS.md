# Viva Questions & Quick Revision (All 15 Practicals)

## Node.js Core (Experiments 1–3, 5 & Assignment 1)
1. **Difference between `.on()` and `.once()` in `EventEmitter`?**
   `.on()` invokes the listener on every emit; `.once()` invokes it only once and automatically unregisters it.
2. **What is the priority order of `process.nextTick`, `Promise.then`, `setTimeout(0)`, and `setImmediate`?**
   Sync code → `process.nextTick` → `Promise.then` microtasks → event loop phases. Inside an I/O callback, `setImmediate` always executes before `setTimeout(0)`.
3. **Why use `fs.promises` with `async/await` instead of `fs.readFileSync`?**
   Async operations avoid blocking the single-threaded Node.js event loop, allowing other requests to proceed concurrently.
4. **Why escape HTML before rendering user input?**
   To prevent Cross-Site Scripting (XSS) attacks where `<script>` or HTML attributes execute in visitors' browsers.

## Express, GraphQL & REST APIs (Experiments 4, 6, 9 & Assignments 2–5)
5. **Why does Experiment 4 use `graphql-http` instead of `express-graphql`?**
   `express-graphql` is deprecated; `graphql-http` is the officially maintained GraphQL-over-HTTP middleware.
6. **Key difference between GraphQL and REST?**
   REST exposes multiple resource endpoints with fixed responses; GraphQL exposes one `/graphql` endpoint where clients select exact fields via Queries and Mutations.
7. **Common HTTP status codes used in our APIs?**
   `200 OK`, `201 Created`, `303 See Other`, `400 Bad Request`, `404 Not Found`, `405 Method Not Allowed`, `409 Conflict`, `500 Internal Server Error`.
8. **How does Assignment 5 prevent path traversal attacks?**
   It checks a strict `.txt` allowlist regex, verifies `path.basename(file) === file`, and confirms the resolved absolute path starts with `notesDir + path.sep`.

## MongoDB & Mongoose (Experiments 7–9)
9. **What does `$set` do in MongoDB `updateOne()`?**
   Updates only the specified fields without overwriting the rest of the document.
10. **Why is `email` marked `sparse: true` with `unique: true` in Experiment 9?**
    It enforces uniqueness on students who provide an email while allowing multiple documents without an `email` field.
11. **Why use `path.join(__dirname, ...)` for static files?**
    It builds valid paths on both Windows (`\`) and Linux/macOS (`/`) regardless of the terminal's current working directory.

## Git, CI & Testing (Experiment 10 & Root Tooling)
12. **Why commit `.env.example` but ignore `.env`?**
    `.env.example` documents required variable names safely without exposing real database passwords or tokens.
13. **What does `node --test` provide?**
    Node.js's built-in test runner, letting us write unit and integration tests without installing Jest or Mocha.
