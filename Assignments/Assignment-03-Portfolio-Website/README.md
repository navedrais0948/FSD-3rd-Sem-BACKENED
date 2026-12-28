# Assignment 3 – Portfolio Website (HTML, CSS & Express)

## 1. Aim
To design and serve a clean, responsive personal student portfolio website containing **Home, About, Skills, Projects, and Contact** sections using HTML5, CSS3, and Express.js.

## 2. Theory
Express.js serves static frontend files (HTML, CSS, images) using `express.static(path.join(__dirname, "public"))`. Using `path.join()` with `__dirname` ensures cross-platform path compatibility across **Windows, macOS, and Linux**. Responsive CSS Grid (`repeat(auto-fit, minmax(...))`) and fluid typography (`clamp()`) adapt the layout cleanly to desktops, tablets, and phones without heavy CSS frameworks.

## 3. Technologies Used
- Node.js & Express (`^4.21.2`)
- HTML5 & responsive CSS3 (no external CSS frameworks)
- Built-in `node:test` for route verification

## 4. Procedure / Steps
1. Create `public/index.html` with semantic sections (`#home`, `#about`, `#skills`, `#projects`, `#contact`) and a sticky navigation bar.
2. Create `public/styles.css` with responsive grid layouts and accessible contrast.
3. Create `server.js` using `express.static(path.join(__dirname, "public"))`, `/health`, and a `404` handler.
4. Add automated tests verifying HTML sections, CSS serving, `/health`, and `404` fallback.

## 5. Complete Implementation Details
- [server.js](./server.js) — Cross-platform Express static server.
- [public/index.html](./public/index.html) — Portfolio markup with navigation and all 5 required sections.
- [public/styles.css](./public/styles.css) — Clean responsive stylesheet.
- [tests/portfolio.test.js](./tests/portfolio.test.js) — Route and static asset tests.

## 6. How to Install Dependencies
```bash
cd Assignments/Assignment-03-Portfolio-Website
npm install
```

## 7. How to Run the Project
```bash
npm start
# Or auto-reload:
npm run dev
```
Visit `http://localhost:5103/` in your browser.

Run automated tests:
```bash
npm test
```

## 8. Expected Output
- `GET /` serves the responsive portfolio page with all 5 sections and working anchor links.
- `GET /styles.css` returns `200 OK` with `Content-Type: text/css`.
- `GET /health` returns `{ "status": "ok", "service": "portfolio-website" }`.
- Undefined routes return `404 Not Found`.

## 9. Result
The responsive student portfolio website was successfully built and served using Express.js with cross-platform static file paths and passing route tests.

## 10. Screenshots
*Automated browser screenshots could not be captured in this terminal-only session. To add screenshots:*
1. Run `npm start` and open `http://localhost:5103/`.
2. Save screenshots to `screenshots/`:
   - `![Hero & Navigation](./screenshots/hero.png)`
   - `![Skills & Projects](./screenshots/projects.png)`
   - `![Mobile Responsive View](./screenshots/mobile.png)`
