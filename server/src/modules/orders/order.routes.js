const express = require('express');
const controller = require('./order.controller');

const router = express.Router();

router.post('/checkout', controller.checkout);
router.get('/orders', controller.list);
router.get('/orders/:id', controller.getOrder);
router.get('/orders/:id/tracking', controller.tracking);

module.exports = router;
