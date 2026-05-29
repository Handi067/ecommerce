const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { randomUUID } = require('crypto');
const { config } = require('../../config/env');
const { users } = require('../../data/store');
const { ApiError } = require('../../utils/apiError');

const sanitizeUser = (user) => {
  const { passwordHash, ...safeUser } = user;
  return safeUser;
};

const signToken = (user) =>
  jwt.sign({ sub: user.id, role: user.role, email: user.email }, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn,
  });

const register = async ({ name, email, password, role = 'buyer' }) => {
  if (!name || !email || !password) {
    throw new ApiError(400, 'Nama, email, dan password wajib diisi');
  }

  if (!['buyer', 'seller'].includes(role)) {
    throw new ApiError(400, 'Role register hanya buyer atau seller');
  }

  const existing = users.find((user) => user.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    throw new ApiError(409, 'Email sudah terdaftar');
  }

  const user = {
    id: randomUUID(),
    name,
    email,
    passwordHash: await bcrypt.hash(password, 10),
    role,
    avatar: '',
    loyaltyPoint: 0,
    affiliateCode: email.split('@')[0].slice(0, 8).toUpperCase(),
    createdAt: new Date().toISOString(),
  };

  users.push(user);

  return { user: sanitizeUser(user), token: signToken(user) };
};

const login = async ({ email, password }) => {
  const user = users.find((item) => item.email.toLowerCase() === String(email).toLowerCase());

  if (!user || !(await bcrypt.compare(password || '', user.passwordHash))) {
    throw new ApiError(401, 'Email atau password salah');
  }

  return { user: sanitizeUser(user), token: signToken(user) };
};

const googleLogin = async ({ email, name, googleId, avatar }) => {
  if (!email || !googleId) {
    throw new ApiError(400, 'Google profile tidak valid');
  }

  let user = users.find((item) => item.email.toLowerCase() === email.toLowerCase());

  if (!user) {
    user = {
      id: randomUUID(),
      name: name || email,
      email,
      passwordHash: '',
      role: 'buyer',
      avatar: avatar || '',
      googleId,
      loyaltyPoint: 0,
      affiliateCode: email.split('@')[0].slice(0, 8).toUpperCase(),
      createdAt: new Date().toISOString(),
    };
    users.push(user);
  }

  return { user: sanitizeUser(user), token: signToken(user) };
};

module.exports = { googleLogin, login, register, sanitizeUser };
