const { randomUUID } = require('crypto');
const { config } = require('../../config/env');

const createQris = ({ amount, orderId }) => ({
  provider: 'qris',
  orderId,
  amount,
  status: 'pending',
  qrString: `00020101021226600014ID.SHOPEDIA0118${orderId}520453995303360540${amount}5802ID6304MOCK`,
  expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
});

const createShopeePay = ({ amount, orderId, customerName }) => ({
  provider: 'shopeepay',
  orderId,
  amount,
  status: 'pending',
  mode: 'mock',
  deeplink: `shopeepay://pay/checkout?order=${orderId}&amount=${amount}`,
  checkoutUrl: `https://shopeepay.id/checkout/${orderId}`,
  customerName,
  expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
});

const createMidtrans = ({ amount, orderId, customerName }) => ({
  provider: 'midtrans',
  orderId,
  amount,
  status: 'pending',
  mode: config.midtransServerKey ? 'live-adapter-ready' : 'mock',
  redirectUrl: `https://app.sandbox.midtrans.com/snap/v4/redirection/${randomUUID()}`,
  customerName,
});

const createXendit = ({ amount, orderId, customerName }) => ({
  provider: 'xendit',
  orderId,
  amount,
  status: 'pending',
  mode: config.xenditSecretKey ? 'live-adapter-ready' : 'mock',
  invoiceUrl: `https://checkout-staging.xendit.co/web/${randomUUID()}`,
  customerName,
});

const createPayment = async (provider, payload) => {
  const adapters = {
    qris: createQris,
    shopeepay: createShopeePay,
    midtrans: createMidtrans,
    xendit: createXendit,
  };

  return (adapters[provider] || createQris)(payload);
};

module.exports = { createPayment };
