const mongoose = require("mongoose");

// Phase 4: search history, one document per search, linked to the user who made it.
const historySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  city: { type: String, required: true },
  country: String,
  temperature: Number,
  condition: String,
  searchedAt: { type: Date, default: Date.now },
});

// Third argument sets the exact collection name: searchHistory
module.exports = mongoose.model("SearchHistory", historySchema, "searchHistory");
