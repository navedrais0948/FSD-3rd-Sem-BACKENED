# Security Practices

This repository follows baseline web and API security practices suitable for educational Full Stack Development projects.

## Practices Implemented
1. **No Hardcoded Credentials:** All MongoDB URIs and secrets belong in local `.env` files, which are ignored by `.gitignore`. Only placeholder `.env.example` templates are committed.
2. **XSS Prevention:**
   - Server-rendered HTML escapes user input with `escapeHtml()` (Experiment 6, Assignment 1).
   - Client-side DOM updates use `textContent` instead of `innerHTML` for user/API strings (Assignments 4 & 5).
3. **Path Traversal Protection:** Assignment 5 (`GET /download/:file` and `GET /api/notes/:file`) enforces a strict `.txt` allowlist regex, `path.basename()` equality, and `path.resolve()` prefix checks inside `notes/`.
4. **Input Validation & Bounds Checking:** Express controllers and middleware validate types, lengths, emails, age bounds (`1–120`), prices, stocks, and MongoDB ObjectIds before mutating data.
5. **Baseline HTTP Security Headers:** Projects include `X-Content-Type-Options: nosniff`, and where appropriate `X-Frame-Options: DENY` and `Referrer-Policy`.
6. **Dependency Hygiene:** `node_modules/` and build artifacts (`dist/`) are excluded from Git and verified via CI.
