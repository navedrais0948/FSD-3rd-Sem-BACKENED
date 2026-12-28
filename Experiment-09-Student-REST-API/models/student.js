/**
 * Mongoose Schema and Model for a Student document.
 * Explicitly mapped to the `students` collection inside `studentDB`.
 */

const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Student name is required."],
      trim: true,
      minlength: [2, "Name must be at least 2 characters long."],
      maxlength: [100, "Name cannot exceed 100 characters."],
    },
    age: {
      type: Number,
      required: [true, "Student age is required."],
      min: [1, "Age must be at least 1."],
      max: [120, "Age cannot exceed 120."],
    },
    course: {
      type: String,
      required: [true, "Course is required."],
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      unique: true,
      sparse: true, // Allows multiple documents without an email field
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please provide a valid email address."],
    },
  },
  {
    timestamps: true,
    collection: "students",
  }
);

const Student = mongoose.model("Student", studentSchema);

module.exports = Student;
