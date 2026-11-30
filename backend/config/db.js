const mongoose = require("mongoose");

async function connectDB() {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing. Add it to backend/.env");
  }
  await mongoose.connect(process.env.MONGO_URI, { dbName: "weatherDB" });
  console.log("Connected to MongoDB Atlas (weatherDB)");
}

module.exports = connectDB;
