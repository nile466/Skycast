const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const requireAuth = require("../middleware/auth");
const { AppError } = require("../middleware/errorHandler");

const router = express.Router();

const makeToken = (user) =>
  jwt.sign({ sub: user._id.toString() }, process.env.JWT_SECRET, { expiresIn: "7d" });

const publicUser = (u) => ({ id: u._id, name: u.name, email: u.email });

// POST /api/auth/register
router.post("/register", async (req, res, next) => {
  try {
    const { name, email, password } = req.body || {};

    if (!name?.trim() || !email?.trim() || !password) {
      return next(new AppError("Name, email and password are required.", 400));
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      return next(new AppError("Please enter a valid email address.", 400));
    }
    if (password.length < 6) {
      return next(new AppError("Password must be at least 6 characters.", 400));
    }

    const exists = await User.findOne({ email: email.trim().toLowerCase() });
    if (exists) {
      return next(new AppError("An account with this email already exists.", 409));
    }

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name: name.trim(), email: email.trim(), password: hash });

    res.status(201).json({ token: makeToken(user), user: publicUser(user) });
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/login
router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return next(new AppError("Email and password are required.", 400));
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
    const ok = user && (await bcrypt.compare(password, user.password));
    if (!ok) {
      return next(new AppError("Invalid email or password.", 401));
    }

    res.json({ token: makeToken(user), user: publicUser(user) });
  } catch (err) {
    next(err);
  }
});

// GET /api/auth/me  (checks a saved token and returns the user)
router.get("/me", requireAuth, async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return next(new AppError("User not found.", 404));
    res.json({ user: publicUser(user) });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
