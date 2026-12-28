/**
 * Assignment 3: Personal Portfolio Website served with Express.js.
 * Uses path.join(__dirname, "public") so static paths work identically on Windows & Linux.
 */

const express = require("express");
const path = require("node:path");

const app = express();
const PORT = Number(process.env.PORT || 5103);
const PUBLIC_DIR = path.join(__dirname, "public");

// Baseline security headers
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});

// Serve static HTML, CSS, and assets cleanly
app.use(express.static(PUBLIC_DIR));

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", service: "portfolio-website" });
});

// Explicit root route serving index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, "index.html"));
});

// 404 fallback
app.use((req, res) => {
  res
    .status(404)
    .type("html")
    .send(
      `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>404 Not Found</title></head>` +
        `<body style="font-family:Arial,sans-serif;text-align:center;padding:4rem;">` +
        `<h1>404 - Page Not Found</h1><a href="/">Return to Portfolio</a></body></html>`
    );
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Portfolio Website running at http://localhost:${PORT}/`);
  });
}

module.exports = app;
