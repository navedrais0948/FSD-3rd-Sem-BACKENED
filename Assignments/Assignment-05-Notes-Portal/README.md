# Assignment 5 – Notes Portal (Node.js + Express)

## 1. Aim
To create a Notes Portal using Node.js and Express.js that lists downloadable `.txt` study notes (FSD, JavaScript, React), serves them safely via `res.download()`, and strictly blocks path traversal attacks.

## 2. Theory
- **Path Traversal Protection**: Untrusted URL parameters like `../package.json` or `%2e%2e%2fserver.js` can trick servers into exposing private files. Combining a strict allowlist regex (`^[a-zA-Z0-9][a-zA-Z0-9._-]*\.txt$`), `path.basename()`, and checking `resolved.startsWith(notesDir + path.sep)` eliminates this risk.
- **File Downloads**: Express's `res.download()` sets `Content-Disposition: attachment` so browsers download the file cleanly.

## 3. Technologies Used
- Node.js, Express (`^4.21.2`), `node:fs` (`promises`), `node:path`
- HTML5, CSS3, Vanilla JavaScript (`fetch`)
- Built-in `node:test`

## 4. Procedure / Steps
1. Create 3 sample `.txt` notes inside `notes/` (`fsd-overview.txt`, `javascript-fundamentals.txt`, `react-basics.txt`).
2. Implement `resolveSafeNotePath()`, `GET /api/notes`, and `GET /download/:file` in `server.js`.
3. Create `public/index.html`, `public/styles.css`, and `public/app.js` displaying note cards and download buttons.
4. Write security and functional tests in `tests/notes.test.js`.

## 5. Complete Implementation Details
- [server.js](./server.js) — Express server with strict filename validation & safe downloads.
- [notes/](./notes/) — Sample `.txt` study notes for FSD, JavaScript, and React.
- [public/index.html](./public/index.html), [public/styles.css](./public/styles.css), [public/app.js](./public/app.js) — Frontend UI.
- [tests/notes.test.js](./tests/notes.test.js) — Functional and path-traversal security tests.

## 6. How to Install Dependencies
```bash
cd Assignments/Assignment-05-Notes-Portal
npm install
```

## 7. How to Run the Project
```bash
npm start
# Or auto-reload:
npm run dev
```
Open `http://localhost:5105/`.

Run automated tests:
```bash
npm test
```

## 8. Expected Output
- Home page displays 3 note cards (**Fsd Overview**, **Javascript Fundamentals**, **React Basics**) with file sizes and **Download Note** buttons.
- Clicking **Download Note** triggers a browser download of the `.txt` file (`200 OK`, `Content-Disposition: attachment`).
- Requesting `/download/does-not-exist.txt` returns `404 Not Found`.
- Requesting `/download/..%2Fpackage.json` or `/download/server.js` returns `400 Bad Request`.

## 9. Result
The Notes Portal was built with Express, safe `.txt` note listing and downloading, strict path traversal protection, and passing automated security tests.

## 10. Screenshots
*Automated browser screenshots could not be captured in this terminal-only session. To capture screenshots:*
1. Run `npm start` and open `http://localhost:5105/`.
2. Save screenshots to `screenshots/`:
   - `![Notes Portal Cards](./screenshots/notes.png)`
   - `![Downloaded File](./screenshots/download.png)`
