const express = require('express');
const multer = require('multer');
const { randomUUID } = require('crypto');
const { authenticate, authorize } = require('../../middlewares/auth');
const { orders, products } = require('../../data/store');
const { uploadImage } = require('../../utils/cloudinary');

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024, files: 6 } });

router.use(authenticate, authorize('seller', 'admin'));

router.get('/dashboard', (req, res) => {
  const sellerProducts = products.filter((product) => product.sellerId === req.user.id || req.user.role === 'admin');
  const sellerProductIds = new Set(sellerProducts.map((product) => product.id));
  const sellerOrders = orders.filter((order) => order.items.some((item) => sellerProductIds.has(item.productId)));

  res.json({
    summary: {
      products: sellerProducts.length,
      orders: sellerOrders.length,
      revenue: sellerOrders.reduce((sum, order) => sum + order.grandTotal, 0),
      conversionRate: 3.8,
    },
    salesChart: [
      { label: 'Sen', revenue: 1200000 },
      { label: 'Sel', revenue: 980000 },
      { label: 'Rab', revenue: 1610000 },
      { label: 'Kam', revenue: 1420000 },
      { label: 'Jum', revenue: 2200000 },
    ],
    lowStock: sellerProducts.filter((product) => product.stock < 100),
  });
});

router.post('/products', (req, res) => {
  const product = {
    id: products.length + 1,
    sellerId: req.user.id,
    name: req.body.name,
    slug: String(req.body.name || 'produk-'+Date.now()).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    category: req.body.category || 'fashion',
    price: Number(req.body.price || 0),
    oldPrice: Number(req.body.oldPrice || req.body.price || 0),
    sold: 0,
    rating: 0,
    reviewCount: 0,
    discount: Number(req.body.discount || 0),
    location: req.body.location || 'Jakarta',
    image: req.body.image || 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=700&q=80',
    images: [],
    badge: req.body.badge || 'Baru',
    stock: Number(req.body.stock || 0),
    tags: req.body.tags || [],
    createdAt: new Date().toISOString(),
  };

  products.push(product);
  res.status(201).json(product);
});

router.post('/products/:id/images', upload.array('images', 6), async (req, res, next) => {
  try {
    const product = products.find((item) => item.id === Number(req.params.id));

    if (!product) {
      return res.status(404).json({ message: 'Produk tidak ditemukan' });
    }

    const uploadPromises = (req.files || []).map(file => uploadImage(file.buffer));
    const uploadResults = await Promise.all(uploadPromises);

    const uploaded = uploadResults.map((result, index) => ({
      id: result.public_id,
      fileName: req.files[index].originalname,
      url: result.url,
      mode: 'cloudinary-upload',
    }));

    product.images.push(...uploaded.map((file) => file.url));
    if (!product.image && uploaded[0]) {
      product.image = uploaded[0].url;
    }

    res.status(201).json({ uploaded, product });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
