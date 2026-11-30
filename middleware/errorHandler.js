// Custom error with an HTTP status code.
class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
  }
}

// 404 for unknown routes.
function notFound(req, res, next) {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
}

// Central error handler: always returns JSON.
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  const status = err.statusCode || 500;
  if (status === 500) console.error(err);

  res.status(status).json({
    error: {
      status,
      message: status === 500 ? "Something went wrong on the server." : err.message,
    },
  });
}

module.exports = { AppError, notFound, errorHandler };
