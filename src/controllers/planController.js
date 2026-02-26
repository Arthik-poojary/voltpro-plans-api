// src/controllers/planController.js
// ─────────────────────────────────────────────────────────────
// PURPOSE: Contains the business logic for every plan operation.
//
// HOW IT WORKS (Controller pattern):
//   Routes define WHAT URL triggers an action.
//   Controllers define WHAT HAPPENS when that URL is hit.
//   Keeping them separate means routes stay clean (just mappings)
//   and controllers focus entirely on logic.
//
// ASYNC/AWAIT + next(err):
//   All DB calls are async (they return Promises). We use
//   async/await for readable code. Any thrown error is caught
//   and forwarded to the central errorHandler middleware via
//   next(err).
// ─────────────────────────────────────────────────────────────

const Plan = require("../models/Plan");

// ── Helper: create a simple error with a status code ─────────
const createError = (message, statusCode) => {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
};

// ─────────────────────────────────────────────────────────────
// @desc    Create a new plan
// @route   POST /plans
// @access  Public
// ─────────────────────────────────────────────────────────────
const createPlan = async (req, res, next) => {
  try {
    // Destructure only the fields we allow — ignore anything extra
    const { name, price, validity, data } = req.body;

    // mongoose validates against the schema before saving.
    // If any required field is missing or a value fails a rule,
    // it throws a ValidationError which errorHandler catches.
    const plan = await Plan.create({ name, price, validity, data });

    res.status(201).json({
      success: true,
      message: "Plan created successfully",
      data: plan,
    });
  } catch (err) {
    next(err); // Hand off to errorHandler middleware
  }
};

// ─────────────────────────────────────────────────────────────
// @desc    Get all plans (with optional search by name)
// @route   GET /plans  or  GET /plans?search=UAE
// @access  Public
// ─────────────────────────────────────────────────────────────
const getAllPlans = async (req, res, next) => {
  try {
    const { search } = req.query; // ?search=UAE  → search = "UAE"

    // Build a filter object for MongoDB
    // If no search term → filter = {} → returns ALL documents
    // If search term  → use case-insensitive regex on the name field
    const filter = search
      ? { name: { $regex: search, $options: "i" } }
      // $regex: pattern to match (anywhere in the string)
      // $options: "i" = case-insensitive
      : {};

    const plans = await Plan.find(filter).sort({ createdAt: -1 });
    // .sort({ createdAt: -1 }) → newest plans first

    res.status(200).json({
      success: true,
      count: plans.length,
      data: plans,
    });
  } catch (err) {
    next(err);
  }
};

// ─────────────────────────────────────────────────────────────
// @desc    Get a single plan by ID
// @route   GET /plans/:id
// @access  Public
// ─────────────────────────────────────────────────────────────
const getPlanById = async (req, res, next) => {
  try {
    // req.params.id comes from the :id segment in the URL
    // findById() translates to:  db.plans.findOne({ _id: id })
    const plan = await Plan.findById(req.params.id);

    if (!plan) {
      // Throw a 404 so errorHandler returns a clean JSON response
      return next(createError(`Plan not found with id: ${req.params.id}`, 404));
    }

    res.status(200).json({
      success: true,
      data: plan,
    });
  } catch (err) {
    next(err);
  }
};

// ─────────────────────────────────────────────────────────────
// @desc    Update a plan
// @route   PUT /plans/:id
// @access  Public
// ─────────────────────────────────────────────────────────────
const updatePlan = async (req, res, next) => {
  try {
    const { name, price, validity, data } = req.body;

    // Build update object from only provided fields
    // (allows partial updates — send only what changed)
    const updates = {};
    if (name !== undefined) updates.name = name;
    if (price !== undefined) updates.price = price;
    if (validity !== undefined) updates.validity = validity;
    if (data !== undefined) updates.data = data;

    const plan = await Plan.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        new: true,           // Return the UPDATED document (not the old one)
        runValidators: true, // Re-run schema validators on the updated fields
      }
    );

    if (!plan) {
      return next(createError(`Plan not found with id: ${req.params.id}`, 404));
    }

    res.status(200).json({
      success: true,
      message: "Plan updated successfully",
      data: plan,
    });
  } catch (err) {
    next(err);
  }
};

// ─────────────────────────────────────────────────────────────
// @desc    Delete a plan
// @route   DELETE /plans/:id
// @access  Public
// ─────────────────────────────────────────────────────────────
const deletePlan = async (req, res, next) => {
  try {
    const plan = await Plan.findByIdAndDelete(req.params.id);

    if (!plan) {
      return next(createError(`Plan not found with id: ${req.params.id}`, 404));
    }

    res.status(200).json({
      success: true,
      message: "Plan deleted successfully",
      data: {},
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createPlan,
  getAllPlans,
  getPlanById,
  updatePlan,
  deletePlan,
};
