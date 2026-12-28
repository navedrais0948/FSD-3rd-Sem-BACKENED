/**
 * Assignment 2 Backend: Product REST API using Node.js and Express.
 */

const express = require("express");
const productRoutes = require("./routes/productRoutes");

const app = express();
const PORT = Number(process.env.PORT || 5102);

// Parse JSON request bodies
app.use(express.json());

// Basic security & CORS headers
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  return next();
});

app.get("/health", (req, res) => {
  res.status(200).json({ success: true, status: "ok", service: "product-rest-api" });
});

app.use("/api/products", productRoutes);

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ success: false, error: `Route ${req.method} ${req.originalUrl} not found.` });
});

// Centralized error handler (including invalid JSON syntax)
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ success: false, error: "Invalid JSON syntax in request body." });
  }
  console.error("Unhandled error:", err.message);
  return res.status(500).json({ success: false, error: "Internal server error." });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Product REST API running at http://localhost:${PORT}/api/products`);
  });
}

module.exports = app;
