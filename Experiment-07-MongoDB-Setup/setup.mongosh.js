/**
 * Experiment 7 Helper Script (run with mongosh)
 * Usage: mongosh --file setup.mongosh.js
 *
 * Creates the `studentDB` database and `students` collection if they do not exist,
 * and prints verification details.
 */

const targetDb = db.getSiblingDB("studentDB");

if (!targetDb.getCollectionNames().includes("students")) {
  targetDb.createCollection("students");
  print("Created collection 'students' in database 'studentDB'.");
} else {
  print("Collection 'students' already exists in database 'studentDB'.");
}

print("Database name:", targetDb.getName());
print("Collections:", JSON.stringify(targetDb.getCollectionNames()));
print("Document count in 'students':", targetDb.students.countDocuments());
