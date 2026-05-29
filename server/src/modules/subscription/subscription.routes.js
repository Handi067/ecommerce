const express = require('express');
const { listPlans, subscribe, mySubscriptions } = require('./subscription.controller');
const { authenticate } = require('../../middlewares/auth');

const router = express.Router();

router.get('/plans', listPlans);
router.post('/', authenticate, subscribe);
router.get('/', authenticate, mySubscriptions);

module.exports = router;
