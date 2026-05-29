const { carts, products, wishlists } = require('../../data/store');
const { ApiError } = require('../../utils/apiError');

const userCart = (userId) => {
  if (!carts.has(userId)) {
    carts.set(userId, []);
  }
  return carts.get(userId);
};

const getCart = (userId = 'guest') => {
  const items = userCart(userId)
    .map((item) => {
      const product = products.find((entry) => entry.id === item.productId);
      if (!product) return null;

      return {
        ...product,
        quantity: item.quantity,
        subtotal: product.price * item.quantity,
      };
    })
    .filter(Boolean);

  return {
    items,
    totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
    totalPrice: items.reduce((sum, item) => sum + item.subtotal, 0),
  };
};

const addToCart = (userId = 'guest', productId, quantity = 1) => {
  const product = products.find((item) => item.id === Number(productId));
  if (!product) {
    throw new ApiError(404, 'Produk tidak ditemukan');
  }

  const cart = userCart(userId);
  const existing = cart.find((item) => item.productId === product.id);
  if (existing) {
    existing.quantity += Math.max(1, Number(quantity));
  } else {
    cart.push({ productId: product.id, quantity: Math.max(1, Number(quantity)) });
  }

  return getCart(userId);
};

const removeFromCart = (userId = 'guest', productId) => {
  carts.set(
    userId,
    userCart(userId).filter((item) => item.productId !== Number(productId)),
  );
  return getCart(userId);
};

const toggleWishlist = (userId = 'guest', productId) => {
  if (!wishlists.has(userId)) {
    wishlists.set(userId, new Set());
  }

  const list = wishlists.get(userId);
  const id = Number(productId);

  if (list.has(id)) {
    list.delete(id);
  } else {
    list.add(id);
  }

  return getWishlist(userId);
};

const getWishlist = (userId = 'guest') => {
  const ids = Array.from(wishlists.get(userId) || []);
  return products.filter((product) => ids.includes(product.id));
};

module.exports = { addToCart, getCart, getWishlist, removeFromCart, toggleWishlist };
