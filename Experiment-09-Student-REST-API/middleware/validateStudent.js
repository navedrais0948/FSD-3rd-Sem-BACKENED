/**
 * Request validation middleware for creating and updating student records.
 * Catches obvious input issues early before hitting MongoDB.
 */

function validateCreateStudent(req, res, next) {
  const { name, age, course, email } = req.body || {};

  if (!name || typeof name !== "string" || name.trim().length < 2) {
    return res.status(400).json({
      success: false,
      error: "Field 'name' is required and must be at least 2 characters long.",
    });
  }

  if (typeof age !== "number" || !Number.isFinite(age) || age < 1 || age > 120) {
    return res.status(400).json({
      success: false,
      error: "Field 'age' is required and must be a number between 1 and 120.",
    });
  }

  if (!course || typeof course !== "string" || !course.trim()) {
    return res.status(400).json({
      success: false,
      error: "Field 'course' is required and must be a non-empty string.",
    });
  }

  if (email !== undefined && (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))) {
    return res.status(400).json({
      success: false,
      error: "Field 'email' must be a valid email address when provided.",
    });
  }

  return next();
}

function validateUpdateStudent(req, res, next) {
  const body = req.body || {};
  const allowedFields = ["name", "age", "course", "email"];
  const provided = allowedFields.filter((f) => body[f] !== undefined);

  if (provided.length === 0) {
    return res.status(400).json({
      success: false,
      error: "Provide at least one valid field to update (name, age, course, email).",
    });
  }

  if (body.age !== undefined && (typeof body.age !== "number" || !Number.isFinite(body.age) || body.age < 1 || body.age > 120)) {
    return res.status(400).json({
      success: false,
      error: "Field 'age' must be a number between 1 and 120.",
    });
  }

  if (body.name !== undefined && (typeof body.name !== "string" || body.name.trim().length < 2)) {
    return res.status(400).json({
      success: false,
      error: "Field 'name' must be at least 2 characters long.",
    });
  }

  if (body.course !== undefined && (typeof body.course !== "string" || !body.course.trim())) {
    return res.status(400).json({
      success: false,
      error: "Field 'course' must be a non-empty string.",
    });
  }

  return next();
}

module.exports = {
  validateCreateStudent,
  validateUpdateStudent,
};
