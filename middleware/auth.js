const jwt = require("jsonwebtoken");
const { AppError } = require("./errorHandler");

// Checks the "Authorization: Bearer <token>" header and sets req.userId.
function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return next(new AppError("Please sign in first.", 401));
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = payload.sub;
    next();
  } catch {
    next(new AppError("Your session has expired. Please sign in again.", 401));
  }
}

module.exports = requireAuth;
