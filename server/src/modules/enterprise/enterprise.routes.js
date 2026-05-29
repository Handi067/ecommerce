const express = require('express');
const { getSummary } = require('./enterprise.controller');
const { authenticate, authorize } = require('../../middlewares/auth');

const router = express.Router();

router.get('/summary', authenticate, authorize('admin', 'seller'), getSummary);

module.exports = router;
