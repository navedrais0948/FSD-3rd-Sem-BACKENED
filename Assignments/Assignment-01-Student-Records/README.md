# Assignment 1 – Student Records Management System

## 1. Aim
To build a persistent Student Records Management System using only **Node.js core modules** (`http`, `fs`, `path`, and `querystring`) with add, view, search, and delete operations, input validation, and XSS-safe HTML rendering.

## 2. Theory
Node.js provides built-in modules to create full web applications without external frameworks:
- **`http`**: Creates a web server that handles `GET` and `POST` requests.
- **`fs` (File System)**: Stores student records persistently in a JSON file (`data/students.json`).
- **`querystring`**: Parses URL query strings (for searching via `?q=...`) and `application/x-www-form-urlencoded` form submission bodies.
- **XSS Prevention**: User-provided strings must be HTML-escaped (`&`, `<`, `>`, `"`, `'`) before inserting them into HTML templates so malicious `<script>` tags are rendered safely as plain text.

## 3. Technologies Used
- Node.js (v18+ / tested on v24.13.1)
- Core modules: `node:http`, `node:fs`, `node:path`, `node:querystring`
- Built-in test runner: `node:test` and `node:assert/strict`
- HTML5 and CSS3 (no external libraries)

## 4. Procedure / Steps
1. Create `data/students.json` with sample student entries.
2. Implement helper functions in `server.js` for reading/writing JSON (`readStudents`, `writeStudents`), HTML escaping (`escapeHtml`), input validation (`validateStudent`), and form parsing (`readFormBody`).
3. Implement routes:
   - `GET /` — Displays all students or filters by `?q=<name or rollNumber>`.
   - `POST /add` — Validates and appends a new student to `students.json`.
   - `POST /delete` (and `GET /delete?rollNumber=...`) — Removes a student matching `rollNumber`.
   - `GET /api/students?q=...` — Returns filtered student records as JSON.
4. Build automated tests using an isolated temporary JSON file.

## 5. Complete Implementation Details
- [server.js](./server.js) — Core HTTP server, JSON persistence, validation, escaping, and HTML UI.
- [data/students.json](./data/students.json) — Persistent JSON storage initialized with 2 sample records.
- [tests/student-records.test.js](./tests/student-records.test.js) — Automated integration & XSS tests.
- [package.json](./package.json) — Scripts: `start`, `dev`, `test`.

## 6. How to Install Dependencies
No external dependencies are required for this assignment (uses Node.js core modules only).

## 7. How to Run the Project
```bash
cd Assignments/Assignment-01-Student-Records
npm start
# Or with auto-reload:
npm run dev
```
Open `http://127.0.0.1:5101/` in your browser.

To run automated tests:
```bash
npm test
```

## 8. Expected Output
- Home page displays the **Add New Student** form, search bar, and table of registered students (`CSE2024001`, `CSE2024002`).
- Submitting a valid student redirects to `/` with a green success banner and persists the record in `data/students.json`.
- Duplicate roll number returns `409 Conflict` with a red error banner.
- Searching `?q=Aarav` or `?q=CSE2024001` displays only matching students.
- Clicking **Delete** removes the student and updates `data/students.json`.
- Special HTML characters (like `<script>`) render literally as text without executing.

## 9. Result
The Student Records Management System was implemented using Node.js core modules with persistent JSON storage, query string searching, validation, XSS protection, and automated tests.

## Quick Verification (`curl.exe` on Windows PowerShell)
```powershell
curl.exe http://127.0.0.1:5101/health
curl.exe http://127.0.0.1:5101/api/students
curl.exe "http://127.0.0.1:5101/api/students?q=CSE2024001"
```

Security headers set on every response: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`.

## 10. Screenshots
*Automated headless browser screenshots could not be captured in this terminal-only session. To capture screenshots for your lab file:*
1. Run `npm start` and open `http://127.0.0.1:5101/`.
2. Save screenshots to `screenshots/` inside this folder:
   - `![Home & Student List](./screenshots/home.png)` *(capture after initial load)*
   - `![Search Result](./screenshots/search.png)` *(capture after searching by name or roll number)*
   - `![Validation Error](./screenshots/error.png)` *(capture after attempting a duplicate roll number)*
