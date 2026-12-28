# Experiment 9: Student REST API (Express + MongoDB + Mongoose)

## Aim
To develop a RESTful API using Express.js, MongoDB, and Mongoose for managing student records with validation, proper HTTP status codes, centralized error handling, and environment-based database configuration.

## Theory
A **REST API** exposes resources (here, `students`) through standard HTTP methods and status codes. **Mongoose** is an ODM (Object Data Modeling) library for MongoDB that adds schema definitions, field validation, timestamps, and convenient query methods (`create`, `find`, `findById`, `findByIdAndUpdate`, `findByIdAndDelete`).

Separating the app into **`config/`**, **`models/`**, **`controllers/`**, and **`routes/`** keeps code clean, modular, and beginner-friendly without over-engineering.

## Procedure
1. Complete Experiment 7 so a local MongoDB instance or MongoDB Atlas cluster is running.
2. Open a terminal inside `Experiment-09-Student-REST-API/`.
3. Install dependencies and create your local `.env` file:
   ```bash
   npm install
   Copy-Item .env.example .env   # Windows PowerShell (use cp on Bash)
   ```
   Set `PORT`, `MONGO_URI`, and `DB_NAME=studentDB` inside `.env`. Never commit `.env`.
4. Start the API server:
   ```bash
   npm start
   ```
   Server runs at `http://localhost:5000/`.
5. Test endpoints in **Postman**, **Thunder Client**, or using `curl.exe`.

## Code
- [server.js](./server.js) — Express app, JSON parsing, health check, `404` fallback, centralized error middleware.
- [config/db.js](./config/db.js) — Mongoose connection using `process.env.MONGO_URI` and `DB_NAME`.
- [models/student.js](./models/student.js) — Schema mapped to `studentDB.students` (`name`, `age`, `course`, optional unique sparse `email`).
- [controllers/studentController.js](./controllers/studentController.js) — Request validation, ObjectId checks, and CRUD handlers.
- [routes/studentRoutes.js](./routes/studentRoutes.js) — Express Router mapping HTTP methods to controller actions.
- [.env.example](./.env.example) — Safe placeholder environment variables template.

### Endpoints (Postman / Thunder Client)

| Method | Endpoint | Description | Success Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Health check & endpoint list | `200 OK` |
| `POST` | `/students` | Add a new student | `201 Created` |
| `GET` | `/students` | Retrieve all students | `200 OK` |
| `GET` | `/students/:id` | Retrieve a single student (bonus) | `200 OK` |
| `PUT` | `/students/:id` | Update a student by ID | `200 OK` |
| `DELETE` | `/students/:id` | Delete a student by ID | `200 OK` |

**Sample `POST /students` body:**
```json
{
  "name": "Aarav Sharma",
  "age": 20,
  "course": "B.Tech CSE",
  "email": "aarav@example.edu"
}
```
(`email` is optional, unique when provided.)

**Sample `PUT /students/:id` body:**
```json
{
  "age": 21,
  "course": "B.Tech AI & ML"
}
```

**Error Status Codes:**
- `400 Bad Request` — Missing required fields, validation failure, invalid JSON, or invalid ObjectId.
- `404 Not Found` — Student ID or route does not exist.
- `409 Conflict` — Duplicate `email` value.
- `500 Internal Server Error` — Unexpected server error.

## Output (Verified on Live MongoDB Server 8.0.23)

### Live CRUD & Error-Handling Tests
```text
MongoDB connected: 127.0.0.1/studentDB
GET    /                           -> 200 | "Student REST API is running."
POST   /students                   -> 201 | created _id: 6b327c2325768f9bc614585c
POST   /students (duplicate email) -> 409 | "A student with this email already exists."
GET    /students                   -> 200 | count: 5
GET    /students/:id               -> 200 | age: 20
PUT    /students/:id               -> 200 | age: 22, course: "B.Tech AI & ML"
DELETE /students/:id               -> 200 | "Student deleted successfully."
GET    /students/:id (after del)   -> 404
```

### Validation & Schema Tests
```text
Mongoose validation caught fields: course, name, age, email
POST   /students (missing)     -> 400 | "Fields 'name', 'age', and 'course' are required."
POST   /students (bad JSON)    -> 400 | "Invalid JSON syntax in request body."
GET    /students/not-an-id     -> 400 | "Invalid student ID format."
PUT    /students/not-an-id     -> 400
DELETE /students/not-an-id     -> 400
GET    /does-not-exist         -> 404
```

## Result
The Express.js + Mongoose REST API connected to live local MongoDB `8.0.23` (`studentDB.students`), and all required CRUD endpoints (`POST`, `GET`, `PUT`, `DELETE`), validation checks, duplicate-email handling (`409`), and error responses (`400`/`404`) passed.

## Extended Endpoints, OpenAPI & Testing
- `GET /health` — reports API status and live MongoDB connection state (`connected` / `disconnected`).
- `GET /openapi.yaml` — serves the OpenAPI 3.0 specification ([openapi.yaml](./openapi.yaml)) directly for import into Swagger Editor or Postman.
- Query filtering on `GET /students`: `?course=B.Tech%20CSE&minAge=20&maxAge=25`.
- Input validation middleware: [middleware/validateStudent.js](./middleware/validateStudent.js).
- Import [postman-collection.json](./postman-collection.json) into Postman or Thunder Client.
- Run automated tests (schema + live CRUD + filtering + `/health` + `/openapi.yaml`): `npm test`.
