const jwt = require('jsonwebtoken');
const { config } = require('../config/env');
const { users } = require('../data/store');
const { ApiError } = require('../utils/apiError');

const authenticate = (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    next(new ApiError(401, 'Token tidak ditemukan'));
    return;
  }

  try {
    const payload = jwt.verify(token, config.jwtSecret);
    const user = users.find((item) => item.id === payload.sub);

    if (!user) {
      next(new ApiError(401, 'User tidak valid'));
      return;
    }

    req.user = user;
    next();
  } catch {
    next(new ApiError(401, 'Token tidak valid atau kedaluwarsa'));
  }
};

const authorize = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    next(new ApiError(403, 'Akses ditolak'));
    return;
  }

  next();
};

module.exports = { authenticate, authorize };
