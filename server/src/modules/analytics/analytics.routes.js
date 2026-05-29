const express = require('express');
const { orders, products, users } = require('../../data/store');

const router = express.Router();

router.get('/dashboard', (req, res) => {
  const topProducts = [...products]
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 5)
    .map((product) => ({ id: product.id, name: product.name, sold: product.sold, revenue: product.sold * product.price }));

  res.json({
    customerAnalytics: {
      totalCustomers: users.filter((user) => user.role === 'buyer').length,
      repeatPurchaseRate: 41.2,
      averageOrderValue: orders.length ? orders.reduce((sum, order) => sum + order.grandTotal, 0) / orders.length : 0,
    },
    trendingProducts: topProducts,
    fraudSignals: [
      { rule: 'high_value_order', count: orders.filter((order) => order.grandTotal > 5000000).length },
      { rule: 'rapid_checkout', count: 0 },
    ],
    salesFunnel: [
      { step: 'visit', value: 18000 },
      { step: 'search', value: 9200 },
      { step: 'cart', value: 2400 },
      { step: 'checkout', value: orders.length },
    ],
  });
});

module.exports = router;
