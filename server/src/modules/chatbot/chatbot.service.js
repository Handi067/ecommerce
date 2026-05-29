const { chats, users } = require('../../data/store');
const { randomUUID } = require('crypto');

const buildReply = (message, userId) => {
  const normalized = String(message || '').toLowerCase();
  if (normalized.includes('diskon') || normalized.includes('voucher')) {
    return 'Periksa voucher terbaru di homepage. Saya rekomendasikan FLASH55 untuk promo ini.';
  }
  if (normalized.includes('gratis ongkir')) {
    return 'Gratis ongkir berlaku untuk pesanan di atas Rp100.000 dengan kode GRATISONGKIR.';
  }
  if (normalized.includes('return') || normalized.includes('retur')) {
    return 'Untuk pengembalian barang, kunjungi pusat retur dan ikuti langkah auto-return pada dashboard order Anda.';
  }
  if (normalized.includes('seller') || normalized.includes('toko')) {
    return 'Pusat seller tersedia di /seller. Anda dapat mengelola produk, kampanye, dan laporan penjualan di sana.';
  }
  return 'Halo! Anda bisa menanyakan promo, order, pembayaran, atau bantuan seller. Saya siap membantu.';
};

const appendChat = ({ userId, message, reply }) => {
  const now = new Date().toISOString();
  const chatEntry = {
    id: randomUUID(),
    roomId: `room_${userId}`,
    senderId: userId,
    receiverId: 'shopedia_bot',
    message,
    reply,
    createdAt: now,
  };
  chats.push(chatEntry);
  return chatEntry;
};

const ask = ({ userId, message }) => {
  const user = users.find((item) => item.id === userId) || { id: userId };
  const reply = buildReply(message, user.id);
  return appendChat({ userId: user.id, message, reply });
};

const history = (userId) => chats.filter((item) => item.senderId === userId || item.receiverId === userId);

module.exports = { ask, history };
