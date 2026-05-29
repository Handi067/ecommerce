import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { apiFetch, formatRupiah } from '../lib/api';

const statusLabels = {
  waiting_payment: 'Menunggu pembayaran',
  paid: 'Dibayar',
  packed: 'Diproses',
  shipped: 'Dikirim',
  delivered: 'Diterima',
  cancelled: 'Dibatalkan',
  refunded: 'Dikembalikan',
};

export function OrderDetailPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    apiFetch(`/orders/${id}`)
      .then((data) => {
        setOrder(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Gagal memuat detail pesanan');
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <main className="page-panel">
        <section className="panel">Memuat detail pesanan...</section>
      </main>
    );
  }

  if (error) {
    return (
      <main className="page-panel">
        <section className="panel">Terjadi kesalahan: {error}</section>
      </main>
    );
  }

  if (!order) {
    return null;
  }

  const route = order.route || [];
  const currentIndex = route.findIndex((point) => point.name === order.currentLocation);
  const activeIndex = currentIndex >= 0 ? currentIndex : route.length - 1;

  return (
    <main className="page-panel">
      <section className="panel">
        <div className="section-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', flexWrap: 'wrap' }}>
          <div>
            <p className="eyebrow">Lacak Pengiriman</p>
            <h1>Pesanan {order.id}</h1>
          </div>
          <Link className="secondary-button small" to="/orders">
            Kembali ke riwayat
          </Link>
        </div>

        <div style={{ display: 'grid', gap: '20px' }}>
          <section className="panel" style={{ padding: '24px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '20px', alignItems: 'center' }}>
              <div>
                <p style={{ margin: 0, color: '#475569' }}>Status pesanan</p>
                <h2 style={{ margin: '8px 0' }}>{statusLabels[order.status] || order.status}</h2>
                <p style={{ margin: 0, color: '#64748b' }}>{order.courier.toUpperCase()} • {order.payment?.status === 'paid' ? 'Pembayaran berhasil' : 'Belum dibayar'}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ margin: 0, color: '#475569' }}>Total</p>
                <strong style={{ fontSize: '1.5rem' }}>{formatRupiah(order.grandTotal)}</strong>
              </div>
            </div>
          </section>

          <section className="panel" style={{ padding: '24px' }}>
            <h3>Rute pengiriman</h3>
            <div style={{ position: 'relative', minHeight: '250px', marginTop: '18px', borderRadius: '20px', background: '#eef2ff', padding: '22px', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', left: '10%', right: '10%', top: '50%', height: '4px', background: '#bfdbfe', transform: 'translateY(-50%)' }} />
              {route.map((point, index) => {
                const left = route.length > 1 ? (index / (route.length - 1)) * 100 : 0;
                const active = index <= activeIndex;
                return (
                  <div key={point.name} style={{ position: 'absolute', left: `${left}%`, top: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center', width: '130px' }}>
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      display: 'grid',
                      placeItems: 'center',
                      margin: '0 auto 10px',
                      background: active ? '#4338ca' : '#ffffff',
                      color: active ? '#fff' : '#0f172a',
                      border: '2px solid #c7d2fe',
                    }}>
                      {index === 0 ? '🏭' : index === route.length - 1 ? '🏁' : '🚚'}
                    </div>
                    <strong style={{ display: 'block', fontSize: '0.95rem' }}>{point.name}</strong>
                    <small style={{ color: '#475569' }}>{point.status}</small>
                  </div>
                );
              })}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px', marginTop: '18px' }}>
              {route.map((point) => (
                <div key={point.name} style={{ padding: '14px', borderRadius: '16px', background: '#fff', border: '1px solid #e2e8f0' }}>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: '#64748b' }}>{point.description || 'Checkpoint'}</p>
                  <strong style={{ display: 'block', marginTop: '8px' }}>{point.name}</strong>
                  <p style={{ margin: '8px 0 0', color: '#64748b', fontSize: '0.9rem' }}>ETA: {point.eta}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="panel" style={{ padding: '24px' }}>
            <h3>Detail pesanan</h3>
            <div style={{ display: 'grid', gap: '14px', marginTop: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div style={{ padding: '16px', borderRadius: '16px', background: '#f8fafc' }}>
                  <p style={{ margin: 0, color: '#475569' }}>Alamat</p>
                  <strong>{order.address}</strong>
                </div>
                <div style={{ padding: '16px', borderRadius: '16px', background: '#f8fafc' }}>
                  <p style={{ margin: 0, color: '#475569' }}>Kurir</p>
                  <strong>{order.courier}</strong>
                </div>
              </div>
              <div style={{ padding: '16px', borderRadius: '16px', background: '#f8fafc' }}>
                <p style={{ margin: 0, color: '#475569' }}>Daftar item</p>
                <ul style={{ margin: '10px 0 0', paddingLeft: '18px' }}>
                  {order.items.map((item) => (
                    <li key={item.productId} style={{ marginBottom: '8px' }}>
                      {item.name} • {item.quantity} x {formatRupiah(item.price)} = {formatRupiah(item.subtotal)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="panel" style={{ padding: '24px' }}>
            <h3>Lacak status</h3>
            <div style={{ display: 'grid', gap: '14px', marginTop: '16px' }}>
              {order.tracking?.map((event) => (
                <div key={event.createdAt} style={{ padding: '16px', borderRadius: '16px', background: '#fff', border: '1px solid #e2e8f0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'center' }}>
                    <strong>{event.status}</strong>
                    <small style={{ color: '#64748b' }}>{new Date(event.createdAt).toLocaleString('id-ID')}</small>
                  </div>
                  <p style={{ margin: '10px 0 0', color: '#475569' }}>{event.message}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
