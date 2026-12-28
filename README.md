# Full Stack Development (MERN Stack) — Practical Assignment (SEM 3)

A complete, independently runnable collection of **10 B.Tech CSE Full Stack Development practical experiments** covering **Node.js**, **Express.js**, **GraphQL**, **MongoDB**, **Mongoose**, and **GitHub submission preparation**.

---

## Project Structure

```text
FSD SEM 3/
├── Experiment-01-Node-Events/        # Custom EventEmitter, DOM-like events, Event Loop
│   ├── greet-exit.js
│   ├── dom-events.js
│   ├── event-loop.js
│   └── package.json
├── Experiment-02-File-System/        # fs CRUD (create, write, read, append, rename, delete)
│   ├── fs-crud.js
│   └── package.json
├── Experiment-03-HTTP-Server/        # Basic http.createServer() "Hello World" server
│   ├── server.js
│   └── package.json
├── Experiment-04-GraphQL/            # GraphQL API (Express + graphql + graphql-http)
│   ├── schema.js
│   ├── server.js
│   ├── package.json
│   └── README.md
├── Experiment-05-HTTP-Routes/        # Pure Node.js GET, POST, PUT, DELETE routes
│   ├── server.js
│   ├── package.json
│   └── README.md
├── Experiment-06-Express-HTML/       # Express server serving HTML pages via fs module
│   ├── server.js
│   ├── public/
│   │   ├── index.html
│   │   ├── about.html
│   │   └── contact.html
│   └── package.json
├── Experiment-07-MongoDB-Setup/      # Local & Atlas setup for studentDB.students
│   ├── README.md
│   └── setup.mongosh.js
├── Experiment-08-MongoDB-CRUD/       # MongoDB CRUD script + mongosh commands
│   ├── crud.js
│   ├── mongosh-commands.js
│   ├── .env.example
│   ├── package.json
│   └── README.md
├── Experiment-09-Student-REST-API/   # Express + Mongoose REST API for students
│   ├── config/db.js
│   ├── controllers/studentController.js
│   ├── models/student.js
│   ├── routes/studentRoutes.js
│   ├── server.js
│   ├── .env.example
│   ├── package.json
│   └── README.md
├── Experiment-10-GitHub-Submission/  # Submission checklist & Git workflow guide
│   └── README.md
├── .env.example                      # Sample environment variable template
├── .gitignore                        # Excludes node_modules, .env, logs, IDE files
└── README.md                         # Project documentation (this file)
```

---

## Prerequisites

- **Node.js** (v18+ recommended; tested on Node.js v24.13.1)
- **npm** (bundled with Node.js)
- **MongoDB** (local Community Server or MongoDB Atlas free cluster) for Experiments 7, 8, and 9
- **Postman** or **Thunder Client** (optional, for testing APIs in Experiments 4, 5, and 9)

---

## Installation & Execution Guide

Every experiment is **independently runnable**. Run the commands below from the repository root (`FSD SEM 3`).

### Experiment 1: Node.js Events
No external packages required.
```bash
node Experiment-01-Node-Events/greet-exit.js
node Experiment-01-Node-Events/dom-events.js
node Experiment-01-Node-Events/event-loop.js
```
(Or run `cd Experiment-01-Node-Events && npm start` to run all three.)

### Experiment 2: File System (`fs`) Module CRUD
No external packages required.
```bash
node Experiment-02-File-System/fs-crud.js
```

### Experiment 3: Basic HTTP Server
No external packages required.
```bash
node Experiment-03-HTTP-Server/server.js
```
Visit `http://127.0.0.1:3000/` (returns `Hello World` with `200 OK` and `text/plain` headers).

### Experiment 4: GraphQL API (Node.js + Express)
```bash
cd Experiment-04-GraphQL
npm install
npm start
```
- GraphQL Endpoint: `http://localhost:4000/graphql`
- Built-in Browser Tester: `http://localhost:4000/`
- See [Experiment-04-GraphQL/README.md](Experiment-04-GraphQL/README.md) for sample Query and Mutation operations.

### Experiment 5: HTTP Methods & Routes (GET, POST, PUT, DELETE)
No external packages required.
```bash
node Experiment-05-HTTP-Routes/server.js
```
Server runs at `http://127.0.0.1:3001/`.
See [Experiment-05-HTTP-Routes/README.md](Experiment-05-HTTP-Routes/README.md) for `curl` examples.

### Experiment 6: Express.js Server & HTML Pages
```bash
cd Experiment-06-Express-HTML
npm install
npm start
```
Open:
- `http://localhost:3002/` (`public/index.html`)
- `http://localhost:3002/about` (`public/about.html`)
- `http://localhost:3002/contact` (`public/contact.html`)

### Experiment 7: MongoDB Database Setup
Follow [Experiment-07-MongoDB-Setup/README.md](Experiment-07-MongoDB-Setup/README.md) to set up **local MongoDB** or **MongoDB Atlas** and create database `studentDB` with collection `students`.

### Experiment 8: MongoDB CRUD Operations
```bash
cd Experiment-08-MongoDB-CRUD
npm install
# Copy .env.example to .env and configure MONGO_URI if using Atlas
npm start
```
Performs: insert 5 students, find students with `age > 20`, update one student's age with `$set`, and delete one student.
Raw shell commands are in `Experiment-08-MongoDB-CRUD/mongosh-commands.js`.

### Experiment 9: Student REST API (Express + MongoDB + Mongoose)
```bash
cd Experiment-09-Student-REST-API
npm install
# Copy .env.example to .env and configure MONGO_URI
npm start
```
Server runs at `http://localhost:5000/`.

### Experiment 10: GitHub Submission Preparation
See [Experiment-10-GitHub-Submission/README.md](Experiment-10-GitHub-Submission/README.md) for the checklist and exact Git commands to commit and push safely.

---

## MongoDB Configuration

1. Copy `.env.example` to `.env` inside the project root (or inside `Experiment-08-MongoDB-CRUD/` and `Experiment-09-Student-REST-API/`):
   ```bash
   cp .env.example .env
   ```
   *(On Windows PowerShell: `Copy-Item .env.example .env`)*
2. Set your connection URI:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017
   # Or for MongoDB Atlas:
   # MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/studentDB?retryWrites=true&w=majority
   DB_NAME=studentDB
   ```
3. Never commit `.env` files to GitHub (already excluded in `.gitignore`).

---

## API Endpoint Documentation

### Experiment 5 — Pure Node.js HTTP Routes (`http://127.0.0.1:3001`)

| Method | Path | Description | Status Codes |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | API overview | `200` |
| `GET` | `/students` | List all students | `200` |
| `GET` | `/students/:id` | Get student by numeric ID | `200`, `404` |
| `POST` | `/students` | Add student (`name`, `age`, `course`) | `201`, `400` |
| `PUT` | `/students/:id` | Update student fields | `200`, `400`, `404` |
| `DELETE` | `/students/:id` | Delete student by ID | `200`, `404` |

### Experiment 4 — GraphQL API (`http://localhost:4000/graphql`)

- **Queries:** `hello`, `students`, `student(id: ID!)`, `studentsByCourse(course: String!)`
- **Mutations:** `addStudent(input: StudentInput!)`, `updateStudentAge(id: ID!, age: Int!)`, `deleteStudent(id: ID!)`

### Experiment 9 — Express + Mongoose REST API (`http://localhost:5000`)

| Method | Path | Description | Status Codes |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Health check & endpoint list | `200` |
| `POST` | `/students` | Create a new student | `201`, `400`, `409` |
| `GET` | `/students` | Retrieve all students | `200` |
| `GET` | `/students/:id` | Retrieve a single student by ID | `200`, `400`, `404` |
| `PUT` | `/students/:id` | Update a student by ID | `200`, `400`, `404`, `409` |
| `DELETE` | `/students/:id` | Delete a student by ID | `200`, `400`, `404` |

---

## Technologies & Dependencies

- **Runtime:** Node.js (`events`, `fs`, `http`, `path`, `net`, `node:test`)
- **Web Framework:** Express.js (`^4.21.2`)
- **GraphQL:** `graphql` (`^16.9.0`), `graphql-http` (`^1.22.4`)
- **Database & ODM:** MongoDB `8.0`, `mongodb` driver (`^6.12.0`), `mongoose` (`^8.9.5`)
- **Configuration:** `dotenv` (`^16.4.7`)
- **API Specs & Testing:** OpenAPI 3.0 YAML (Exp 5 & 9), Postman collections (Exp 4, 5, 9), built-in `node:test` suites
- **CI & Quality:** GitHub Actions (`.github/workflows/ci.yml`), ESLint flat config, Prettier, `.editorconfig`

---

## Assignments (`Assignments/`)

In addition to the 10 practical experiments above, this repository includes **5 independently runnable FSD assignments**. See [Assignments/README.md](Assignments/README.md) for full navigation and setup details.

| Assignment | Stack | Default Port | Documentation |
| :--- | :--- | :--- | :--- |
| **1. Student Records Management System** | Node.js core (`http`, `fs`, `querystring`) | `5101` | [README](Assignments/Assignment-01-Student-Records/README.md) |
| **2. Product REST API + React UI** | Express REST API + React (Vite) | API `5102`, UI `5173` | [README](Assignments/Assignment-02-Product-REST-API/README.md) |
| **3. Portfolio Website** | Express + Responsive HTML/CSS | `5103` | [README](Assignments/Assignment-03-Portfolio-Website/README.md) |
| **4. Campus Help Desk** | Express + async JSON (`requests.json`) | `5104` | [README](Assignments/Assignment-04-Campus-Help-Desk/README.md) |
| **5. Notes Portal** | Express + safe `.txt` downloads | `5105` | [README](Assignments/Assignment-05-Notes-Portal/README.md) |

---

## Root Verification Commands & Documentation

```bash
npm run check       # Validate syntax of all .js and .json files (excl. node_modules, dist)
npm run test:core   # Run Experiments 1-6 & Assignments 1-5 (no MongoDB required)
npm test            # Run all 13 test suites (Experiments 1-6, 8, 9 & Assignments 1-5)
```

- **CI Workflow:** [.github/workflows/ci.yml](.github/workflows/ci.yml)
- **Troubleshooting Guide:** [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
- **Contributing Guidelines:** [CONTRIBUTING.md](CONTRIBUTING.md)
- **License:** [LICENSE](LICENSE) (MIT)
- **OpenAPI Specs:** [Experiment-05-HTTP-Routes/openapi.yaml](Experiment-05-HTTP-Routes/openapi.yaml) · [Experiment-09-Student-REST-API/openapi.yaml](Experiment-09-Student-REST-API/openapi.yaml)
