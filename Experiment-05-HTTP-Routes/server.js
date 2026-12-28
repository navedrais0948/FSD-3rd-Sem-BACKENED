/**
 * Experiment 5: HTTP Methods and Routes (GET, POST, PUT, DELETE)
 *
 * Pure Node.js `http` module server demonstrating REST-style routing
 * using all four core HTTP methods against an in-memory students list.
 *
 * Routes:
 *   GET    /              -> Welcome & route summary
 *   GET    /students      -> Get all students
 *   GET    /students/:id  -> Get a single student by ID
 *   POST   /students      -> Create a new student
 *   PUT    /students/:id  -> Update an existing student by ID
 *   DELETE /students/:id  -> Delete a student by ID
 */

const http = require("http");

const PORT = process.env.PORT || 3001;
const HOST = "127.0.0.1";

// In-memory data store
let nextId = 4;
const students = [
  { id: 1, name: "Aarav Sharma", age: 20, course: "B.Tech CSE" },
  { id: 2, name: "Diya Patel", age: 21, course: "B.Tech IT" },
  { id: 3, name: "Kabir Singh", age: 22, course: "B.Tech ECE" },
];

// Helper to send a JSON response with proper status code and headers
function sendJSON(res, statusCode, payload) {
  const body = JSON.stringify(payload, null, 2);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
  });
  res.end(body);
}

// Helper to read and parse JSON request body safely
function parseRequestBody(req) {
  return new Promise((resolve, reject) => {
    let rawBody = "";

    req.on("data", (chunk) => {
      rawBody += chunk.toString();
      // Basic safeguard against overly large payloads (1 MB)
      if (rawBody.length > 1e6) {
        req.destroy();
        reject(new Error("Payload too large"));
      }
    });

    req.on("end", () => {
      if (!rawBody.trim()) {
        return resolve({});
      }
      try {
        const parsed = JSON.parse(rawBody);
        resolve(parsed);
      } catch (err) {
        reject(new Error("Invalid JSON in request body"));
      }
    });

    req.on("error", reject);
  });
}

// Request handler supporting GET, POST, PUT, DELETE
const server = http.createServer(async (req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host || `${HOST}:${PORT}`}`);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  console.log(`[${new Date().toISOString()}] ${method} ${pathname}`);

  // Root route: describe available endpoints
  if (pathname === "/") {
    if (method !== "GET") {
      return sendJSON(res, 405, { error: `Method ${method} not allowed on /` });
    }
    return sendJSON(res, 200, {
      message: "Experiment 5: Node.js HTTP Methods & Routes API",
      endpoints: [
        "GET    /students",
        "GET    /students/:id",
        "POST   /students",
        "PUT    /students/:id",
        "DELETE /students/:id",
      ],
    });
  }

  // Collection route: /students
  if (pathname === "/students") {
    if (method === "GET") {
      const courseFilter = parsedUrl.searchParams.get("course");
      const filtered = courseFilter
        ? students.filter(
            (s) => s.course.toLowerCase() === courseFilter.trim().toLowerCase()
          )
        : students;

      return sendJSON(res, 200, {
        count: filtered.length,
        data: filtered,
      });
    }

    if (method === "POST") {
      try {
        const body = await parseRequestBody(req);
        const { name, age, course } = body;

        if (!name || !String(name).trim() || typeof age !== "number" || !course || !String(course).trim()) {
          return sendJSON(res, 400, {
            error: "Please provide valid 'name' (string), 'age' (number), and 'course' (string).",
          });
        }
        if (age < 1 || age > 120) {
          return sendJSON(res, 400, {
            error: "'age' must be between 1 and 120.",
          });
        }

        const newStudent = {
          id: nextId++,
          name: String(name).trim(),
          age,
          course: String(course).trim(),
        };

        students.push(newStudent);
        return sendJSON(res, 201, {
          message: "Student created successfully",
          data: newStudent,
        });
      } catch (err) {
        return sendJSON(res, 400, { error: err.message });
      }
    }

    return sendJSON(res, 405, { error: `Method ${method} not allowed on /students` });
  }

  // Item route: /students/:id
  const idMatch = pathname.match(/^\/students\/(\d+)$/);
  if (idMatch) {
    const id = Number(idMatch[1]);
    const index = students.findIndex((s) => s.id === id);

    if (method === "GET") {
      if (index === -1) {
        return sendJSON(res, 404, { error: `Student with id ${id} not found` });
      }
      return sendJSON(res, 200, { data: students[index] });
    }

    if (method === "PUT") {
      if (index === -1) {
        return sendJSON(res, 404, { error: `Student with id ${id} not found` });
      }

      try {
        const body = await parseRequestBody(req);
        const { name, age, course } = body;

        if (name !== undefined && !String(name).trim()) {
          return sendJSON(res, 400, { error: "'name' cannot be empty" });
        }
        if (age !== undefined && typeof age !== "number") {
          return sendJSON(res, 400, { error: "'age' must be a number" });
        }
        if (course !== undefined && !String(course).trim()) {
          return sendJSON(res, 400, { error: "'course' cannot be empty" });
        }

        const updated = {
          ...students[index],
          name: name !== undefined ? String(name).trim() : students[index].name,
          age: age !== undefined ? age : students[index].age,
          course: course !== undefined ? String(course).trim() : students[index].course,
        };

        students[index] = updated;
        return sendJSON(res, 200, {
          message: "Student updated successfully",
          data: updated,
        });
      } catch (err) {
        return sendJSON(res, 400, { error: err.message });
      }
    }

    if (method === "DELETE") {
      if (index === -1) {
        return sendJSON(res, 404, { error: `Student with id ${id} not found` });
      }

      const [deleted] = students.splice(index, 1);
      return sendJSON(res, 200, {
        message: "Student deleted successfully",
        data: deleted,
      });
    }

    return sendJSON(res, 405, { error: `Method ${method} not allowed on ${pathname}` });
  }

  // Fallback for unknown routes
  return sendJSON(res, 404, { error: `Route ${method} ${pathname} not found` });
});

if (require.main === module) {
  server.listen(PORT, HOST, () => {
    console.log(`HTTP Routes Server running at http://${HOST}:${PORT}/`);
    console.log("Supports GET, POST, PUT, DELETE on /students");
    console.log("Press Ctrl+C to stop the server.");
  });
}

module.exports = server;
