const { ApiError } = require('../utils/apiError');

const errorHandler = (error, req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  const statusCode = error instanceof ApiError ? error.statusCode : 500;
  res.status(statusCode).json({
    message: error.message || 'Terjadi kesalahan server',
    requestId: req.id,
  });
};

module.exports = { errorHandler };
