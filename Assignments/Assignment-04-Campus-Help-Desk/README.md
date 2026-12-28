# Assignment 4 – Campus Help Desk (Express + JSON Storage)

## 1. Aim
To build a full-stack Campus Help Desk web application using **Express.js** and asynchronous **JSON file storage (`requests.json`)** supporting full CRUD operations, validation, status updates, and filtering.

## 2. Theory
- **Asynchronous File I/O (`fs.promises`)**: Using `fs.promises.readFile()` and `writeFile()` with `async`/`await` avoids blocking the Node.js event loop while reading or persisting tickets to `requests.json`.
- **RESTful Ticket Lifecycle**: Requests move through controlled statuses (`Open`, `In Progress`, `Resolved`, `Closed`) via `GET`, `POST`, `PUT`, and `DELETE` endpoints on `/api/requests`.
- **Safe Frontend Rendering**: The UI uses `document.createElement()` and `textContent` so user-submitted descriptions can never inject HTML/JS.

## 3. Technologies Used
- Node.js, Express (`^4.21.2`), `node:fs` (`promises`)
- HTML5, CSS3, Vanilla JavaScript (`fetch`)
- Built-in `node:test`

## 4. Procedure / Steps
1. Create `requests.json` with 2 sample campus tickets.
2. Implement `server.js` using `createHelpDeskApp(dataFile)` with all 5 REST endpoints, validation, and async file helpers.
3. Build `public/index.html`, `public/styles.css`, and `public/app.js` for submitting, viewing, filtering, updating status, and deleting requests.
4. Test all CRUD and validation paths using an isolated temp JSON file in `tests/helpdesk.test.js`.

## 5. Complete Implementation Details
- [server.js](./server.js) — Express API, validation rules, and async JSON persistence.
- [requests.json](./requests.json) — Persistent ticket storage.
- [public/index.html](./public/index.html), [public/styles.css](./public/styles.css), [public/app.js](./public/app.js) — Frontend UI.
- [tests/helpdesk.test.js](./tests/helpdesk.test.js) — Automated integration tests.

## 6. How to Install Dependencies
```bash
cd Assignments/Assignment-04-Campus-Help-Desk
npm install
```

## 7. How to Run the Project
```bash
npm start
# Or auto-reload:
npm run dev
```
Open `http://localhost:5104/`.

Run automated tests:
```bash
npm test
```

## 8. Expected Output
- Existing tickets appear with category badges, status dropdowns, and delete buttons.
- Submitting a new request returns `201 Created`, appends to `requests.json`, and updates the list immediately.
- Changing the status dropdown sends `PUT /api/requests/:id` and persists the new status.
- Filtering by status (`?status=Resolved`) shows matching tickets only.
- Clicking **Delete** removes the ticket and updates `requests.json`.

## 9. Result
The Campus Help Desk application was built with Express, asynchronous `fs.promises` persistence, full CRUD endpoints, safe DOM rendering, and passing integration tests.

## 10. Screenshots
*Automated browser screenshots could not be captured in this terminal-only session. To capture screenshots:*
1. Run `npm start` and open `http://localhost:5104/`.
2. Save screenshots to `screenshots/`:
   - `![Help Desk Form & Tickets](./screenshots/dashboard.png)`
   - `![Status Filter](./screenshots/filtered.png)`
