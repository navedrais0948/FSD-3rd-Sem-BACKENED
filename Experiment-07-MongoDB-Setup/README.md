# Experiment 7: MongoDB Database Setup (`studentDB.students`)

## Aim
To set up MongoDB locally or on MongoDB Atlas, create the database **`studentDB`** and the collection **`students`**, and verify connectivity securely without hardcoding credentials.

## Theory
**MongoDB** is a NoSQL document-oriented database that stores data as JSON-like **BSON** documents inside **collections** (analogous to tables) grouped into **databases**. It can be run:
- **Locally** using MongoDB Community Server and `mongosh` (or MongoDB Compass GUI).
- **In the Cloud** using **MongoDB Atlas** (free M0 tier), accessed via an encrypted `mongodb+srv://` connection URI.

Connection strings containing usernames/passwords should always be stored in environment variables (`.env`), never hardcoded in source code or committed to Git.

## Procedure

### Option A: Local MongoDB Setup
1. Install **MongoDB Community Server** (with **Install MongoDB as a Service** checked) and **MongoDB Shell (`mongosh`)**. Optionally install **MongoDB Compass**.
2. Verify installation and service:
   ```powershell
   mongod --version
   mongosh --version
   Get-Service MongoDB
   ```
3. Connect and create `studentDB` and `students`:
   ```bash
   mongosh
   ```
   ```javascript
   use studentDB
   db.createCollection("students")
   show dbs
   show collections
   ```
   Or execute the provided helper script:
   ```bash
   mongosh --file Experiment-07-MongoDB-Setup/setup.mongosh.js
   ```

> **Note:** MongoDB displays a database in `show dbs` only after it contains at least one collection or document.

### Option B: MongoDB Atlas Setup (Cloud Free Tier)
1. Sign up at [https://www.mongodb.com/atlas](https://www.mongodb.com/atlas) and create a project (e.g., `FSD-Practicals`).
2. Click **Build a Database** -> **M0 (Free)** -> select a region -> **Create Deployment**.
3. Under **Database Access**, create a username and password (store them securely; do NOT paste them into code or chat).
4. Under **Network Access**, add your current IP (or `0.0.0.0/0` temporarily for lab testing only).
5. Under **Clusters -> Browse Collections -> Add My Own Data**, create:
   - **Database:** `studentDB`
   - **Collection:** `students`
6. Click **Connect -> Drivers -> Node.js** and copy the URI format into your local `.env` file:
   ```text
   mongodb+srv://<username>:<password>@<cluster-url>/studentDB?retryWrites=true&w=majority
   ```

### Verification Commands
```bash
# Dependency-free TCP port check
node Experiment-07-MongoDB-Setup/verify-connection.js

# Local
mongosh "mongodb://127.0.0.1:27017/studentDB" --eval "db.getCollectionNames()"

# Atlas (prompts securely for password)
mongosh "mongodb+srv://<cluster-url>/studentDB" --username "<username>"
```

### Windows Service Management (PowerShell)
```powershell
Get-Service MongoDB          # Check status
Start-Service MongoDB        # Start service (requires Administrator)
Stop-Service MongoDB         # Stop service (requires Administrator)
Restart-Service MongoDB      # Restart service (requires Administrator)
```

## Code
- [setup.mongosh.js](./setup.mongosh.js) — Runnable `mongosh` script that creates `studentDB.students` if missing and prints database, collections, and document count.
- [verify-connection.js](./verify-connection.js) — Zero-dependency Node.js script checking TCP reachability on `127.0.0.1:27017`.

## Output (Verified on MongoDB Server 8.0.23 & `mongosh` 2.14.4)
```text
Created collection 'students' in database 'studentDB'.
Database name: studentDB
Collections: ["students"]
Document count in 'students': 0
```

## Result
MongoDB Community Server `8.0.23` (Windows service `MongoDB`, port `27017`) and `mongosh` `2.14.4` are installed locally. Running `setup.mongosh.js` successfully created and verified the **`studentDB`** database and **`students`** collection.
