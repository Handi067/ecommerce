const { randomUUID } = require('crypto');
const { carts, orders, products, vouchers } = require('../../data/store');
const cartService = require('../cart/cart.service');
const { createPayment } = require('../payments/payment.service');
const { ApiError } = require('../../utils/apiError');

const buildRoute = (address) => [
  { name: 'Gudang Jakarta', description: 'Asal paket diproses', location: 'Gudang pusat', eta: 'Hari ini', status: 'delivered', coords: { lat: -6.200000, lng: 106.816666 } },
  { name: 'On the way', description: 'Kurir sedang menuju tujuan', location: 'Dalam perjalanan', eta: '1-2 jam lagi', status: 'shipped', coords: { lat: -6.250000, lng: 106.800000 } },
  { name: address, description: 'Alamat tujuan pelanggan', location: 'Tujuan akhir', eta: 'Estimasi tiba', status: 'delivered', coords: { lat: -6.300000, lng: 106.820000 } },
];

const checkout = async (userId = 'guest', payload = {}) => {
  const cart = cartService.getCart(userId);
  if (!cart.items.length) {
    throw new ApiError(400, 'Keranjang masih kosong');
  }

  const voucher = vouchers.find((item) => item.code === payload.voucherCode);
  const discount = voucher && cart.totalPrice >= voucher.minSpend ? voucher.value : 0;
  const shippingCost = payload.freeShipping ? 0 : 18000;
  const coinsUsed = Number(payload.coinsUsed || 0);
  const grandTotal = Math.max(0, cart.totalPrice + shippingCost - discount - coinsUsed);
  const payment = await createPayment(payload.paymentProvider || 'qris', {
    amount: grandTotal,
    customerName: payload.buyer || 'Buyer',
    orderId: `ORD-${Date.now()}`,
  });

  const addressText = payload.address || 'Alamat demo';
  const route = buildRoute(addressText);
  const order = {
    id: randomUUID(),
    userId,
    items: cart.items.map((item) => ({
      productId: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      subtotal: item.subtotal,
    })),
    address: addressText,
    courier: payload.courier || 'jne',
    status: 'waiting_payment',
    payment,
    shippingCost,
    discount,
    coinsUsed,
    totalPrice: cart.totalPrice,
    grandTotal,
    route,
    currentLocation: route[0],
    tracking: [
      { status: 'created', message: 'Pesanan dibuat', createdAt: new Date().toISOString() },
      { status: 'waiting_payment', message: 'Menunggu pembayaran', createdAt: new Date().toISOString() },
    ],
    createdAt: new Date().toISOString(),
  };

  orders.push(order);
  carts.set(userId, []);

  for (const item of order.items) {
    const product = products.find((entry) => entry.id === item.productId);
    if (product) {
      product.stock = Math.max(0, product.stock - item.quantity);
      product.sold += item.quantity;
    }
  }

  return order;
};

const listOrders = (userId, role) => {
  if (role === 'admin') {
    return orders;
  }
  return orders.filter((order) => order.userId === userId);
};

const getOrder = (userId, role, id) => {
  const order = orders.find((item) => item.id === id);
  if (!order) {
    throw new ApiError(404, 'Pesanan tidak ditemukan');
  }
  if (role !== 'admin' && order.userId !== userId) {
    throw new ApiError(404, 'Pesanan tidak ditemukan');
  }
  return order;
};

const tracking = (id) => {
  const order = orders.find((item) => item.id === id);
  if (!order) {
    throw new ApiError(404, 'Pesanan tidak ditemukan');
  }
  return order.tracking;
};

module.exports = { checkout, listOrders, getOrder, tracking };
