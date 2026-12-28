/**
 * Experiment 9: Student REST API using Express.js and MongoDB (Mongoose)
 *
 * Required Endpoints:
 *   POST   /students      -> Add a new student
 *   GET    /students      -> Retrieve all students
 *   GET    /students/:id  -> Retrieve a student by ID (bonus helper)
 *   PUT    /students/:id  -> Update a student by ID
 *   DELETE /students/:id  -> Delete a student by ID
 */

const path = require("path");
const fs = require("fs");
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");

// Load local .env first, then fall back to root .env if present
dotenv.config({ path: path.join(__dirname, ".env") });
dotenv.config({ path: path.join(__dirname, "..", ".env") });

const app = express();
const PORT = process.env.PORT || 5000;

// Parse incoming JSON request bodies
app.use(express.json());

// Welcome / endpoint overview
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Student REST API is running.",
    endpoints: {
      health: "GET /health",
      openapi: "GET /openapi.yaml",
      create: "POST /students",
      list: "GET /students",
      getOne: "GET /students/:id",
      update: "PUT /students/:id",
      remove: "DELETE /students/:id",
    },
  });
});

// Health endpoint reporting MongoDB connection state
app.get("/health", (req, res) => {
  const states = ["disconnected", "connected", "connecting", "disconnecting"];
  const readyState = mongoose.connection.readyState;
  res.status(200).json({
    success: true,
    status: readyState === 1 ? "ok" : "degraded",
    database: states[readyState] || "unknown",
  });
});

// Serve OpenAPI 3.0 specification YAML
app.get("/openapi.yaml", (req, res) => {
  const specPath = path.join(__dirname, "openapi.yaml");
  fs.readFile(specPath, "utf8", (err, content) => {
    if (err) {
      return res.status(500).json({ success: false, error: "Unable to load OpenAPI spec." });
    }
    return res.status(200).type("application/yaml").send(content);
  });
});

// Mount student CRUD routes
app.use("/students", studentRoutes);

// Handle unknown routes (404)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: `Route ${req.method} ${req.originalUrl} not found.`,
  });
});

// Centralized error handling middleware
app.use((err, req, res, next) => {
  // Invalid JSON syntax in request body
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      success: false,
      error: "Invalid JSON syntax in request body.",
    });
  }

  // Mongoose validation error
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      success: false,
      error: messages.join(" "),
    });
  }

  // Mongoose invalid ObjectId cast error
  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      error: "Invalid resource ID format.",
    });
  }

  // Duplicate key error (e.g., duplicate email)
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || "field";
    return res.status(409).json({
      success: false,
      error: `A student with this ${field} already exists.`,
    });
  }

  console.error("Unhandled server error:", err.message);
  return res.status(500).json({
    success: false,
    error: "Internal server error.",
  });
});

// Start server after connecting to MongoDB (only when executed directly)
async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Student REST API running at http://localhost:${PORT}/`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  startServer();
}

module.exports = app;
