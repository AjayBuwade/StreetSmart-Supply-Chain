// backend/src/config/db.js
//
// WHY THIS FILE EXISTS:
// Centralizes the MongoDB connection logic in one place. server.js calls
// connectDB() once when the app starts.

const mongoose = require("mongoose");

async function connectDB() {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    process.exit(1);
  }
}

module.exports = connectDB;