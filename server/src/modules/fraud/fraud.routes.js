const express = require('express');
const { getAlerts } = require('./fraud.controller');
const { authenticate, authorize } = require('../../middlewares/auth');

const router = express.Router();

router.use(authenticate, authorize('admin', 'seller'));
router.get('/alerts', getAlerts);

module.exports = router;
