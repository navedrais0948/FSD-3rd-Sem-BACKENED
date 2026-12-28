# Experiment 5: HTTP Methods and Routes (Pure Node.js)

## Aim
To implement Node.js HTTP routes handling **`GET`**, **`POST`**, **`PUT`**, and **`DELETE`** methods with appropriate JSON responses, validation, and HTTP status codes.

## Theory
HTTP methods define the action performed on a resource:
- **`GET`** — Retrieve data (read-only, returns `200 OK` or `404 Not Found`).
- **`POST`** — Create a new resource (returns `201 Created` or `400 Bad Request`).
- **`PUT`** — Update an existing resource (returns `200 OK`, `400 Bad Request`, or `404 Not Found`).
- **`DELETE`** — Remove a resource (returns `200 OK` or `404 Not Found`).
- Unsupported HTTP methods on a valid route return **`405 Method Not Allowed`**.

Using Node.js's built-in `http` module demonstrates how routing, URL parsing (`new URL()`), and request body streaming (`req.on("data")` / `req.on("end")`) work before introducing Express.js.

## Procedure
1. Open a terminal inside `Experiment-05-HTTP-Routes/`.
2. Start the server (no external dependencies required):
   ```bash
   npm start
   # or
   node server.js
   ```
3. Server listens at `http://127.0.0.1:3001/`.
4. Test each method using Postman, Thunder Client, or `curl` (`curl.exe` on Windows PowerShell).

## Code
- [server.js](./server.js) — Pure Node.js HTTP router managing an in-memory `students` array.

### Test Examples (`curl`)
*(Use `curl.exe` instead of `curl` in Windows PowerShell.)*
```bash
# GET all students
curl.exe http://127.0.0.1:3001/students

# GET one student
curl.exe http://127.0.0.1:3001/students/1

# POST (create a student)
curl.exe -X POST http://127.0.0.1:3001/students -H "Content-Type: application/json" -d "{\"name\":\"Meera Nair\",\"age\":20,\"course\":\"B.Tech CSE\"}"

# PUT (update a student)
curl.exe -X PUT http://127.0.0.1:3001/students/1 -H "Content-Type: application/json" -d "{\"age\":23}"

# DELETE (delete a student)
curl.exe -X DELETE http://127.0.0.1:3001/students/2
```

## Output (Verified on Node.js v24.13.1)
```text
GET    /                       -> 200 | "Experiment 5: Node.js HTTP Methods & Routes API"
GET    /students               -> 200 | count: 3
POST   /students               -> 201 | created id: 4
POST   /students (invalid)     -> 400 | validation error
POST   /students (bad JSON)    -> 400 | invalid JSON error
PUT    /students/4             -> 200 | new age: 21
DELETE /students/2             -> 200 | "Student deleted successfully"
PATCH  /students               -> 405 | Method Not Allowed
GET    /students/999           -> 404 | Not Found
```

## Result
All four HTTP methods (`GET`, `POST`, `PUT`, `DELETE`) and error cases (`400`, `404`, `405`) worked properly using Node.js's built-in `http` module.

## Additional Features & Docs
- **Course filtering:** `GET /students?course=B.Tech%20CSE` (case-insensitive).
- **Validation:** Rejects empty strings, invalid JSON, and ages outside `1–120` with `400 Bad Request`.
- **OpenAPI 3.0 Spec:** [openapi.yaml](./openapi.yaml)
- **Postman Collection:** [postman-collection.json](./postman-collection.json)
- **Automated Tests:** `npm test`
