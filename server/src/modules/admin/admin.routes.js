const express = require('express');
const { authenticate, authorize } = require('../../middlewares/auth');
const { activityLogs } = require('../../middlewares/requestLogger');
const { orders, products, users } = require('../../data/store');

const router = express.Router();

router.use(authenticate, authorize('admin'));

router.get('/dashboard', (req, res) => {
  res.json({
    summary: {
      users: users.length,
      products: products.length,
      orders: orders.length,
      grossMerchandiseValue: orders.reduce((sum, order) => sum + order.grandTotal, 0),
      fraudRiskOrders: orders.filter((order) => order.grandTotal > 5000000).length,
    },
    roleDistribution: users.reduce((acc, user) => ({ ...acc, [user.role]: (acc[user.role] || 0) + 1 }), {}),
    recentActivity: activityLogs.slice(-20).reverse(),
  });
});

router.get('/users', (req, res) => {
  res.json(users.map(({ passwordHash, ...user }) => user));
});

router.patch('/users/:id/role', (req, res) => {
  const user = users.find((item) => item.id === req.params.id);

  if (!user) {
    res.status(404).json({ message: 'User tidak ditemukan' });
    return;
  }

  user.role = req.body.role;
  const { passwordHash, ...safeUser } = user;
  res.json(safeUser);
});

module.exports = router;
