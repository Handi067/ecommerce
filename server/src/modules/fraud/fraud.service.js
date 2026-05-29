const { analyzeOrders } = require('./fraud.repository');

const getAlerts = () => {
  const { suspiciousOrders, suspiciousReviews, productCount } = analyzeOrders();
  return {
    alerts: [
      { type: 'order', count: suspiciousOrders.length, message: 'Transaksi dengan diskon besar atau pesanan cepat' },
      { type: 'review', count: suspiciousReviews.length, message: 'Review singkat dengan rating sempurna' },
    ],
    score: Math.min(95, suspiciousOrders.length * 10 + suspiciousReviews.length * 5),
    metadata: { productCount },
  };
};

module.exports = { getAlerts };
