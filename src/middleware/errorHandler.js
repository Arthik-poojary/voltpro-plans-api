// src/middleware/errorHandler.js
// ─────────────────────────────────────────────────────────────
// PURPOSE: Centralised error handling for the entire Express app.
//
// HOW IT WORKS:
//   Express recognises a function with FOUR parameters (err, req, res, next)
//   as an "error-handling middleware". When any route calls next(err) or
//   throws inside an async handler (after being caught), Express skips all
//   normal middleware and jumps straight here.
//
//   This means every controller can just do:
//       catch (err) { next(err); }
//   and the formatting/logging is handled in ONE place.
// ─────────────────────────────────────────────────────────────

const errorHandler = (err, req, res, next) => {
  // Log to server console for debugging
  console.error(`[ERROR] ${err.message}`);

  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  // ── Mongoose: invalid ObjectId ────────────────────────────
  // Happens when :id param is not a valid 24-char hex string.
  // e.g. GET /plans/abc  → CastError
  if (err.name === "CastError" && err.kind === "ObjectId") {
    statusCode = 400;
    message = `Invalid ID format: "${err.value}"`;
  }

  // ── Mongoose: duplicate key ───────────────────────────────
  // Triggered when a unique-indexed field is duplicated.
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    statusCode = 409;
    message = `Duplicate value for field: "${field}"`;
  }

  // ── Mongoose: validation error ────────────────────────────
  // Triggered when schema validators (required, min, etc.) fail.
  if (err.name === "ValidationError") {
    statusCode = 422;
    // Collect all field-level error messages into one string
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join(", ");
  }

  res.status(statusCode).json({
    success: false,
    error: message,
  });
};

module.exports = errorHandler;
