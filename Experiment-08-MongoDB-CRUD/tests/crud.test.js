const test = require("node:test");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const path = require("node:path");
const { MongoClient } = require("mongodb");

test("MongoDB CRUD script runs all 4 operations in an isolated test collection", async () => {
  const testCollection = `students_test_${Date.now()}`;
  const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/studentDB";
  const dbName = process.env.DB_NAME || "studentDB";

  try {
    const output = execFileSync("node", [path.join(__dirname, "..", "crud.js")], {
      encoding: "utf8",
      env: { ...process.env, COLLECTION_NAME: testCollection },
    });
    assert.match(output, /\[1\. INSERT\] Inserted 5 student records/);
    assert.match(output, /\[2\. FIND\] Students older than 20:/);
    assert.match(output, /\[3\. UPDATE\] Matched: 1, Modified: 1/);
    assert.match(output, /\[4\. DELETE\] Deleted count: 1/);
    assert.match(output, new RegExp(`Total documents in ${dbName}\\.${testCollection}: 4`));
  } finally {
    const client = new MongoClient(mongoUri, { serverSelectionTimeoutMS: 5000 });
    try {
      await client.connect();
      await client.db(dbName).collection(testCollection).drop().catch(() => {});
    } finally {
      await client.close();
    }
  }
});
