# Experiment 6: Express.js Server and HTML Pages

## Aim
To build an Express.js web server that serves separate HTML pages for the `/`, `/about`, and `/contact` routes using Node.js's built-in `fs` module.

## Theory
**Express.js** is a minimal web framework for Node.js that simplifies routing (`app.get()`), middleware, and HTTP responses. Combining Express routes with `fs.readFile()` allows reading static HTML files from disk and sending them with the proper `Content-Type: text/html` header. A final fallback middleware handles undefined routes with a `404` page, escaping the requested path to avoid reflected XSS.

## Procedure
1. Open a terminal inside `Experiment-06-Express-HTML/`.
2. Install dependencies and start the server:
   ```bash
   npm install
   npm start
   ```
3. Open these URLs in your browser:
   - `http://localhost:3002/` (`public/index.html`)
   - `http://localhost:3002/about` (`public/about.html`)
   - `http://localhost:3002/contact` (`public/contact.html`)
4. Visit an undefined route (e.g., `http://localhost:3002/missing`) to verify the `404` page.

## Code
- [server.js](./server.js) — Express server reading HTML files via `fs.readFile` with `500` error handling and XSS-safe `404` response.
- [public/index.html](./public/index.html) — Home page.
- [public/about.html](./public/about.html) — About page.
- [public/contact.html](./public/contact.html) — Contact page.

## Output (Verified on Node.js v24.13.1)
```text
GET /                      -> 200 text/html; charset=utf-8 | contains "Welcome to the Home Page"
GET /about                 -> 200 text/html; charset=utf-8 | contains "About This Practical"
GET /contact               -> 200 text/html; charset=utf-8 | contains "Contact Information"
GET /missing               -> 404 | Page Not Found
GET /<script>alert(1)...   -> 404 | HTML tags escaped properly
```

## Result
The Express.js server successfully served separate HTML pages for `/`, `/about`, and `/contact` using the `fs` module and handled unknown routes safely with a `404` response.
