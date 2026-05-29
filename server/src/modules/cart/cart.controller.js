const service = require('./cart.service');

const userId = (req) => req.user?.id || 'guest';

const getCart = (req, res) => res.json(service.getCart(userId(req)));
const addToCart = (req, res, next) => {
  try {
    res.status(201).json(service.addToCart(userId(req), req.body.productId, req.body.quantity));
  } catch (error) {
    next(error);
  }
};
const removeFromCart = (req, res) => res.json(service.removeFromCart(userId(req), req.params.id));
const wishlist = (req, res) => res.json(service.getWishlist(userId(req)));
const toggleWishlist = (req, res) => res.json(service.toggleWishlist(userId(req), req.params.productId));

module.exports = { addToCart, getCart, removeFromCart, toggleWishlist, wishlist };
