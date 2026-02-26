// src/routes/planRoutes.js
// ─────────────────────────────────────────────────────────────
// PURPOSE: Maps HTTP verbs + URL paths → controller functions.
//
// HOW IT WORKS:
//   express.Router() creates a mini-app that handles a subset
//   of routes. We mount it at "/plans" in server.js, so:
//
//     router.get("/")      →  GET  /plans
//     router.post("/")     →  POST /plans
//     router.get("/:id")   →  GET  /plans/:id   (:id is a URL param)
//     router.put("/:id")   →  PUT  /plans/:id
//     router.delete("/:id")→  DELETE /plans/:id
//
// WHY SEPARATE ROUTES FROM SERVER.JS?
//   As the app grows, server.js stays clean — it just mounts
//   routers. Each router file owns its own URL namespace.
// ─────────────────────────────────────────────────────────────

const express = require("express");
const router = express.Router();

const {
  createPlan,
  getAllPlans,
  getPlanById,
  updatePlan,
  deletePlan,
} = require("../controllers/planController");

// ── Collection routes (no :id) ────────────────────────────────
router.route("/")
  .get(getAllPlans)   // GET  /plans  or  GET /plans?search=UAE
  .post(createPlan); // POST /plans

// ── Single-resource routes (:id) ─────────────────────────────
router.route("/:id")
  .get(getPlanById)    // GET    /plans/:id
  .put(updatePlan)     // PUT    /plans/:id
  .delete(deletePlan); // DELETE /plans/:id

module.exports = router;
