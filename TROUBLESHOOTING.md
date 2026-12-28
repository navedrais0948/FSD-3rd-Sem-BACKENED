# Troubleshooting Guide

Common setup and runtime issues for the 10 FSD MERN Stack practicals on **Windows 11**, **macOS**, and **Linux**.

---

## 1. `mongosh` Is Not Recognized in PowerShell / CMD
- After installing `mongosh` via `winget` or MSI, **open a brand-new terminal** so Windows reloads your updated `PATH`.
- Check installation path: `C:\Users\<YourUser>\AppData\Local\Programs\mongosh\mongosh.exe`.

## 2. `connect ECONNREFUSED 127.0.0.1:27017`
- Verify the MongoDB Windows service is running:
  ```powershell
  Get-Service MongoDB
  Start-Service MongoDB   # Run in elevated PowerShell if Stopped
  ```
- Verify port `27017` is listening:
  ```powershell
  Get-NetTCPConnection -LocalPort 27017
  ```
- If using **MongoDB Atlas**, confirm your `.env` `MONGO_URI` is valid and your current IP is allowlisted under **Network Access**.

## 3. `curl` Fails in Windows PowerShell
- Windows PowerShell aliases `curl` to `Invoke-WebRequest`. Always use **`curl.exe`** for POSIX-style `curl` flags (`-X POST`, `-H`, `-d`).
- Or use **Postman** / **Thunder Client** by importing the included `postman-collection.json` files.

## 4. `EADDRINUSE` (Port Already in Use)
- Default ports used by each experiment:
  - Exp 3: `3000`
  - Exp 5: `3001`
  - Exp 6: `3002`
  - Exp 4: `4000`
  - Exp 9: `5000`
- Override the port temporarily via `PORT`:
  ```powershell
  $env:PORT=5055; node Experiment-09-Student-REST-API/server.js
  ```

## 5. `MONGO_URI is not set` in Experiment 9
- Copy `.env.example` to `.env` inside `Experiment-09-Student-REST-API/` (or the repo root):
  ```powershell
  Copy-Item Experiment-09-Student-REST-API/.env.example Experiment-09-Student-REST-API/.env
  ```
- Never commit `.env` to Git.

## 6. MongoDB `409 Conflict` Duplicate Email Error
- The `email` field in Experiment 9 is `unique: true` (sparse, so omitting `email` is allowed for multiple students). Use a unique email address when testing `POST /students`.

## 7. GraphQL `POST /graphql` Returns 400
- Ensure header `Content-Type: application/json` is set.
- Ensure the JSON body contains a `"query"` string field.
