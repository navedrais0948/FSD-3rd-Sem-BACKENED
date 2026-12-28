/**
 * Assignment 1: Student Records Management System
 * Built strictly with Node.js core modules: http, fs, path, querystring.
 *
 * Features:
 * - Persistent JSON storage in data/students.json
 * - Add a student (POST /students or POST /add with form-urlencoded body)
 * - Display all registered students (GET /)
 * - Search students by name or roll number via query string (GET /?q=...)
 * - Delete a student by roll number (POST /delete or GET /delete?rollNumber=...)
 * - JSON view endpoint (GET /api/students?q=...)
 * - Strict input validation & HTML escaping to prevent XSS
 */

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const querystring = require("node:querystring");

const PORT = Number(process.env.PORT || 5101);
const HOST = "127.0.0.1";
const DEFAULT_DATA_FILE = path.join(__dirname, "data", "students.json");

// Escape user-provided values before injecting into HTML (prevents XSS)
function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Read student list safely from JSON file (creates empty file if missing)
function readStudents(dataFile) {
  const dir = path.dirname(dataFile);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, "[]\n", "utf8");
    return [];
  }
  const raw = fs.readFileSync(dataFile, "utf8").trim();
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    throw new Error(`Corrupted student records JSON file (${path.basename(dataFile)}): ${err.message}`);
  }
}

// Write student list back to JSON file atomically enough for local demos
function writeStudents(dataFile, students) {
  const dir = path.dirname(dataFile);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(dataFile, JSON.stringify(students, null, 2) + "\n", "utf8");
}

// Parse URL-encoded POST request body using Node's querystring module
function readFormBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk.toString();
      if (raw.length > 1e6) {
        req.destroy();
        reject(new Error("Request body too large."));
      }
    });
    req.on("end", () => resolve(querystring.parse(raw)));
    req.on("error", reject);
  });
}

// Validate student input fields
function validateStudent(input) {
  const name = String(input.name || "").trim();
  const rollNumber = String(input.rollNumber || "").trim().toUpperCase();
  const course = String(input.course || "").trim();
  const email = String(input.email || "").trim().toLowerCase();
  const semesterRaw = String(input.semester || "").trim();
  const semester = Number(semesterRaw);

  if (name.length < 2) {
    return { error: "Name must be at least 2 characters long." };
  }
  if (!/^[A-Z0-9-]{3,20}$/.test(rollNumber)) {
    return { error: "Roll number must be 3-20 characters (letters, numbers, or hyphens)." };
  }
  if (!course) {
    return { error: "Course is required." };
  }
  if (!Number.isInteger(semester) || semester < 1 || semester > 10) {
    return { error: "Semester must be a whole number between 1 and 10." };
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Please enter a valid email address." };
  }

  return {
    student: {
      rollNumber,
      name,
      course,
      semester,
      email: email || "N/A",
      createdAt: new Date().toISOString(),
    },
  };
}

// Render the complete HTML page with escaped student data
function renderPage({ students, searchQuery = "", message = "", messageType = "info" }) {
  const rows =
    students.length > 0
      ? students
          .map(
            (s) => `
          <tr>
            <td>${escapeHtml(s.rollNumber)}</td>
            <td>${escapeHtml(s.name)}</td>
            <td>${escapeHtml(s.course)}</td>
            <td>${escapeHtml(s.semester)}</td>
            <td>${escapeHtml(s.email)}</td>
            <td>
              <form method="POST" action="/delete" style="margin:0;">
                <input type="hidden" name="rollNumber" value="${escapeHtml(s.rollNumber)}" />
                <button type="submit" class="btn-danger">Delete</button>
              </form>
            </td>
          </tr>`
          )
          .join("")
      : `<tr><td colspan="6" class="empty">No student records found.</td></tr>`;

  const banner = message
    ? `<div class="banner ${messageType === "error" ? "banner-error" : "banner-success"}">${escapeHtml(message)}</div>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Student Records Management System</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: Arial, sans-serif; margin: 0; background: #f1f5f9; color: #0f172a; }
    header { background: #1e40af; color: #fff; padding: 1.5rem 1rem; text-align: center; }
    header h1 { margin: 0; font-size: 1.6rem; }
    header p { margin: 0.35rem 0 0; opacity: 0.9; font-size: 0.95rem; }
    main { max-width: 980px; margin: 1.5rem auto; padding: 0 1rem 2rem; display: grid; gap: 1.25rem; }
    .card { background: #fff; border-radius: 8px; padding: 1.25rem; box-shadow: 0 2px 8px rgba(15,23,42,0.08); }
    h2 { margin-top: 0; font-size: 1.15rem; color: #1e3a8a; }
    form.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 0.75rem; align-items: end; }
    label { display: block; font-size: 0.85rem; font-weight: bold; margin-bottom: 0.25rem; }
    input { width: 100%; padding: 0.5rem 0.6rem; border: 1px solid #cbd5e1; border-radius: 4px; font-size: 0.95rem; }
    button { padding: 0.55rem 1rem; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; }
    .btn-primary { background: #1d4ed8; color: #fff; }
    .btn-secondary { background: #e2e8f0; color: #0f172a; text-decoration: none; display: inline-block; padding: 0.55rem 0.9rem; border-radius: 4px; font-size: 0.9rem; }
    .btn-danger { background: #dc2626; color: #fff; padding: 0.35rem 0.7rem; font-size: 0.85rem; }
    .search-bar { display: flex; gap: 0.5rem; flex-wrap: wrap; align-items: center; }
    .search-bar input { max-width: 320px; }
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; margin-top: 0.75rem; }
    th, td { text-align: left; padding: 0.65rem; border-bottom: 1px solid #e2e8f0; font-size: 0.92rem; }
    th { background: #f8fafc; color: #334155; }
    .empty { text-align: center; color: #64748b; padding: 1.5rem; }
    .banner { padding: 0.75rem 1rem; border-radius: 6px; font-weight: bold; }
    .banner-success { background: #dcfce7; color: #166534; }
    .banner-error { background: #fee2e2; color: #991b1b; }
  </style>
</head>
<body>
  <header>
    <h1>Student Records Management System</h1>
    <p>Assignment 1 &mdash; Node.js HTTP, File System (<code>fs</code>) &amp; Query String</p>
  </header>
  <main>
    ${banner}
    <section class="card">
      <h2>Add New Student</h2>
      <form class="grid" method="POST" action="/add">
        <div>
          <label for="rollNumber">Roll Number *</label>
          <input id="rollNumber" name="rollNumber" placeholder="CSE2024003" required />
        </div>
        <div>
          <label for="name">Full Name *</label>
          <input id="name" name="name" placeholder="Rohan Mehta" required />
        </div>
        <div>
          <label for="course">Course *</label>
          <input id="course" name="course" placeholder="B.Tech CSE" required />
        </div>
        <div>
          <label for="semester">Semester (1-10) *</label>
          <input id="semester" name="semester" type="number" min="1" max="10" value="3" required />
        </div>
        <div>
          <label for="email">Email (optional)</label>
          <input id="email" name="email" type="email" placeholder="rohan@example.edu" />
        </div>
        <div>
          <button type="submit" class="btn-primary">Add Student</button>
        </div>
      </form>
    </section>

    <section class="card">
      <h2>Registered Students (${students.length})</h2>
      <form class="search-bar" method="GET" action="/">
        <input name="q" value="${escapeHtml(searchQuery)}" placeholder="Search by name or roll number..." />
        <button type="submit" class="btn-primary">Search</button>
        <a href="/" class="btn-secondary">Reset</a>
      </form>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Roll No.</th>
              <th>Name</th>
              <th>Course</th>
              <th>Sem</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
      </div>
    </section>
  </main>
</body>
</html>`;
}

// Helper to filter students by name or roll number
function filterStudents(students, query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return students;
  return students.filter(
    (s) =>
      s.name.toLowerCase().includes(q) ||
      s.rollNumber.toLowerCase().includes(q)
  );
}

// Factory function allows automated tests to pass an isolated JSON file path
function createAppServer(dataFile = DEFAULT_DATA_FILE) {
  return http.createServer(async (req, res) => {
    // Baseline browser security headers
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("Referrer-Policy", "no-referrer");

    try {
      const parsedUrl = new URL(req.url, `http://${req.headers.host || `${HOST}:${PORT}`}`);
      const pathname = parsedUrl.pathname;
      const queryParams = querystring.parse(parsedUrl.search.replace(/^\?/, ""));

      // Lightweight health check endpoint
      if (pathname === "/health" && req.method === "GET") {
        const body = JSON.stringify({ status: "ok", service: "student-records" });
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        return res.end(body);
      }

      // JSON API endpoint (handy for quick inspection & testing)
      if (pathname === "/api/students" && req.method === "GET") {
        const all = readStudents(dataFile);
        const filtered = filterStudents(all, queryParams.q);
        const body = JSON.stringify({ count: filtered.length, data: filtered }, null, 2);
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        return res.end(body);
      }

      // Main HTML page (display + search)
      if (pathname === "/" && req.method === "GET") {
        const all = readStudents(dataFile);
        const searchQuery = String(queryParams.q || "");
        const filtered = filterStudents(all, searchQuery);
        const message = String(queryParams.msg || "");
        const messageType = queryParams.type === "error" ? "error" : "success";
        const html = renderPage({ students: filtered, searchQuery, message, messageType });
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        return res.end(html);
      }

      // Add student via POST form submission
      if (pathname === "/add" && req.method === "POST") {
        const formData = await readFormBody(req);
        const { error, student } = validateStudent(formData);
        const all = readStudents(dataFile);

        if (error) {
          const html = renderPage({ students: all, message: error, messageType: "error" });
          res.writeHead(400, { "Content-Type": "text/html; charset=utf-8" });
          return res.end(html);
        }

        const duplicate = all.some((s) => s.rollNumber.toUpperCase() === student.rollNumber);
        if (duplicate) {
          const html = renderPage({
            students: all,
            message: `Roll number "${student.rollNumber}" is already registered.`,
            messageType: "error",
          });
          res.writeHead(409, { "Content-Type": "text/html; charset=utf-8" });
          return res.end(html);
        }

        all.push(student);
        writeStudents(dataFile, all);
        const msg = encodeURIComponent(`Added student ${student.name} (${student.rollNumber}).`);
        res.writeHead(303, { Location: `/?msg=${msg}&type=success` });
        return res.end();
      }

      // Delete student by roll number (supports POST form or GET query string)
      if (pathname === "/delete" && (req.method === "POST" || req.method === "GET")) {
        const input = req.method === "POST" ? await readFormBody(req) : queryParams;
        const rollNumber = String(input.rollNumber || "").trim().toUpperCase();
        const all = readStudents(dataFile);

        if (!rollNumber) {
          const html = renderPage({
            students: all,
            message: "Roll number is required to delete a student.",
            messageType: "error",
          });
          res.writeHead(400, { "Content-Type": "text/html; charset=utf-8" });
          return res.end(html);
        }

        const next = all.filter((s) => s.rollNumber.toUpperCase() !== rollNumber);
        if (next.length === all.length) {
          const html = renderPage({
            students: all,
            message: `Student with roll number "${rollNumber}" was not found.`,
            messageType: "error",
          });
          res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
          return res.end(html);
        }

        writeStudents(dataFile, next);
        const msg = encodeURIComponent(`Deleted student with roll number ${rollNumber}.`);
        res.writeHead(303, { Location: `/?msg=${msg}&type=success` });
        return res.end();
      }

      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      return res.end(
        `<!DOCTYPE html><html><body style="font-family:Arial,sans-serif;text-align:center;padding:3rem;"><h1>404 - Page Not Found</h1><p>${escapeHtml(pathname)}</p><a href="/">Back to Home</a></body></html>`
      );
    } catch (error) {
      console.error("Server error:", error.message);
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Internal Server Error");
    }
  });
}

if (require.main === module) {
  const server = createAppServer(DEFAULT_DATA_FILE);
  server.listen(PORT, HOST, () => {
    console.log(`Student Records System running at http://${HOST}:${PORT}/`);
    console.log("Press Ctrl+C to stop the server.");
  });
}

module.exports = { createAppServer, escapeHtml, validateStudent };
