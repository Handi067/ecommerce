const express = require('express');
const controller = require('./payment.controller');

const router = express.Router();

router.post('/qris', controller.create('qris'));
router.post('/shopeepay', controller.create('shopeepay'));
router.post('/midtrans', controller.create('midtrans'));
router.post('/xendit', controller.create('xendit'));

module.exports = router;
