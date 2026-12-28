/**
 * Student Controller — handles CRUD logic for /students endpoints.
 */

const mongoose = require("mongoose");
const Student = require("../models/student");

// Helper to check if a route param is a valid MongoDB ObjectId
function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

// POST /students — Add a new student
async function createStudent(req, res, next) {
  try {
    const { name, age, course, email } = req.body || {};

    if (!name || age === undefined || !course) {
      return res.status(400).json({
        success: false,
        error: "Fields 'name', 'age', and 'course' are required.",
      });
    }

    const student = await Student.create({ name, age, course, email });
    return res.status(201).json({
      success: true,
      message: "Student created successfully.",
      data: student,
    });
  } catch (error) {
    return next(error);
  }
}

// GET /students — Retrieve all students (supports ?course=, ?minAge=, ?maxAge=)
async function getAllStudents(req, res, next) {
  try {
    const filter = {};
    const { course, minAge, maxAge } = req.query;

    if (course && String(course).trim()) {
      const escaped = String(course).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.course = new RegExp(`^${escaped}$`, "i");
    }

    if (minAge !== undefined || maxAge !== undefined) {
      filter.age = {};
      if (minAge !== undefined) {
        const min = Number(minAge);
        if (!Number.isFinite(min)) {
          return res.status(400).json({ success: false, error: "Query param 'minAge' must be a number." });
        }
        filter.age.$gte = min;
      }
      if (maxAge !== undefined) {
        const max = Number(maxAge);
        if (!Number.isFinite(max)) {
          return res.status(400).json({ success: false, error: "Query param 'maxAge' must be a number." });
        }
        filter.age.$lte = max;
      }
    }

    const students = await Student.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    return next(error);
  }
}

// GET /students/:id — Retrieve a single student by ID
async function getStudentById(req, res, next) {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        error: "Invalid student ID format.",
      });
    }

    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({
        success: false,
        error: "Student not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: student,
    });
  } catch (error) {
    return next(error);
  }
}

// PUT /students/:id — Update a student by ID
async function updateStudent(req, res, next) {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        error: "Invalid student ID format.",
      });
    }

    const allowedFields = ["name", "age", "course", "email"];
    const updates = {};
    for (const field of allowedFields) {
      if (req.body && req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        error: "Provide at least one valid field to update (name, age, course, email).",
      });
    }

    const updatedStudent = await Student.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedStudent) {
      return res.status(404).json({
        success: false,
        error: "Student not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Student updated successfully.",
      data: updatedStudent,
    });
  } catch (error) {
    return next(error);
  }
}

// DELETE /students/:id — Delete a student by ID
async function deleteStudent(req, res, next) {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        error: "Invalid student ID format.",
      });
    }

    const deletedStudent = await Student.findByIdAndDelete(id);
    if (!deletedStudent) {
      return res.status(404).json({
        success: false,
        error: "Student not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Student deleted successfully.",
      data: deletedStudent,
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};
