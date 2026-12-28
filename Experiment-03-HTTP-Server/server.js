/**
 * Experiment 3: Basic HTTP Server using Node.js `http` module
 *
 * - Uses http.createServer()
 * - Sets proper HTTP status code (200 OK for "/" and 404 Not Found otherwise)
 * - Returns appropriate HTTP response headers
 * - Responds with "Hello World"
 */

const http = require("http");

// Allow overriding the port via environment variable, defaulting to 3000
const PORT = process.env.PORT || 3000;
const HOST = "127.0.0.1";

// Create the HTTP server
const server = http.createServer((req, res) => {
  // Log incoming requests for easy debugging
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);

  // Common security/metadata headers
  res.setHeader("X-Powered-By", "Node.js HTTP Module");

  if (req.url === "/" && req.method === "GET") {
    const responseBody = "Hello World\n";

    // Write status code 200 (OK) and appropriate headers
    res.writeHead(200, {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Length": Buffer.byteLength(responseBody),
    });

    // Send response body and end the response
    res.end(responseBody);
  } else if (req.url === "/health" && req.method === "GET") {
    const healthBody = JSON.stringify({
      status: "ok",
      uptimeSeconds: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
    });

    res.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Length": Buffer.byteLength(healthBody),
    });

    res.end(healthBody);
  } else {
    const notFoundBody = "404 Not Found\n";

    res.writeHead(404, {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Length": Buffer.byteLength(notFoundBody),
    });

    res.end(notFoundBody);
  }
});

// Start listening for connections locally only when executed directly
if (require.main === module) {
  server.listen(PORT, HOST, () => {
    console.log(`HTTP Server running at http://${HOST}:${PORT}/`);
    console.log("Health endpoint available at /health");
    console.log("Press Ctrl+C to stop the server.");
  });
}

module.exports = server;
