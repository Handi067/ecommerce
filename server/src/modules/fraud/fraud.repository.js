const { orders, reviews, products } = require('../../data/store');

const analyzeOrders = () => {
  const suspiciousOrders = orders.filter((order) => {
    const highDiscount = order.discount > 50000;
    const rapidHighValue = order.grandTotal > 250000 && order.items?.length > 3;
    return highDiscount || rapidHighValue;
  });

  const suspiciousReviews = reviews.filter((review) => review.rating === 5 && review.comment.length < 20);
  return { suspiciousOrders, suspiciousReviews, productCount: products.length };
};

module.exports = { analyzeOrders };
