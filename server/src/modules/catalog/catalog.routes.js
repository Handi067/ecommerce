const express = require('express');
const controller = require('./catalog.controller');

const router = express.Router();

router.get('/products', controller.listProducts);
router.get('/product', controller.listProducts);
router.get('/products/:id', controller.getProduct);
router.get('/product/:id', controller.getProduct);
router.get('/categories', controller.categories);
router.get('/flash-sale', controller.flashSale);
router.get('/vouchers', controller.vouchers);

module.exports = router;
