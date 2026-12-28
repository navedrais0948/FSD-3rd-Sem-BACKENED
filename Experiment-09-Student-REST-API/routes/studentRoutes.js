/**
 * Student Routes — maps HTTP methods and paths to controller functions.
 */

const express = require("express");
const {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");
const {
  validateCreateStudent,
  validateUpdateStudent,
} = require("../middleware/validateStudent");

const router = express.Router();

router.post("/", validateCreateStudent, createStudent);
router.get("/", getAllStudents);
router.get("/:id", getStudentById);
router.put("/:id", validateUpdateStudent, updateStudent);
router.delete("/:id", deleteStudent);

module.exports = router;
