const express = require('express');
const controller = require('./auth.controller');
const { authenticate } = require('../../middlewares/auth');
const { validate } = require('../../middlewares/validator');

const router = express.Router();

const registerSchema = {
  email: { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
  password: { required: true, min: 6 },
  name: { required: true }
};

const loginSchema = {
  email: { required: true },
  password: { required: true }
};

router.post('/register', validate(registerSchema), controller.register);
router.post('/login', validate(loginSchema), controller.login);
router.post('/google', controller.google);
router.get('/me', authenticate, controller.me);

module.exports = router;
