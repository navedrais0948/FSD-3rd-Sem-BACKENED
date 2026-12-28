# FSD Semester 3 — Additional 5 Assignments

[&larr; Back to Root Repository README](../README.md)

Five independently runnable Full Stack Development assignments stored cleanly inside `Assignments/` without modifying any of the existing 10 practical experiments.

## Overview

| Assignment | Folder | Stack | Default Port | Run Command |
| :--- | :--- | :--- | :--- | :--- |
| **1. Student Records Management System** | [Assignment-01-Student-Records](./Assignment-01-Student-Records/) · [README](./Assignment-01-Student-Records/README.md) | Node.js core (`http`, `fs`, `querystring`) | `5101` | `cd Assignments/Assignment-01-Student-Records && npm start` |
| **2. Product REST API + React UI** | [Assignment-02-Product-REST-API](./Assignment-02-Product-REST-API/) · [README](./Assignment-02-Product-REST-API/README.md) | Express REST API + React (Vite) | API `5102`, UI `5173` | Backend: `npm start` · Frontend: `npm run dev:frontend` |
| **3. Portfolio Website** | [Assignment-03-Portfolio-Website](./Assignment-03-Portfolio-Website/) · [README](./Assignment-03-Portfolio-Website/README.md) | Express + Responsive HTML/CSS | `5103` | `cd Assignments/Assignment-03-Portfolio-Website && npm start` |
| **4. Campus Help Desk** | [Assignment-04-Campus-Help-Desk](./Assignment-04-Campus-Help-Desk/) · [README](./Assignment-04-Campus-Help-Desk/README.md) | Express + async JSON (`requests.json`) | `5104` | `cd Assignments/Assignment-04-Campus-Help-Desk && npm start` |
| **5. Notes Portal** | [Assignment-05-Notes-Portal](./Assignment-05-Notes-Portal/) · [README](./Assignment-05-Notes-Portal/README.md) | Express + `.txt` Downloads | `5105` | `cd Assignments/Assignment-05-Notes-Portal && npm start` |

## Running All Tests

From the **repository root**, you can run every non-DB test suite (including all 5 assignments) or the full suite:
```bash
npm run check       # Syntax & JSON validation across experiments and assignments
npm run test:core   # Experiments 1-6 + Assignments 1-5 (no MongoDB required)
npm test            # All 13 suites (Experiments 1-6, 8, 9 + Assignments 1-5)
```

Or run each assignment individually inside its folder:
```bash
cd Assignments/Assignment-01-Student-Records && npm test
cd Assignments/Assignment-02-Product-REST-API && npm test && npm run build:frontend
cd Assignments/Assignment-03-Portfolio-Website && npm test
cd Assignments/Assignment-04-Campus-Help-Desk && npm test
cd Assignments/Assignment-05-Notes-Portal && npm test
```

*(On Windows PowerShell 5.1, replace `&&` with `;`.)*

## Key Security & Quality Practices
- **XSS Prevention:** Assignment 1 escapes all HTML output; Assignments 4 & 5 build DOM nodes via `textContent`.
- **Path Traversal Protection:** Assignment 5 validates filenames against a strict `.txt` allowlist and verifies the resolved path stays inside `notes/`.
- **Cross-Platform Paths:** Every assignment uses `path.join(__dirname, ...)` for Windows, macOS, and Linux compatibility.
- **No Secrets:** None of the 5 assignments store passwords, API keys, or `.env` secrets.
