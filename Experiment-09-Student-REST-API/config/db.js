/**
 * MongoDB Connection Helper using Mongoose
 * Reads connection configuration strictly from environment variables.
 */

const mongoose = require("mongoose");

async function connectDB() {
  const mongoUri = process.env.MONGO_URI;
  const dbName = process.env.DB_NAME || "studentDB";

  if (!mongoUri) {
    throw new Error(
      "MONGO_URI is not set. Create a .env file from .env.example and set MONGO_URI."
    );
  }

  const connection = await mongoose.connect(mongoUri, {
    dbName,
    serverSelectionTimeoutMS: 5000,
  });

  console.log(
    `MongoDB connected: ${connection.connection.host}/${connection.connection.name}`
  );
  return connection;
}

module.exports = connectDB;
