const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');

const { requestLogger } = require('./middlewares/requestLogger');
const { errorHandler } = require('./middlewares/errorHandler');
const authRoutes = require('./modules/auth/auth.routes');
const catalogRoutes = require('./modules/catalog/catalog.routes');
const cartRoutes = require('./modules/cart/cart.routes');
const orderRoutes = require('./modules/orders/order.routes');
const sellerRoutes = require('./modules/seller/seller.routes');
const adminRoutes = require('./modules/admin/admin.routes');
const paymentRoutes = require('./modules/payments/payment.routes');
const shippingRoutes = require('./modules/shipping/shipping.routes');
const analyticsRoutes = require('./modules/analytics/analytics.routes');
const aiRoutes = require('./modules/ai/ai.routes');
const affiliateRoutes = require('./modules/affiliate/affiliate.routes');
const notificationRoutes = require('./modules/notifications/notification.routes');
const searchRoutes = require('./modules/search/search.routes');
const chatbotRoutes = require('./modules/chatbot/chatbot.routes');
const subscriptionRoutes = require('./modules/subscription/subscription.routes');
const fraudRoutes = require('./modules/fraud/fraud.routes');
const campaignRoutes = require('./modules/campaign/campaign.routes');
const warehouseRoutes = require('./modules/warehouse/warehouse.routes');
const enterpriseRoutes = require('./modules/enterprise/enterprise.routes');

const app = express();

const apiInfo = {
  message: 'Shopedia Enterprise API aktif',
  docs: '/api/docs',
  frontend: 'http://127.0.0.1:5173',
  features: [
    'JWT auth',
    'Google OAuth placeholder',
    'multi role',
    'catalog search',
    'voice/image search',
    'AI chatbot',
    'subscription plans',
    'campaign management',
    'warehouse inventory',
    'fraud alerts',
    'cart and wishlist',
    'checkout',
    'payment adapter',
    'seller dashboard',
    'admin dashboard',
    'analytics',
    'realtime socket',
    'AI recommendation adapter',
  ],
};

app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '2mb' }));
app.use(requestLogger);

// Global Limiter
app.use(
  rateLimit({
    windowMs: 60 * 1000,
    limit: 160,
    standardHeaders: true,
    legacyHeaders: false,
  }),
);

// Strict Auth Limiter
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 menit
  limit: 20, // maksimal 20 percobaan login/register
  message: { message: 'Terlalu banyak percobaan akses, silakan coba lagi nanti.' },
  standardHeaders: true,
  legacyHeaders: false,
});

app.get('/', (req, res) => res.json(apiInfo));
app.get('/api', (req, res) => res.json(apiInfo));
app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'shopedia-api' }));
app.get('/api/docs', (req, res) => {
  res.json({
    auth: ['POST /api/auth/register', 'POST /api/auth/login', 'POST /api/auth/google', 'GET /api/auth/me', 'GET /api/auth/verify-otp'],
    catalog: ['GET /api/products', 'GET /api/product/:id', 'GET /api/categories', 'GET /api/flash-sale', 'GET /api/vouchers'],
    search: ['GET /api/search', 'POST /api/search/voice', 'POST /api/search/image'],
    chatbot: ['POST /api/chatbot', 'GET /api/chatbot/history'],
    subscription: ['GET /api/subscription/plans', 'POST /api/subscription', 'GET /api/subscription'],
    campaign: ['GET /api/campaign', 'POST /api/campaign', 'GET /api/campaign/:id/performance'],
    warehouse: ['GET /api/warehouse/locations', 'GET /api/warehouse/inventory', 'POST /api/warehouse/inventory/reserve'],
    fraud: ['GET /api/fraud/alerts'],
    buyer: ['GET /api/cart', 'POST /api/cart', 'DELETE /api/cart/:id', 'GET /api/wishlist', 'POST /api/wishlist/:productId'],
    checkout: ['POST /api/checkout', 'GET /api/orders', 'GET /api/orders/:id/tracking'],
    seller: ['GET /api/seller/dashboard', 'POST /api/seller/products', 'POST /api/seller/products/:id/images'],
    admin: ['GET /api/admin/dashboard', 'GET /api/admin/users', 'PATCH /api/admin/users/:id/role'],
    payments: ['POST /api/payments/qris', 'POST /api/payments/midtrans', 'POST /api/payments/xendit'],
    realtime: ['Socket.IO events: chat:send, notification:send, order:update'],
    docs: ['GET /api/openapi.yaml'],
  });
});
app.get('/api/openapi.yaml', (req, res) => {
  res.sendFile(path.join(__dirname, '../openapi.yaml'));
});

app.use('/api/auth', authLimiter, authRoutes);
app.use('/api', catalogRoutes);
app.use('/api', cartRoutes);
app.use('/api', orderRoutes);
app.use('/api/seller', sellerRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/shipping', shippingRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/affiliate', affiliateRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/chatbot', chatbotRoutes);
app.use('/api/subscription', subscriptionRoutes);
app.use('/api/fraud', fraudRoutes);
app.use('/api/campaign', campaignRoutes);
app.use('/api/warehouse', warehouseRoutes);
app.use('/api/enterprise', enterpriseRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Endpoint tidak ditemukan', docs: '/api/docs' });
});

app.use(errorHandler);

module.exports = { app };
