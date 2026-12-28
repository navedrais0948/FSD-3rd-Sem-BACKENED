/**
 * Assignment 4: Campus Help Desk (Express + async JSON file storage)
 *
 * Endpoints:
 *   GET    /api/requests       -> List all requests (supports ?status= filter)
 *   GET    /api/requests/:id   -> Get one request by ID
 *   POST   /api/requests       -> Create a new help desk request
 *   PUT    /api/requests/:id   -> Update request details/status
 *   DELETE /api/requests/:id   -> Delete a request by ID
 */

const express = require("express");
const fs = require("node:fs").promises;
const path = require("node:path");

const PORT = Number(process.env.PORT || 5104);
const DEFAULT_DATA_FILE = path.join(__dirname, "requests.json");
const VALID_CATEGORIES = ["Wi-Fi & Network", "Lab Equipment", "Academics", "Hostel", "Library", "Other"];
const VALID_STATUSES = ["Open", "In Progress", "Resolved", "Closed"];

async function readRequests(dataFile) {
  try {
    const raw = await fs.readFile(dataFile, "utf8");
    const trimmed = raw.trim();
    return trimmed ? JSON.parse(trimmed) : [];
  } catch (err) {
    if (err.code === "ENOENT") {
      await fs.writeFile(dataFile, "[]\n", "utf8");
      return [];
    }
    throw err;
  }
}

async function writeRequests(dataFile, requests) {
  await fs.writeFile(dataFile, JSON.stringify(requests, null, 2) + "\n", "utf8");
}

function parseId(raw) {
  return /^\d+$/.test(String(raw)) ? Number(raw) : null;
}

function validateRequestInput(body, { partial = false } = {}) {
  const errors = [];
  const has = (key) => body && body[key] !== undefined;

  if (!partial || has("studentName")) {
    if (typeof body?.studentName !== "string" || body.studentName.trim().length < 2) {
      errors.push("'studentName' must be at least 2 characters.");
    }
  }
  if (!partial || has("rollNumber")) {
    if (typeof body?.rollNumber !== "string" || body.rollNumber.trim().length < 3) {
      errors.push("'rollNumber' must be at least 3 characters.");
    }
  }
  if (!partial || has("category")) {
    if (!VALID_CATEGORIES.includes(body?.category)) {
      errors.push(`'category' must be one of: ${VALID_CATEGORIES.join(", ")}.`);
    }
  }
  if (!partial || has("description")) {
    if (typeof body?.description !== "string" || body.description.trim().length < 5) {
      errors.push("'description' must be at least 5 characters.");
    }
  }
  if (has("status") && !VALID_STATUSES.includes(body.status)) {
    errors.push(`'status' must be one of: ${VALID_STATUSES.join(", ")}.`);
  }

  return errors;
}

function createHelpDeskApp(dataFile = DEFAULT_DATA_FILE) {
  const app = express();
  app.use((req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "no-referrer");
    next();
  });
  app.use(express.json());
  app.use(express.static(path.join(__dirname, "public")));

  // Health endpoint
  app.get("/health", (req, res) => {
    res.status(200).json({ success: true, status: "ok", service: "campus-help-desk" });
  });

  // GET /api/requests (supports ?status= and ?rollNumber= filters)
  app.get("/api/requests", async (req, res, next) => {
    try {
      let filtered = await readRequests(dataFile);
      const { status, rollNumber } = req.query;
      if (status && String(status).trim()) {
        filtered = filtered.filter(
          (r) => r.status.toLowerCase() === String(status).trim().toLowerCase()
        );
      }
      if (rollNumber && String(rollNumber).trim()) {
        filtered = filtered.filter(
          (r) => r.rollNumber.toLowerCase() === String(rollNumber).trim().toLowerCase()
        );
      }
      return res.status(200).json({ success: true, count: filtered.length, data: filtered });
    } catch (err) {
      return next(err);
    }
  });

  // GET /api/requests/:id
  app.get("/api/requests/:id", async (req, res, next) => {
    try {
      const id = parseId(req.params.id);
      if (id === null) {
        return res.status(400).json({ success: false, error: "Invalid request ID." });
      }
      const requests = await readRequests(dataFile);
      const item = requests.find((r) => r.id === id);
      if (!item) {
        return res.status(404).json({ success: false, error: `Request #${id} not found.` });
      }
      return res.status(200).json({ success: true, data: item });
    } catch (err) {
      return next(err);
    }
  });

  // POST /api/requests
  app.post("/api/requests", async (req, res, next) => {
    try {
      const errors = validateRequestInput(req.body, { partial: false });
      if (errors.length > 0) {
        return res.status(400).json({ success: false, error: errors.join(" ") });
      }

      const requests = await readRequests(dataFile);
      const maxId = requests.reduce((max, r) => (r.id > max ? r.id : max), 0);
      const newRequest = {
        id: maxId + 1,
        studentName: req.body.studentName.trim(),
        rollNumber: req.body.rollNumber.trim().toUpperCase(),
        category: req.body.category,
        description: req.body.description.trim(),
        status: req.body.status || "Open",
        createdAt: new Date().toISOString(),
      };

      requests.push(newRequest);
      await writeRequests(dataFile, requests);
      return res.status(201).json({
        success: true,
        message: `Help desk request #${newRequest.id} submitted.`,
        data: newRequest,
      });
    } catch (err) {
      return next(err);
    }
  });

  // PUT /api/requests/:id
  app.put("/api/requests/:id", async (req, res, next) => {
    try {
      const id = parseId(req.params.id);
      if (id === null) {
        return res.status(400).json({ success: false, error: "Invalid request ID." });
      }

      const allowed = ["studentName", "rollNumber", "category", "description", "status"];
      if (!allowed.some((k) => req.body && req.body[k] !== undefined)) {
        return res.status(400).json({ success: false, error: "Provide at least one field to update." });
      }

      const errors = validateRequestInput(req.body, { partial: true });
      if (errors.length > 0) {
        return res.status(400).json({ success: false, error: errors.join(" ") });
      }

      const requests = await readRequests(dataFile);
      const index = requests.findIndex((r) => r.id === id);
      if (index === -1) {
        return res.status(404).json({ success: false, error: `Request #${id} not found.` });
      }

      const existing = requests[index];
      const updated = {
        ...existing,
        studentName: req.body.studentName !== undefined ? req.body.studentName.trim() : existing.studentName,
        rollNumber: req.body.rollNumber !== undefined ? req.body.rollNumber.trim().toUpperCase() : existing.rollNumber,
        category: req.body.category !== undefined ? req.body.category : existing.category,
        description: req.body.description !== undefined ? req.body.description.trim() : existing.description,
        status: req.body.status !== undefined ? req.body.status : existing.status,
        updatedAt: new Date().toISOString(),
      };

      requests[index] = updated;
      await writeRequests(dataFile, requests);
      return res.status(200).json({
        success: true,
        message: `Request #${id} updated.`,
        data: updated,
      });
    } catch (err) {
      return next(err);
    }
  });

  // DELETE /api/requests/:id
  app.delete("/api/requests/:id", async (req, res, next) => {
    try {
      const id = parseId(req.params.id);
      if (id === null) {
        return res.status(400).json({ success: false, error: "Invalid request ID." });
      }

      const requests = await readRequests(dataFile);
      const index = requests.findIndex((r) => r.id === id);
      if (index === -1) {
        return res.status(404).json({ success: false, error: `Request #${id} not found.` });
      }

      const [deleted] = requests.splice(index, 1);
      await writeRequests(dataFile, requests);
      return res.status(200).json({
        success: true,
        message: `Request #${id} deleted.`,
        data: deleted,
      });
    } catch (err) {
      return next(err);
    }
  });

  app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
      return res.status(400).json({ success: false, error: "Invalid JSON in request body." });
    }
    console.error("Help Desk error:", err.message);
    return res.status(500).json({ success: false, error: "Internal server error." });
  });

  return app;
}

if (require.main === module) {
  const app = createHelpDeskApp(DEFAULT_DATA_FILE);
  app.listen(PORT, () => {
    console.log(`Campus Help Desk running at http://localhost:${PORT}/`);
  });
}

module.exports = { createHelpDeskApp };
