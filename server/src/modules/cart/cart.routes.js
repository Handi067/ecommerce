const express = require('express');
const controller = require('./cart.controller');

const router = express.Router();

router.get('/cart', controller.getCart);
router.post('/cart', controller.addToCart);
router.delete('/cart/:id', controller.removeFromCart);
router.get('/wishlist', controller.wishlist);
router.post('/wishlist/:productId', controller.toggleWishlist);

module.exports = router;
