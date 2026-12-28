# Assignment 2 – Product REST API (Express + React/Vite)

## 1. Aim
To build a full-stack Product Catalog featuring a REST API in **Node.js + Express** (`backend/`) and a clean **React + Vite** user interface (`frontend/`), clearly separated and connected over HTTP.

## 2. Theory
- **REST API**: Exposes resource endpoints (`/api/products`) mapped to HTTP verbs (`GET`, `POST`, `PUT`, `DELETE`) with standard status codes (`200`, `201`, `400`, `404`, `500`).
- **MVC-style Separation**: `models/` manages the product data and validation, `controllers/` handles HTTP logic, and `routes/` maps URLs to controllers.
- **Vite Dev Proxy**: `vite.config.js` forwards `/api` requests from `http://localhost:5173` to `http://127.0.0.1:5102`, avoiding CORS friction during development.

## 3. Technologies Used
- **Backend:** Node.js, Express (`^4.21.2`), built-in `node:test`
- **Frontend:** React (`^18.3.1`), Vite (`^6.0.5`), CSS3

## 4. Procedure / Steps
1. Create `backend/` with `models/productModel.js`, `controllers/productController.js`, `routes/productRoutes.js`, and `server.js`.
2. Implement all five REST endpoints (`GET /api/products`, `GET /api/products/:id`, `POST /api/products`, `PUT /api/products/:id`, `DELETE /api/products/:id`).
3. Create `frontend/` with Vite + React (`App.jsx`, `index.css`, `vite.config.js` proxy).
4. Write backend integration tests in `backend/tests/products.test.js`.

## 5. Complete Implementation Details
- [backend/models/productModel.js](./backend/models/productModel.js) — Product store, validation rules, and CRUD helpers.
- [backend/controllers/productController.js](./backend/controllers/productController.js) — Request/response handlers & status codes.
- [backend/routes/productRoutes.js](./backend/routes/productRoutes.js) — `/api/products` router.
- [backend/server.js](./backend/server.js) — Express app with CORS, `/health`, `404`, and error middleware.
- [backend/tests/products.test.js](./backend/tests/products.test.js) — Automated backend API tests.
- [frontend/src/App.jsx](./frontend/src/App.jsx) — React UI for listing, searching, adding, editing, and deleting products.
- [frontend/vite.config.js](./frontend/vite.config.js) — Proxy config forwarding `/api` to backend port `5102`.

## 6. How to Install Dependencies
```bash
cd Assignments/Assignment-02-Product-REST-API/backend
npm install

cd ../frontend
npm install
```

## 7. How to Run the Project
Open **two terminals** inside `Assignments/Assignment-02-Product-REST-API/`:

**Terminal 1 — Backend API (`http://localhost:5102/api/products`):**
```bash
npm start
```

**Terminal 2 — React Frontend (`http://localhost:5173`):**
```bash
npm run dev:frontend
```

**Automated backend tests & production frontend build:**
```bash
npm test
npm run build:frontend
```

## 8. Expected Output
- `GET /api/products` returns `200 OK` with 3 initial sample products.
- `POST /api/products` returns `201 Created` with the newly assigned numeric ID.
- Invalid IDs (`GET /api/products/abc`), malformed JSON, or invalid prices return `400 Bad Request`.
- Missing product IDs return `404 Not Found`.
- React UI renders product cards and supports live create, edit, search, and delete operations.

## 9. Result
The Product REST API backend and React + Vite frontend were implemented with clean separation, validation, error handling, automated backend tests, and verified frontend production build.

## 10. Screenshots
*Automated browser screenshots could not be captured in this terminal-only session. To capture screenshots for your lab file:*
1. Run backend + frontend and open `http://localhost:5173/`.
2. Save screenshots to `screenshots/`:
   - `![Product Catalog](./screenshots/catalog.png)` *(initial product cards)*
   - `![Add or Edit Product](./screenshots/edit-form.png)` *(editing an existing product)*
   - `![Postman API Response](./screenshots/api-test.png)` *(GET /api/products response)*
