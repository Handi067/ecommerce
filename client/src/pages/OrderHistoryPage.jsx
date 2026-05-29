import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { formatRupiah, apiFetch } from '../lib/api';

const statusLabels = {
  waiting_payment: 'Menunggu pembayaran',
  paid: 'Dibayar',
  packed: 'Diproses',
  shipped: 'Dikirim',
  delivered: 'Diterima',
  cancelled: 'Dibatalkan',
  refunded: 'Dikembalikan',
};

export function OrderHistoryPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    apiFetch('/orders')
      .then((data) => {
        setOrders(data || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Gagal memuat riwayat pesanan');
        setLoading(false);
      });
  }, []);

  return (
    <main className="page-panel">
      <section className="panel">
        <div className="section-head">
          <div>
            <p className="eyebrow">Pesanan</p>
            <h1>Riwayat order</h1>
          </div>
          <span>{loading ? 'Memuat...' : `${orders.length} pesanan terbaru`}</span>
        </div>

        {loading ? (
          <div className="empty-state">Memuat riwayat pesanan...</div>
        ) : error ? (
          <div className="empty-state">Terjadi kesalahan: {error}</div>
        ) : orders.length === 0 ? (
          <div className="empty-state">Belum ada riwayat pesanan.</div>
        ) : (
          <div className="order-list">
            {orders.map((order) => (
              <div key={order.id} className="order-card">
                <div className="order-card-header">
                  <div>
                    <strong>{order.id}</strong>
                    <small>{new Date(order.createdAt).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</small>
                  </div>
                  <span>{statusLabels[order.status] || order.status}</span>
                </div>

                <div className="order-card-body">
                  <div>
                    <p>{order.items.length} produk</p>
                    <strong>{formatRupiah(order.grandTotal)}</strong>
                  </div>
                  <div>
                    <p>Kurir: {order.courier}</p>
                    <p>{order.address}</p>
                  </div>
                </div>

                <div className="order-card-footer">
                  <p>{order.items.slice(0, 2).map((item) => item.name).join(', ')}{order.items.length > 2 ? ` dan ${order.items.length - 2} lainnya` : ''}</p>
                  <Link className="secondary-button small" to={`/orders/${order.id}`}>
                    Lacak Pengiriman
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
