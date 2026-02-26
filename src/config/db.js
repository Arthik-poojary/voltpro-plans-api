// src/config/db.js
// ─────────────────────────────────────────────────────────────
// PURPOSE: Establishes and manages the MongoDB connection.
//
// HOW IT WORKS:
//   mongoose.connect() opens a persistent connection pool to MongoDB.
//   We call this ONCE at app startup (in server.js).
//   After that, every model query automatically reuses this pool —
//   you never manually open/close connections per request.
//
// WHY MONGOOSE?
//   Mongoose sits on top of the native MongoDB driver and adds:
//     • Schema validation  (enforce field types before saving)
//     • Model methods      (.find, .save, .findByIdAndUpdate, etc.)
//     • Middleware hooks   (pre/post save, etc.)
// ─────────────────────────────────────────────────────────────

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB connection error: ${error.message}`);
    // Exit process with failure code so the host (Render/etc.) restarts the app
    process.exit(1);
  }
};

module.exports = connectDB;
