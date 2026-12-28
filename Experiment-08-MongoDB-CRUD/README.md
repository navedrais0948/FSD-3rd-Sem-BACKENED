# Experiment 8: MongoDB CRUD Operations

## Aim
To perform Create, Read, Update, and Delete (CRUD) operations on the **`studentDB.students`** collection:
1. Insert 5 student records.
2. Find all students older than 20.
3. Update a student's age using `$set`.
4. Delete one student.

## Theory
MongoDB provides expressive query and update operators through both **`mongosh`** and the official **`mongodb` Node.js driver**:
- **`insertMany([...])`** — inserts multiple documents in a single operation.
- **`find({ age: { $gt: 20 } })`** — filters documents using the `$gt` (greater than) comparison operator.
- **`updateOne(filter, { $set: { age: 21 } })`** — updates specific fields without overwriting the entire document.
- **`deleteOne(filter)`** — removes the first matching document.

## Procedure
1. Complete Experiment 7 so a local MongoDB server or MongoDB Atlas cluster is available.
2. Open a terminal inside `Experiment-08-MongoDB-CRUD/`.
3. Install dependencies and configure environment variables:
   ```bash
   npm install
   Copy-Item .env.example .env   # Windows PowerShell (use cp on Bash)
   ```
   Edit `.env` with your real `MONGO_URI` (leave `DB_NAME=studentDB`). Never commit `.env`.
4. Run the Node.js script:
   ```bash
   npm start
   # or
   node crud.js
   ```
5. Alternatively, run the equivalent shell script directly in `mongosh`:
   ```bash
   mongosh --file mongosh-commands.js
   ```

## Code
- [crud.js](./crud.js) — Official `mongodb` driver + `dotenv` script performing all 4 CRUD operations and closing the client cleanly.
- [mongosh-commands.js](./mongosh-commands.js) — Equivalent raw `mongosh` commands.
- [.env.example](./.env.example) — Safe placeholder configuration template (no real credentials).

## Output (Verified on Live MongoDB Server 8.0.23)
```text
Connecting to MongoDB database "studentDB"...
Connected successfully!

[1. INSERT] Inserted 5 student records into studentDB.students.

[2. FIND] Students older than 20:
[
  { "_id": "6b327c21d2d40da190d98157", "name": "Priya Verma", "age": 21, "course": "B.Tech IT", "semester": 5 },
  { "_id": "6b327c21d2d40da190d98158", "name": "Rohan Mehta", "age": 22, "course": "B.Tech CSE", "semester": 7 },
  { "_id": "6b327c21d2d40da190d9815a", "name": "Vikram Rao", "age": 23, "course": "B.Tech ECE", "semester": 7 }
]

[3. UPDATE] Matched: 1, Modified: 1
Updated record:
{ "_id": "6b327c21d2d40da190d98156", "name": "Aarav Sharma", "age": 21, "course": "B.Tech CSE", "semester": 3 }

[4. DELETE] Deleted count: 1 (Sneha Nair)

[FINAL STATE] Total documents in studentDB.students: 4
```

## Result
All four MongoDB CRUD operations (`insertMany`, `find` with `$gt`, `updateOne` with `$set`, and `deleteOne`) ran and passed against live local MongoDB `8.0.23` (`mongodb://127.0.0.1:27017/studentDB`).

## MongoDB Operator Cheatsheet
| Operator | Purpose | Example |
| :--- | :--- | :--- |
| `$gt` / `$gte` | Greater than / greater or equal | `{ age: { $gt: 20 } }` |
| `$lt` / `$lte` | Less than / less or equal | `{ age: { $lt: 22 } }` |
| `$in` | Matches any value in array | `{ name: { $in: ["Aarav", "Priya"] } }` |
| `$set` | Updates specific fields only | `{ $set: { age: 21 } }` |
| `$unset` | Removes a field from document | `{ $unset: { tempFlag: "" } }` |

> **Reliable Testing:** Automated tests run with `COLLECTION_NAME=students_test_<timestamp>` so your real `studentDB.students` records are never disturbed and the temporary test collection is dropped automatically.
