const express = require("express");
const mongoose = require("mongoose");
const SearchHistory = require("../models/SearchHistory");
const requireAuth = require("../middleware/auth");
const { AppError } = require("../middleware/errorHandler");

const router = express.Router();

// Every history route needs a logged-in user, and only touches that user's data.
router.use(requireAuth);

const format = (d) => ({
  id: d._id,
  city: d.city,
  country: d.country,
  temperature: d.temperature,
  condition: d.condition,
  searchedAt: d.searchedAt,
});

// POST /api/history  -> save a successful search
router.post("/", async (req, res, next) => {
  try {
    const { city, country, temperature, condition } = req.body || {};

    if (typeof city !== "string" || !city.trim()) {
      return next(new AppError("'city' is required.", 400));
    }
    if (temperature !== undefined && typeof temperature !== "number") {
      return next(new AppError("'temperature' must be a number.", 400));
    }

    const entry = await SearchHistory.create({
      user: req.userId,
      city: city.trim(),
      country,
      temperature,
      condition,
    });
    res.status(201).json(format(entry));
  } catch (err) {
    next(err);
  }
});

// GET /api/history  -> latest 10 searches, newest first
router.get("/", async (req, res, next) => {
  try {
    const docs = await SearchHistory.find({ user: req.userId })
      .sort({ searchedAt: -1 })
      .limit(10)
      .lean();
    res.json(docs.map(format));
  } catch (err) {
    next(err);
  }
});

// DELETE /api/history  -> clear all of this user's history
router.delete("/", async (req, res, next) => {
  try {
    const result = await SearchHistory.deleteMany({ user: req.userId });
    res.json({ message: "Search history cleared", removed: result.deletedCount });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/history/:id  -> delete one search
router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return next(new AppError("Invalid history id.", 400));
    }
    const result = await SearchHistory.deleteOne({ _id: req.params.id, user: req.userId });
    if (!result.deletedCount) {
      return next(new AppError("Search not found.", 404));
    }
    res.json({ message: "Search deleted" });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
