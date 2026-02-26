// src/server.js
// ─────────────────────────────────────────────────────────────
// PURPOSE: App entry point — wires everything together and
//          starts listening for HTTP requests.
//
// STARTUP SEQUENCE:
//   1. Load environment variables from .env
//   2. Connect to MongoDB
//   3. Set up Express with middleware
//   4. Mount route handlers
//   5. Register the global error handler (MUST be last)
//   6. Start HTTP server on PORT
// ─────────────────────────────────────────────────────────────

require("dotenv").config(); // Must be first — loads .env into process.env

const express = require("express");
const cors = require("cors");
const path = require("path");

const connectDB = require("./config/db");
const planRoutes = require("./routes/planRoutes");
const errorHandler = require("./middleware/errorHandler");

// ── Connect to MongoDB ────────────────────────────────────────
connectDB();

const app = express();

// ── Global Middleware ─────────────────────────────────────────
// Middleware runs on EVERY request, in order, before routes.

// cors() — adds Access-Control-Allow-Origin headers so browsers
// from different origins (e.g. a React app on port 5173) can
// call this API without being blocked.
app.use(cors());

// express.json() — parses incoming requests with a JSON body
// and puts the result in req.body. Without this, req.body = undefined.
app.use(express.json());

// express.urlencoded() — parses form-encoded bodies
// (useful if you ever send data from an HTML <form>)
app.use(express.urlencoded({ extended: false }));

// Serve static files (our UI) from the /public folder
app.use(express.static(path.join(__dirname, "../public")));

// ── Routes ────────────────────────────────────────────────────
// Mount the plans router at the /plans prefix.
// Every route defined inside planRoutes.js will be prefixed
// with /plans automatically.
app.use("/plans", planRoutes);

// ── Health check ──────────────────────────────────────────────
// Useful for Render/Railway/etc. to confirm the server is alive.
app.get("/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() });
});

// ── 404 handler ───────────────────────────────────────────────
// Runs when no route matched. Must come AFTER all real routes.
app.use((req, res) => {
  res.status(404).json({ success: false, error: "Route not found" });
});

// ── Error handler ─────────────────────────────────────────────
// MUST be registered LAST — Express identifies it by the 4-param signature.
app.use(errorHandler);

// ── Start server ─────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📋 UI available at http://localhost:${PORT}`);
});
