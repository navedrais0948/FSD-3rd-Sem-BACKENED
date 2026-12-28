# Experiment 3: Basic HTTP Server

## Aim
To create a basic local HTTP server using Node.js's built-in `http.createServer()` method that responds with `"Hello World"`, appropriate HTTP headers, and proper status codes.

## Theory
The Node.js **`http`** module allows building web servers without external frameworks. `http.createServer((req, res) => { ... })` creates a server instance that executes the callback for every incoming HTTP request:
- `req` (IncomingMessage) holds the request method (`GET`), URL (`/`), and headers.
- `res` (ServerResponse) sends the HTTP status code (`200 OK` or `404 Not Found`), headers (`Content-Type`, `Content-Length`, `X-Powered-By`), and body (`res.end()`).
- `server.listen(PORT, HOST)` binds the server to a local address and port.

## Procedure
1. Open a terminal inside `Experiment-03-HTTP-Server/`.
2. Start the server (no external dependencies required):
   ```bash
   npm start
   # or
   node server.js
   ```
3. Open `http://127.0.0.1:3000/` in a browser or test with `curl`:
   ```bash
   # On Windows PowerShell use curl.exe; on Bash/macOS use curl
   curl.exe -i http://127.0.0.1:3000/
   curl.exe -i http://127.0.0.1:3000/unknown
   ```
4. Press `Ctrl+C` to stop the server.

## Code
- [server.js](./server.js) — Built-in `http.createServer()` handling `GET /` (`200 OK`) and unknown routes (`404 Not Found`).

## Output (Verified on Node.js v24.13.1)
Console output on startup:
```text
HTTP Server running at http://127.0.0.1:3000/
Press Ctrl+C to stop the server.
```

Verified HTTP responses:
```text
GET /        -> Status: 200 | Content-Type: text/plain; charset=utf-8 | Body: "Hello World"
GET /unknown -> Status: 404 | Body: "404 Not Found"
```

## Result
The basic Node.js HTTP server ran locally, returned `"Hello World"` with status `200 OK` and appropriate headers for `/`, and returned `404 Not Found` for undefined paths.
