/**
 * Experiment 8: Equivalent `mongosh` Commands for `studentDB.students`
 *
 * Run interactively inside `mongosh` OR execute with:
 *   mongosh --file mongosh-commands.js
 */

const studentDb = db.getSiblingDB("studentDB");

// 1. Insert 5 student records
studentDb.students.insertMany([
  { name: "Aarav Sharma", age: 19, course: "B.Tech CSE", semester: 3 },
  { name: "Priya Verma", age: 21, course: "B.Tech IT", semester: 5 },
  { name: "Rohan Mehta", age: 22, course: "B.Tech CSE", semester: 7 },
  { name: "Sneha Nair", age: 20, course: "BCA", semester: 3 },
  { name: "Vikram Rao", age: 23, course: "B.Tech ECE", semester: 7 },
]);

// 2. Find all students older than 20
print("--- Students older than 20 ---");
printjson(studentDb.students.find({ age: { $gt: 20 } }).toArray());

// 3. Update a student's age using $set
studentDb.students.updateOne(
  { name: "Aarav Sharma" },
  { $set: { age: 21 } }
);
print("--- Updated Aarav Sharma ---");
printjson(studentDb.students.findOne({ name: "Aarav Sharma" }));

// 4. Delete one student
studentDb.students.deleteOne({ name: "Sneha Nair" });
print("--- Remaining students ---");
printjson(studentDb.students.find({}).toArray());
