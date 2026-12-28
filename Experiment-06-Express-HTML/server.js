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

// Escape HTML characters to prevent reflected XSS in 404 message
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// 404 fallback for any undefined route
app.use((req, res) => {
  res
    .status(404)
    .type("html")
    .send(
      `<!DOCTYPE html>
      <html lang="en">
      <head><meta charset="UTF-8"><title>404 Not Found</title></head>
      <body style="font-family: Arial, sans-serif; text-align: center; padding: 3rem;">
        <h1>404 - Page Not Found</h1>
        <p>The page <code>${escapeHtml(req.path)}</code> does not exist.</p>
        <a href="/">Go back to Home</a>
      </body>
      </html>`
    );
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Express HTML Server running at http://localhost:${PORT}/`);
    console.log("Available routes: /, /about, /contact");
    console.log("Press Ctrl+C to stop the server.");
  });
}

module.exports = app;
