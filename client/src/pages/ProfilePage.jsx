import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Bell, CreditCard, Gift, Heart, ShieldCheck, ShoppingBag, User, Wallet, Zap } from 'lucide-react';
import { apiFetch, formatRupiah } from '../lib/api';
import { useWishlist } from '../hooks/useWishlist';
import { updateProfile } from '../features/auth/authSlice';

const tierLabel = (points) => {
  if (points >= 5000) return 'Platinum';
  if (points >= 2000) return 'Gold';
  if (points >= 1000) return 'Silver';
  return 'Bronze';
};

const nextTierTarget = (points) => {
  if (points >= 5000) return 5000;
  if (points >= 2000) return 5000;
  if (points >= 1000) return 2000;
  return 1000;
};

export function ProfilePage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { count: wishlistCount } = useWishlist();
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [editing, setEditing] = useState(false);
  const [profileForm, setProfileForm] = useState({ name: user?.name || '', email: user?.email || '' });

  useEffect(() => {
    if (user) {
      apiFetch('/orders')
        .then((data) => {
          setOrders(data || []);
          setLoadingOrders(false);
        })
        .catch(() => setLoadingOrders(false));
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      setProfileForm({ name: user.name || '', email: user.email || '' });
    }
  }, [user]);

  if (!user) {
    return (
      <main className="page-panel">
        <section className="panel">
          <h1>Akun</h1>
          <p>Silakan login untuk melihat detail profil.</p>
        </section>
      </main>
    );
  }

  const points = user.loyaltyPoint || 0;
  const tier = tierLabel(points);
  const goal = nextTierTarget(points);
  const progress = Math.min(100, Math.round((points / goal) * 100));
  const recentOrders = orders.slice(0, 3);
  const totalSpent = orders.reduce((sum, order) => sum + (order.grandTotal || 0), 0);

  const handleSaveProfile = (event) => {
    event.preventDefault();
    dispatch(updateProfile(profileForm));
    setEditing(false);
  };

  return (
    <main className="page-panel">
      <section className="panel profile-card" style={{ display: 'grid', gap: '24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '24px', alignItems: 'center' }}>
          <div>
            <p className="eyebrow">Profil Saya</p>
            <h1>{user.name}</h1>
            <p>{user.email}</p>
            <div className="detail-badges" style={{ gap: '10px', marginTop: '16px' }}>
              <span>
                <User /> {user.role}
              </span>
              <span>
                <ShieldCheck /> Akses aman
              </span>
              {user.affiliateCode && (
                <span>
                  <Gift /> {user.affiliateCode}
                </span>
              )}
            </div>
          </div>
          <div className="profile-actions" style={{ display: 'grid', gap: '12px' }}>
            <Link className="primary-button" to="/orders">
              <ShoppingBag size={16} /> Pesanan Saya
            </Link>
            <Link className="secondary-button" to="/wishlist">
              <Heart size={16} /> Wishlist
            </Link>
            <Link className="secondary-button" to="/notifications">
              <Bell size={16} /> Notifikasi
            </Link>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
          <div className="profile-summary-card">
            <strong>{wishlistCount}</strong>
            <p>Wishlist</p>
          </div>
          <div className="profile-summary-card">
            <strong>{orders.length}</strong>
            <p>Pesanan</p>
          </div>
          <div className="profile-summary-card">
            <strong>{formatRupiah(totalSpent)}</strong>
            <p>Total Belanja</p>
          </div>
          <div className="profile-summary-card">
            <strong>{points} pts</strong>
            <p>Loyalty Points</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px' }}>
          <div style={{ padding: '22px', borderRadius: '24px', background: '#f8fafc' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Wallet size={20} />
              <div>
                <p className="eyebrow">Tingkat keanggotaan</p>
                <h3>{tier}</h3>
              </div>
            </div>
            <p style={{ margin: '16px 0 8px', color: '#475569' }}>Butuh {goal - points} poin lagi untuk naik ke tingkat berikutnya.</p>
            <div style={{ width: '100%', background: '#e2e8f0', borderRadius: '999px', height: '12px' }}>
              <div style={{ width: `${progress}%`, height: '100%', background: '#4338ca', borderRadius: '999px' }} />
            </div>
          </div>

          <div style={{ padding: '22px', borderRadius: '24px', background: '#f8fafc' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Zap size={20} />
              <div>
                <p className="eyebrow">Keamanan akun</p>
                <h3>Sandi tersimpan aman</h3>
              </div>
            </div>
            <p style={{ margin: '16px 0 0', color: '#475569' }}>Aktifkan 2FA dan periksa riwayat login untuk menjaga keamanan akun.</p>
          </div>
        </div>

        <section className="panel" style={{ padding: '24px' }}>
          <div className="section-head">
            <div>
              <p className="eyebrow">Edit profil</p>
              <h2>Pengaturan akun</h2>
            </div>
            <button className="secondary-button small" type="button" onClick={() => setEditing((current) => !current)}>
              {editing ? 'Batal' : 'Ubah Profil'}
            </button>
          </div>
          {editing ? (
            <form onSubmit={handleSaveProfile} style={{ display: 'grid', gap: '16px', marginTop: '16px' }}>
              <label>
                Nama lengkap
                <input type="text" value={profileForm.name} onChange={(e) => setProfileForm((prev) => ({ ...prev, name: e.target.value }))} />
              </label>
              <label>
                Email
                <input type="email" value={profileForm.email} onChange={(e) => setProfileForm((prev) => ({ ...prev, email: e.target.value }))} />
              </label>
              <button className="primary-button" type="submit">
                Simpan perubahan
              </button>
            </form>
          ) : (
            <div style={{ display: 'grid', gap: '12px', marginTop: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <div style={{ padding: '16px', borderRadius: '18px', background: '#ffffff', border: '1px solid #e2e8f0' }}>
                  <p className="eyebrow">Email</p>
                  <strong>{user.email}</strong>
                </div>
                <div style={{ padding: '16px', borderRadius: '18px', background: '#ffffff', border: '1px solid #e2e8f0' }}>
                  <p className="eyebrow">Role</p>
                  <strong>{user.role}</strong>
                </div>
              </div>
              <div style={{ padding: '16px', borderRadius: '18px', background: '#ffffff', border: '1px solid #e2e8f0' }}>
                <p className="eyebrow">Alamat default</p>
                <strong>{user.address || 'Jl. Contoh Alamat No. 12, Jakarta'}</strong>
              </div>
            </div>
          )}
        </section>

        <section className="panel" style={{ padding: '24px' }}>
          <div className="section-head">
            <div>
              <p className="eyebrow">Ringkasan pesanan</p>
              <h2>Pesanan terbaru</h2>
            </div>
            <Link to="/orders" className="secondary-button small">
              Selengkapnya
            </Link>
          </div>
          {loadingOrders ? (
            <p>Memuat pesanan...</p>
          ) : recentOrders.length ? (
            <div style={{ display: 'grid', gap: '12px' }}>
              {recentOrders.map((order) => (
                <div key={order.id} style={{ padding: '16px', borderRadius: '18px', background: '#fff', border: '1px solid #e2e8f0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
                    <strong>{order.id}</strong>
                    <span>{formatRupiah(order.grandTotal)}</span>
                  </div>
                  <p style={{ margin: '8px 0 0', color: '#64748b' }}>{order.status}</p>
                </div>
              ))}
            </div>
          ) : (
            <p>Tidak ada pesanan terbaru.</p>
          )}
        </section>
      </section>
    </main>
  );
}
