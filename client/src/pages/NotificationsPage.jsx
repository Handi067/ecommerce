import { useState } from 'react';
import { Bell, CheckCircle2, Trash2 } from 'lucide-react';

export function NotificationPage() {
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Promo 5.5 Mega Sale dimulai', description: 'Cek koleksi diskon 50% untuk kategori favorit.', read: false },
    { id: 2, title: 'Order kamu sedang diproses', description: 'Seller sedang menyiapkan paketmu untuk dikirim.', read: false },
    { id: 3, title: 'Perubahan kebijakan pengembalian', description: 'Refund sekarang diproses lebih cepat.', read: true },
  ]);

  const markAllRead = () => {
    setNotifications((current) => current.map((item) => ({ ...item, read: true })));
  };

  const deleteNotification = (id) => {
    setNotifications((current) => current.filter((item) => item.id !== id));
  };

  return (
    <main className="page-panel">
      <section className="panel">
        <div className="section-head">
          <div>
            <p className="eyebrow">Notifikasi</p>
            <h1>Update terbaru</h1>
          </div>
          <button className="secondary-button small" type="button" onClick={markAllRead}>
            <CheckCircle2 size={14} /> Tandai semua dibaca
          </button>
        </div>
        <div className="notification-list">
          {notifications.length ? (
            notifications.map((notification) => (
              <div key={notification.id} className={`notification-card ${notification.read ? 'read' : ''}`}>
                <div>
                  <strong>{notification.title}</strong>
                  <p>{notification.description}</p>
                </div>
                <button className="icon-button" type="button" onClick={() => deleteNotification(notification.id)}>
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          ) : (
            <p>Tidak ada notifikasi baru.</p>
          )}
        </div>
      </section>
    </main>
  );
}
