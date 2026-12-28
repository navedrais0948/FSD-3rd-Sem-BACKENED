/**
 * Experiment 6: Express.js Server Serving HTML Pages using the `fs` Module
 *
 * Routes:
 *   GET /         -> public/index.html
 *   GET /about    -> public/about.html
 *   GET /contact  -> public/contact.html
 *   *             -> 404 Not Found HTML page
 */

const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3002;
const PUBLIC_DIR = path.join(__dirname, "public");

// Baseline security header
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  next();
});

// Helper function that reads an HTML file with fs.readFile and sends it
function serveHtmlPage(res, fileName, statusCode = 200) {
  const filePath = path.join(PUBLIC_DIR, fileName);

  fs.readFile(filePath, "utf8", (err, htmlContent) => {
    if (err) {
      console.error(`Error reading ${fileName}:`, err.message);
      return res
        .status(500)
        .type("html")
        .send("<h1>500 Internal Server Error</h1><p>Unable to load requested page.</p>");
    }

    res.status(statusCode).type("html").send(htmlContent);
  });
}

// Route: Home Page
app.get("/", (req, res) => {
  serveHtmlPage(res, "index.html");
});

// Route: About Page
app.get("/about", (req, res) => {
  serveHtmlPage(res, "about.html");
});

// Route: Contact Page
app.get("/contact", (req, res) => {
  serveHtmlPage(res, "contact.html");
});

// Route: Health Check JSON
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", service: "experiment-06-express-html" });
});

// Escape HTML characters to prevent reflected XSS in 404 message
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// 404 fallback using public/404.html template loaded via fs
app.use((req, res) => {
  const templatePath = path.join(PUBLIC_DIR, "404.html");
  fs.readFile(templatePath, "utf8", (err, template) => {
    if (err) {
      return res.status(404).type("text").send("404 - Page Not Found");
    }
    const html = template.replace("{{REQUEST_PATH}}", escapeHtml(req.path));
    return res.status(404).type("html").send(html);
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Express HTML Server running at http://localhost:${PORT}/`);
    console.log("Available routes: /, /about, /contact");
    console.log("Press Ctrl+C to stop the server.");
  });
}

module.exports = app;
