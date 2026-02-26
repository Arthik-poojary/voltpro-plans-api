// src/models/Plan.js
// ─────────────────────────────────────────────────────────────
// PURPOSE: Defines the shape (schema) of a Plan document in MongoDB.
//
// HOW IT WORKS:
//   1. We create a Schema — a blueprint that describes every field,
//      its type, and validation rules.
//   2. mongoose.model() compiles the schema into a "Model" class.
//   3. The Model gives us methods like Plan.find(), Plan.create(),
//      plan.save(), etc. that map directly to MongoDB operations.
//
// MONGODB vs SQL:
//   SQL          →  MongoDB equivalent
//   ─────────────────────────────────
//   Table        →  Collection  ("plans")
//   Row          →  Document    (one plan object)
//   Column       →  Field       (name, price, etc.)
//   Primary key  →  _id         (auto-generated ObjectId)
// ─────────────────────────────────────────────────────────────

const mongoose = require("mongoose");

const planSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Plan name is required"],   // [value, error message]
      trim: true,                                    // strips leading/trailing whitespace
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [100, "Name cannot exceed 100 characters"],
    },

    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
    },

    validity: {
      type: Number,
      required: [true, "Validity (in days) is required"],
      min: [1, "Validity must be at least 1 day"],
    },

    data: {
      type: String,
      required: [true, "Data allowance is required"],
      trim: true,
      // Examples: "5GB", "10GB", "Unlimited"
    },
  },
  {
    // ── timestamps: true ────────────────────────────────────────
    // Automatically adds two managed fields to every document:
    //   createdAt  — set once when the document is first saved
    //   updatedAt  — updated automatically on every .save() / findByIdAndUpdate()
    // This replaces the manual `created_at` field from the spec.
    timestamps: true,
  }
);

// ── Text Index ───────────────────────────────────────────────
// Creates a MongoDB text index on the `name` field.
// This makes full-text $text queries possible, but for the
// simple prefix-style search required (?search=UAE) we use
// a regex instead — no index needed for small collections.
planSchema.index({ name: "text" });

// The first argument ("Plan") becomes the collection name
// in MongoDB after lowercasing + pluralising → "plans"
const Plan = mongoose.model("Plan", planSchema);

module.exports = Plan;
