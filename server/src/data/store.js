const bcrypt = require('bcryptjs');

const passwordHash = bcrypt.hashSync('password123', 10);

const users = [
  {
    id: 'usr_admin',
    name: 'Admin Shopedia',
    email: 'admin@shopedia.test',
    passwordHash,
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    loyaltyPoint: 9800,
    affiliateCode: 'ADMIN55',
    createdAt: '2026-05-01T00:00:00.000Z',
  },
  {
    id: 'usr_seller',
    name: 'Seller Nusantara',
    email: 'seller@shopedia.test',
    passwordHash,
    role: 'seller',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    loyaltyPoint: 2100,
    affiliateCode: 'SELLER55',
    createdAt: '2026-05-03T00:00:00.000Z',
  },
  {
    id: 'usr_buyer',
    name: 'Buyer Demo',
    email: 'buyer@shopedia.test',
    passwordHash,
    role: 'buyer',
    avatar: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=200&q=80',
    loyaltyPoint: 450,
    affiliateCode: 'BUYER55',
    createdAt: '2026-05-08T00:00:00.000Z',
  },
];

const categories = [
  { id: 'fashion-pria', name: 'Fashion Pria', icon: 'shirt' },
  { id: 'fashion-wanita', name: 'Fashion Wanita', icon: 'sparkles' },
  { id: 'fashion-muslim', name: 'Fashion Muslim', icon: 'heart' },
  { id: 'sepatu', name: 'Sepatu', icon: 'activity' },
  { id: 'tas', name: 'Tas & Aksesoris', icon: 'bag' },
  { id: 'beauty-skincare', name: 'Beauty & Skincare', icon: 'sparkle' },
  { id: 'makanan-frozen', name: 'Makanan & Frozen', icon: 'bag' },
  { id: 'gadget-laptop', name: 'Gadget & Komputer', icon: 'phone' },
  { id: 'smartwatch-audio', name: 'Smartwatch & Audio', icon: 'activity' },
  { id: 'home-appliance', name: 'Home & Furniture', icon: 'home' },
  { id: 'otomotif-sparepart', name: 'Otomotif & Sparepart', icon: 'wheel' },
  { id: 'olahraga-outdoor', name: 'Olahraga & Camping', icon: 'activity' },
  { id: 'hobi-koleksi', name: 'Hobi & Action Figure', icon: 'gift' },
  { id: 'digital-topup', name: 'Voucher & Top Up', icon: 'wallet-cards' },
  { id: 'tiket-event', name: 'Tiket & Konser', icon: 'ticket' },
  { id: 'produk-umkm', name: 'UMKM & Handmade', icon: 'sparkle' },
  { id: 'thrift-luxury', name: 'Thrift & Luxury', icon: 'shield-check' },
  { id: 'smart-iot', name: 'Smart Home & IoT', icon: 'cpu' },
  { id: 'eco-friendly', name: 'Eco-Friendly & Lokal', icon: 'leaf' },
  { id: 'b2b-wholesale', name: 'B2B Wholesale', icon: 'layers' }
];

const products = [
  {
    id: 1,
    sellerId: 'usr_seller',
    name: 'Sneakers Casual Premium Multi-SKU Edition',
    slug: 'sneakers-casual-premium-sku',
    category: 'sepatu',
    price: 129000,
    oldPrice: 249000,
    sold: 1280,
    rating: 4.8,
    reviewCount: 322,
    discount: 48,
    location: 'Jakarta Barat',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=700&q=80'
    ],
    badge: 'Official Store',
    stock: 120,
    tags: ['sepatu', 'fashion', 'sneakers', 'multisku'],
    createdAt: '2026-05-05T08:00:00.000Z',
    type: 'multisku',
    skus: [
      { id: 'sku_1_red_39', color: 'Merah', size: '39', price: 129000, stock: 45, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80' },
      { id: 'sku_1_red_40', color: 'Merah', size: '40', price: 135000, stock: 35, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80' },
      { id: 'sku_1_black_39', color: 'Hitam', size: '39', price: 139000, stock: 20, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80' },
      { id: 'sku_1_black_40', color: 'Hitam', size: '40', price: 145000, stock: 20, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80' }
    ]
  },
  {
    id: 2,
    sellerId: 'usr_seller',
    name: 'Smartwatch AMOLED Subscription Health Optimizer',
    slug: 'smartwatch-amoled-subscription',
    category: 'smartwatch-audio',
    price: 219000,
    oldPrice: 399000,
    sold: 845,
    rating: 4.7,
    reviewCount: 189,
    discount: 45,
    location: 'Kota Bandung',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80',
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80'],
    badge: 'Star Seller',
    stock: 88,
    tags: ['smartwatch', 'gadget', 'sport', 'subscription'],
    createdAt: '2026-05-07T08:00:00.000Z',
    type: 'subscription',
    subscriptionTerms: {
      intervalMonths: 1,
      discountPercent: 10,
      description: 'Dapatkan refill strap & update sensor data AI kesehatan otomatis tiap bulan!'
    }
  },
  {
    id: 3,
    sellerId: 'usr_seller',
    name: 'Skincare Serum Brightening 30ml Frequently Bundle',
    slug: 'serum-brightening-bundle',
    category: 'beauty-skincare',
    price: 76000,
    oldPrice: 115000,
    sold: 2300,
    rating: 4.9,
    reviewCount: 690,
    discount: 34,
    location: 'Tangerang',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=700&q=80',
    images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=700&q=80'],
    badge: 'Gratis Ongkir Extra',
    stock: 310,
    tags: ['skincare', 'serum', 'beauty', 'bundle'],
    createdAt: '2026-05-09T08:00:00.000Z',
    type: 'bundle',
    bundleItems: [
      { name: 'Brightening Serum 30ml', price: 76000, img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=700&q=80' },
      { name: 'Premium Hydrating Facial Wash', price: 45000, img: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=200&q=80' },
      { name: 'Glowing Face Toner Mist', price: 39000, img: 'https://images.unsplash.com/photo-1608248597481-496100c8c836?auto=format&fit=crop&w=200&q=80' }
    ],
    bundlePrice: 135000, // Regular sum: 76k+45k+39k = 160k (Bundle saves 25k!)
    bundleDiscount: 15
  },
  {
    id: 4,
    sellerId: 'usr_seller',
    name: 'Lampu Meja Minimalis LED (Flash Stock Limited)',
    slug: 'lampu-meja-led-limited',
    category: 'home-appliance',
    price: 89000,
    oldPrice: 149000,
    sold: 640,
    rating: 4.6,
    reviewCount: 110,
    discount: 40,
    location: 'Surabaya',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80',
    images: ['https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80'],
    badge: 'Limited Stock',
    stock: 3, // Real flash stock count!
    tags: ['lampu', 'rumah', 'led', 'limited'],
    createdAt: '2026-05-11T08:00:00.000Z',
    type: 'limited',
    velocityAnalytics: {
      clicksLastHour: 342,
      salesVelocityRating: 'High Speed',
      expectedOutofStockHrs: 1.5
    }
  },
  {
    id: 5,
    sellerId: 'usr_seller',
    name: 'Kopi Susu Gula Aren Premium (B2B Wholesale)',
    slug: 'kopi-susu-b2b-wholesale',
    category: 'makanan-frozen',
    price: 42000,
    oldPrice: 65000,
    sold: 4100,
    rating: 4.9,
    reviewCount: 932,
    discount: 35,
    location: 'Yogyakarta',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=700&q=80',
    images: ['https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=700&q=80'],
    badge: 'B2B Wholesale',
    stock: 530,
    tags: ['kopi', 'makanan', 'minuman', 'wholesale'],
    createdAt: '2026-05-12T08:00:00.000Z',
    type: 'wholesale',
    wholesaleTiers: [
      { minQty: 1, maxQty: 10, price: 42000 },
      { minQty: 11, maxQty: 50, price: 35000 },
      { minQty: 51, maxQty: 1000, price: 30000 }
    ]
  },
  {
    id: 6,
    sellerId: 'usr_seller',
    name: 'Headset Bluetooth Gaming Low Latency (Preorder)',
    slug: 'headset-bluetooth-preorder',
    category: 'smartwatch-audio',
    price: 154000,
    oldPrice: 289000,
    sold: 1520,
    rating: 4.8,
    reviewCount: 421,
    discount: 47,
    location: 'Jakarta Utara',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80',
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80'],
    badge: 'Pre-Order 7 Hari',
    stock: 180,
    tags: ['headset', 'gaming', 'bluetooth', 'preorder'],
    createdAt: '2026-05-13T08:00:00.000Z',
    type: 'preorder',
    preorderETA: 7 // ETA in days
  },
  {
    id: 7,
    sellerId: 'usr_seller',
    name: 'Custom Print-On-Demand Cotton Combed T-Shirt',
    slug: 'custom-pod-cotton-shirt',
    category: 'fashion-pria',
    price: 99000,
    oldPrice: 179000,
    sold: 380,
    rating: 4.7,
    reviewCount: 88,
    discount: 44,
    location: 'Tangerang Selatan',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=700&q=80',
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=700&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=700&q=80'
    ],
    badge: 'Custom Print',
    stock: 999,
    tags: ['fashion', 'tshirt', 'custom', 'pod'],
    createdAt: '2026-05-14T08:00:00.000Z',
    type: 'custom',
    customFields: {
      placeholder: 'Masukkan nama / logo Anda di sini...',
      placement: 'Dada Tengah'
    }
  },
  {
    id: 8,
    sellerId: 'usr_seller',
    name: 'Garena Shells 330 Koin Mobile (Digital Token)',
    slug: 'garena-shells-330-koin',
    category: 'digital-topup',
    price: 95000,
    oldPrice: 110000,
    sold: 12400,
    rating: 4.9,
    reviewCount: 2100,
    discount: 13,
    location: 'Instan Digital',
    image: 'https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?auto=format&fit=crop&w=700&q=80',
    images: ['https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?auto=format&fit=crop&w=700&q=80'],
    badge: 'Instan Kirim',
    stock: 9999,
    tags: ['voucher', 'topup', 'game', 'digital'],
    createdAt: '2026-05-15T08:00:00.000Z',
    type: 'digital',
    digitalData: {
      instructions: 'Kode kupon akan tertera instan di struk invoice dan dikirim via e-mail setelah pembayaran terkonfirmasi.',
      deliveryType: 'Virtual Item'
    }
  },
  {
    id: 9,
    sellerId: 'usr_seller',
    name: 'Exclusive Action Figure Gekkou Anime (Limited Auction)',
    slug: 'gekkou-action-figure-auction',
    category: 'hobi-koleksi',
    price: 1500000, // Starting bid
    oldPrice: 3500000,
    sold: 0,
    rating: 5.0,
    reviewCount: 0,
    discount: 57,
    location: 'Surabaya Timur',
    image: 'https://images.unsplash.com/photo-1608889174639-414d9b9b093a?auto=format&fit=crop&w=700&q=80',
    images: [
      'https://images.unsplash.com/photo-1608889174639-414d9b9b093a?auto=format&fit=crop&w=700&q=80',
      'https://images.unsplash.com/photo-1559583985-c80d8ad9b29f?auto=format&fit=crop&w=700&q=80'
    ],
    badge: 'Live Auction',
    stock: 1,
    tags: ['figure', 'anime', 'koleksi', 'auction'],
    createdAt: '2026-05-16T08:00:00.000Z',
    type: 'auction',
    auctionDetails: {
      startingBid: 1500000,
      currentHighestBid: 1850000,
      totalBids: 14,
      bidIncrement: 50000,
      endTime: '2026-06-25T18:00:00.000Z',
      history: [
        { bidder: 'Akbar77', amount: 1850000, time: '2026-05-20T11:00:00.000Z' },
        { bidder: 'Dinda_Cute', amount: 1800000, time: '2026-05-20T10:45:00.000Z' },
        { bidder: 'Rian_Gamer', amount: 1750000, time: '2026-05-20T09:12:00.000Z' }
      ]
    }
  },
  {
    id: 10,
    sellerId: 'usr_seller',
    name: 'Smart Eco E-Bike Rental (Booking Per Hari)',
    slug: 'eco-ebike-rental-day',
    category: 'olahraga-outdoor',
    price: 75000, // Price per day
    oldPrice: 120000,
    sold: 145,
    rating: 4.8,
    reviewCount: 34,
    discount: 37,
    location: 'Denpasar, Bali',
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=700&q=80',
    images: ['https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=700&q=80'],
    badge: 'Rental Harian',
    stock: 12,
    tags: ['sepeda', 'ebike', 'rental', 'eco'],
    createdAt: '2026-05-17T08:00:00.000Z',
    type: 'rental',
    rentalDetails: {
      pricePerDay: 75000,
      minDurationDays: 1,
      securityDeposit: 150000,
      availableSlots: 8
    }
  }
];

const vouchers = [
  { id: 'VCR-ONGKIR', code: 'GRATISONGKIR', type: 'shipping', value: 20000, minSpend: 30000 },
  { id: 'VCR-CASHBACK', code: 'CASHBACK10', type: 'cashback', value: 10, minSpend: 100000 },
  { id: 'VCR-FLASH', code: 'FLASH55', type: 'discount', value: 55000, minSpend: 250000 },
];

const carts = new Map();
const wishlists = new Map();
const orders = [
  {
    id: 'ord_1001',
    userId: 'usr_buyer',
    items: [
      {
        productId: 1,
        name: 'Sneakers Casual Premium Multi-SKU Edition',
        price: 129000,
        quantity: 1,
        subtotal: 129000,
      },
      {
        productId: 5,
        name: 'Paket Kopi Arabika Nusantara 250g',
        price: 79000,
        quantity: 2,
        subtotal: 158000,
      },
    ],
    address: 'Jl. Merdeka Selatan No. 10, Jakarta Selatan',
    courier: 'JNE',
    status: 'delivered',
    shippingCost: 18000,
    discount: 20000,
    coinsUsed: 0,
    totalPrice: 287000,
    grandTotal: 285000,
    payment: {
      provider: 'qris',
      externalId: 'PAY-1001',
      status: 'paid',
    },
    route: [
      { name: 'Gudang Jakarta', status: 'Processed', eta: '18 Mei', coords: { lat: -6.200, lng: 106.816 } },
      { name: 'Pusat Distribusi', status: 'In Transit', eta: '19 Mei', coords: { lat: -6.230, lng: 106.810 } },
      { name: 'Alamat Tujuan', status: 'Delivered', eta: '20 Mei', coords: { lat: -6.270, lng: 106.820 } },
    ],
    currentLocation: 'Alamat Tujuan',
    tracking: [
      { status: 'created', message: 'Pesanan dibuat', createdAt: '2026-05-18T08:30:00.000Z' },
      { status: 'paid', message: 'Pembayaran diterima', createdAt: '2026-05-18T09:12:00.000Z' },
      { status: 'shipped', message: 'Pesanan dikirim', createdAt: '2026-05-19T08:45:00.000Z' },
      { status: 'delivered', message: 'Pesanan diterima', createdAt: '2026-05-20T11:20:00.000Z' },
    ],
    createdAt: '2026-05-18T08:20:00.000Z',
  },
  {
    id: 'ord_1002',
    userId: 'usr_buyer',
    items: [
      {
        productId: 3,
        name: 'Skincare Serum Brightening 30ml',
        price: 76000,
        quantity: 1,
        subtotal: 76000,
      },
    ],
    address: 'Jl. Sudirman Kav. 88, Jakarta Pusat',
    courier: 'SiCepat',
    status: 'packed',
    shippingCost: 18000,
    discount: 0,
    coinsUsed: 0,
    totalPrice: 76000,
    grandTotal: 94000,
    payment: {
      provider: 'midtrans',
      externalId: 'PAY-1002',
      status: 'paid',
    },
    route: [
      { name: 'Gudang Jakarta', status: 'Processed', eta: '19 Mei', coords: { lat: -6.200, lng: 106.816 } },
      { name: 'Pusat Packing', status: 'Packed', eta: '20 Mei', coords: { lat: -6.225, lng: 106.815 } },
      { name: 'Alamat Tujuan', status: 'On Delivery', eta: '21 Mei', coords: { lat: -6.286, lng: 106.830 } },
    ],
    currentLocation: 'Pusat Packing',
    tracking: [
      { status: 'created', message: 'Pesanan dibuat', createdAt: '2026-05-19T10:00:00.000Z' },
      { status: 'paid', message: 'Pembayaran diterima', createdAt: '2026-05-19T10:31:00.000Z' },
      { status: 'packed', message: 'Pesanan sedang dipacking', createdAt: '2026-05-20T08:00:00.000Z' },
    ],
    createdAt: '2026-05-19T09:55:00.000Z',
  },
];
const reviews = [
  { id: 'rev_1', productId: 1, userId: 'usr_buyer', rating: 5, comment: 'Nyaman dan ringan.', createdAt: '2026-05-16T10:00:00.000Z' },
  { id: 'rev_2', productId: 3, userId: 'usr_buyer', rating: 5, comment: 'Cocok untuk kulit saya.', createdAt: '2026-05-17T10:00:00.000Z' },
];
const notifications = [];
const chats = [];
const affiliates = [];

const subscriptionPlans = [
  {
    id: 'plan_seller_basic',
    name: 'Seller Basic',
    price: 50000,
    currency: 'IDR',
    features: ['Dashboard penjualan', 'Promo dasar', 'Checkout QRIS', 'Support email'],
  },
  {
    id: 'plan_seller_pro',
    name: 'Seller Pro',
    price: 150000,
    currency: 'IDR',
    features: ['Semua Basic', 'Iklan seller', 'Analytics premium', 'Support prioritas'],
  },
  {
    id: 'plan_seller_enterprise',
    name: 'Seller Enterprise',
    price: 500000,
    currency: 'IDR',
    features: ['Semua Pro', 'Integrasi ERP', 'Multi warehouse', 'KYC advanced'],
  },
];

const subscriptions = [];

const campaigns = [
  {
    id: 'cmpn_1',
    name: 'Promo Launch 1',
    type: 'banner',
    budget: 200000,
    startAt: '2026-06-01T00:00:00.000Z',
    endAt: '2026-06-08T00:00:00.000Z',
    status: 'active',
    impressions: 8400,
    clicks: 490,
    revenue: 190000,
    createdAt: '2026-05-20T08:00:00.000Z',
  },
];

const warehouseLocations = [
  { id: 'wh_jkt', name: 'Gudang Jakarta', city: 'Jakarta', capacity: 10000 },
  { id: 'wh_sby', name: 'Gudang Surabaya', city: 'Surabaya', capacity: 8400 },
  { id: 'wh_bdg', name: 'Gudang Bandung', city: 'Bandung', capacity: 6000 },
];

const warehouseInventory = [
  { productId: 1, available: 70, reserved: 10, warehouseId: 'wh_jkt' },
  { productId: 2, available: 48, reserved: 8, warehouseId: 'wh_bdg' },
  { productId: 3, available: 290, reserved: 20, warehouseId: 'wh_sby' },
];

module.exports = {
  affiliates,
  carts,
  categories,
  chats,
  notifications,
  orders,
  products,
  reviews,
  users,
  vouchers,
  wishlists,
  subscriptionPlans,
  subscriptions,
  campaigns,
  warehouseLocations,
  warehouseInventory,
};
