const authService = require('./auth.service');

const register = async (req, res, next) => {
  try {
    res.status(201).json(await authService.register(req.body));
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    res.json(await authService.login(req.body));
  } catch (error) {
    next(error);
  }
};

const google = async (req, res, next) => {
  try {
    res.json(await authService.googleLogin(req.body));
  } catch (error) {
    next(error);
  }
};

const me = (req, res) => {
  res.json({ user: authService.sanitizeUser(req.user) });
};

module.exports = { google, login, me, register };
