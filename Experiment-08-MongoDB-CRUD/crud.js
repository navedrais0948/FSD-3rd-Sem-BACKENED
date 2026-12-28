/**
 * Experiment 8: MongoDB CRUD Operations on `studentDB.students`
 *
 * Operations performed:
 *   1. Insert 5 student records
 *   2. Find all students older than 20
 *   3. Update a student's age using $set
 *   4. Delete one student
 *
 * Configuration:
 *   Reads MONGO_URI and DB_NAME from `.env` (in this folder or project root).
 *   Defaults to local MongoDB: mongodb://127.0.0.1:27017 / studentDB
 */

const path = require("path");
const { MongoClient } = require("mongodb");
const dotenv = require("dotenv");

// Load local .env first, then fall back to root .env if present
dotenv.config({ path: path.join(__dirname, ".env") });
dotenv.config({ path: path.join(__dirname, "..", ".env") });

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
const DB_NAME = process.env.DB_NAME || "studentDB";
const COLLECTION_NAME = process.env.COLLECTION_NAME || "students";

// Five sample student documents to insert
const sampleStudents = [
  { name: "Aarav Sharma", age: 19, course: "B.Tech CSE", semester: 3 },
  { name: "Priya Verma", age: 21, course: "B.Tech IT", semester: 5 },
  { name: "Rohan Mehta", age: 22, course: "B.Tech CSE", semester: 7 },
  { name: "Sneha Nair", age: 20, course: "BCA", semester: 3 },
  { name: "Vikram Rao", age: 23, course: "B.Tech ECE", semester: 7 },
];

async function runMongoCRUD() {
  const client = new MongoClient(MONGO_URI, {
    serverSelectionTimeoutMS: 5000,
  });

  try {
    console.log(`Connecting to MongoDB database "${DB_NAME}"...`);
    await client.connect();
    console.log("Connected successfully!\n");

    const db = client.db(DB_NAME);
    const studentsCollection = db.collection(COLLECTION_NAME);

    // Clear previously inserted sample records with the same names so re-running stays clean
    const sampleNames = sampleStudents.map((s) => s.name);
    await studentsCollection.deleteMany({ name: { $in: sampleNames } });

    // 1. INSERT 5 student records
    const insertResult = await studentsCollection.insertMany(sampleStudents);
    console.log(
      `[1. INSERT] Inserted ${insertResult.insertedCount} student records into ${DB_NAME}.${COLLECTION_NAME}.`
    );

    // 2. FIND all students older than 20 ($gt: 20)
    const olderStudents = await studentsCollection
      .find({ age: { $gt: 20 } })
      .toArray();
    console.log("\n[2. FIND] Students older than 20:");
    console.log(JSON.stringify(olderStudents, null, 2));

    // 3. UPDATE a student's age using $set
    const updateResult = await studentsCollection.updateOne(
      { name: "Aarav Sharma" },
      { $set: { age: 21 } }
    );
    console.log(
      `\n[3. UPDATE] Matched: ${updateResult.matchedCount}, Modified: ${updateResult.modifiedCount}`
    );

    const updatedStudent = await studentsCollection.findOne({ name: "Aarav Sharma" });
    console.log("Updated record:", JSON.stringify(updatedStudent, null, 2));

    // 4. DELETE one student
    const deleteResult = await studentsCollection.deleteOne({ name: "Sneha Nair" });
    console.log(`\n[4. DELETE] Deleted count: ${deleteResult.deletedCount} (Sneha Nair)`);

    // Show final records remaining in the collection
    const remainingStudents = await studentsCollection.find({}).toArray();
    console.log(`\n[FINAL STATE] Total documents in ${DB_NAME}.${COLLECTION_NAME}: ${remainingStudents.length}`);
    console.log(JSON.stringify(remainingStudents, null, 2));
  } catch (error) {
    console.error("\nMongoDB CRUD Error:", error.message);
    console.error(
      "Tip: Ensure MongoDB is running locally on port 27017 OR set a valid MONGO_URI in your .env file."
    );
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}

runMongoCRUD();
