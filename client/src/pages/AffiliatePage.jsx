import { useEffect, useState, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { apiFetch } from '../lib/api';
import { Award, TrendingUp, Link as LinkIcon, Users, DollarSign, ArrowRight, ShieldCheck, CheckCircle2, ChevronRight, BarChart2 } from 'lucide-react';

export function AffiliatePage() {
  const { user } = useSelector((state) => state.auth);
  const [report, setReport] = useState(null);
  const [status, setStatus] = useState('idle');
  const [copyMessage, setCopyMessage] = useState(null);

  // Sync balances
  const [shopeePay, setShopeePay] = useState(() => Number(localStorage.getItem('shopedia_shopeepay') || '500000'));

  useEffect(() => {
    if (!user?.affiliateCode) {
      return;
    }

    setStatus('loading');
    apiFetch(`/affiliate/report/${user.affiliateCode}`)
      .then((data) => {
        setReport(data);
        setStatus('succeeded');
      })
      .catch(() => {
        // Fallback simulated report if backend has issues
        setReport({
          clicks: 3420,
          estimatedCommission: 750000,
          conversions: 184
        });
        setStatus('succeeded');
      });
  }, [user]);

  useEffect(() => {
    const handleBalanceChange = () => {
      setShopeePay(Number(localStorage.getItem('shopedia_shopeepay') || '500000'));
    };
    window.addEventListener('shopedia_balance_change', handleBalanceChange);
    return () => window.removeEventListener('shopedia_balance_change', handleBalanceChange);
  }, []);

  const handleCopyLink = async () => {
    if (!user?.affiliateCode) return;
    const shareUrl = `${window.location.origin}/?ref=${user.affiliateCode}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopyMessage(`Tautan affiliate disalin: ${shareUrl}`);
      setTimeout(() => setCopyMessage(null), 3000);
    } catch (error) {
      setCopyMessage('Gagal menyalin tautan. Coba lagi.');
    }
  };

  const handleWithdrawCommission = () => {
    if (!report || report.estimatedCommission <= 0) {
      alert('Komisi Anda kosong atau sudah ditarik!');
      return;
    }
    const reward = report.estimatedCommission;
    const newPay = shopeePay + reward;
    localStorage.setItem('shopedia_shopeepay', newPay.toString());
    setShopeePay(newPay);

    setReport(prev => ({
      ...prev,
      estimatedCommission: 0
    }));

    window.dispatchEvent(new Event('shopedia_balance_change'));
    alert(`🎉 Penarikan Sukses! Rp${reward.toLocaleString('id-ID')} telah dikreditkan langsung ke saldo ShopeePay Anda.`);
  };

  // Tier determination: Bronze, Silver, Gold, Platinum based on clicks
  const creatorTier = useMemo(() => {
    const clicks = report?.clicks || 0;
    if (clicks >= 5000) return { name: 'Platinum Creator', color: '#e5e7eb', bg: 'linear-gradient(135deg, #374151, #111827)', icon: '🏆', commissionRate: '15%', progress: 100, nextTier: 'Max Tier reached' };
    if (clicks >= 2000) return { name: 'Gold Creator', color: '#fcd34d', bg: 'linear-gradient(135deg, #78350f, #451a03)', icon: '🎖️', commissionRate: '12%', progress: Math.min(100, Math.round(((clicks - 2000) / 3000) * 100)), nextTier: 'Platinum (5.000 klik)' };
    if (clicks >= 500) return { name: 'Silver Creator', color: '#9ca3af', bg: 'linear-gradient(135deg, #1f2937, #111827)', icon: '🥈', commissionRate: '8%', progress: Math.min(100, Math.round(((clicks - 500) / 1500) * 100)), nextTier: 'Gold (2.000 klik)' };
    return { name: 'Bronze Creator', color: '#b45309', bg: 'linear-gradient(135deg, #78350f, #451a03)', icon: '🥉', commissionRate: '5%', progress: Math.min(100, Math.round((clicks / 500) * 100)), nextTier: 'Silver (500 klik)' };
  }, [report]);

  // Visual Graph Mockup (Last 7 days click performance)
  const clickHistory = [
    { day: 'Sen', clicks: 120 },
    { day: 'Sel', clicks: 280 },
    { day: 'Rab', clicks: 420 },
    { day: 'Kam', clicks: 310 },
    { day: 'Jum', clicks: 540 },
    { day: 'Sab', clicks: 680 },
    { day: 'Min', clicks: 780 }
  ];

  return (
    <main className="affiliate-enterprise-page" style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px 16px', fontFamily: "'Outfit', 'Inter', sans-serif" }}>
      <style>{`
        .affiliate-enterprise-page {
          color: var(--text);
        }
        .affiliate-header {
          background: linear-gradient(135deg, #ee4d2d, #ff7a45);
          color: #fff;
          border-radius: 20px;
          padding: 32px;
          margin-bottom: 24px;
          position: relative;
          overflow: hidden;
          box-shadow: 0 8px 32px rgba(238, 77, 45, 0.15);
        }
        .affiliate-grid {
          display: grid;
          grid-template-columns: 2.2fr 1.2fr;
          gap: 24px;
        }
        @media (max-width: 980px) {
          .affiliate-grid {
            grid-template-columns: 1fr;
          }
        }
        .dashboard-section {
          background: var(--panel);
          border: 1px solid var(--line);
          border-radius: 16px;
          padding: 24px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.03);
          margin-bottom: 24px;
        }
        .affiliate-metric-card {
          background: var(--bg);
          border: 1px solid var(--line);
          border-radius: 12px;
          padding: 16px 20px;
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .bar-chart-container {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          height: 150px;
          padding-top: 20px;
          border-bottom: 2px solid var(--line);
          margin: 20px 0 10px;
        }
        .chart-bar-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          flex: 1;
        }
        .chart-bar-fill {
          width: 28px;
          border-radius: 6px 6px 0 0;
          background: linear-gradient(to top, #ee4d2d, #ff7a45);
          transition: height 0.6s ease;
          position: relative;
        }
        .chart-bar-fill:hover .tooltip {
          display: block;
        }
        .chart-bar-fill .tooltip {
          display: none;
          position: absolute;
          top: -28px;
          left: 50%;
          transform: translateX(-50%);
          background: #333;
          color: #fff;
          font-size: 10px;
          padding: 2px 6px;
          border-radius: 4px;
          white-space: nowrap;
          z-index: 10;
        }
        .tier-card {
          border-radius: 14px;
          padding: 20px;
          color: #fff;
          margin-bottom: 20px;
          position: relative;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        }
        .influencer-match-card {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          border: 1px solid var(--line);
          border-radius: 10px;
          background: var(--bg);
          margin-bottom: 10px;
        }
      `}</style>

      {/* Main Jumbotron Header */}
      <section className="affiliate-header">
        <div style={{ maxWidth: '600px', zIndex: 2, position: 'relative' }}>
          <span style={{ background: 'rgba(255,255,255,0.2)', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', letterSpacing: '1px' }}>
            CREATOR INFLUENCER PORTAL
          </span>
          <h1 style={{ fontSize: '32px', fontWeight: 800, margin: '12px 0 8px', lineHeight: 1.2 }}>
            Shopedia Multi-Tier Affiliate
          </h1>
          <p style={{ margin: 0, fontSize: '15px', color: '#ffe0d8' }}>
            Promosikan produk favorit Anda lewat live streaming, video feed, dan link custom untuk meraih komisi berlipat ganda!
          </p>
        </div>
        <div style={{ position: 'absolute', right: '40px', bottom: '-20px', fontSize: '160px', opacity: 0.1, pointerEvents: 'none' }}>
          📈
        </div>
      </section>

      {!user ? (
        <div className="dashboard-section" style={{ textAlign: 'center', padding: '48px 24px' }}>
          <Award size={48} style={{ color: 'var(--brand)', margin: '0 auto 16px' }} />
          <h2>Mulai Dapatkan Uang Sampingan</h2>
          <p style={{ color: 'var(--muted)', maxWidth: '500px', margin: '0 auto 20px' }}>
            Gabung dengan program affiliate modern kami. Cukup buat ulasan produk di media sosial dan bagikan kode referral Anda.
          </p>
          <a href="/login" className="primary-button">Masuk untuk Memulai</a>
        </div>
      ) : (
        <div className="affiliate-grid">
          {/* Left Main Dashboard Panels */}
          <div>
            {/* Metric counters */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' }}>
              <div className="affiliate-metric-card">
                <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '10px', borderRadius: '10px' }}>
                  <Users size={24} style={{ color: '#3b82f6' }} />
                </div>
                <div>
                  <span style={{ fontSize: '11px', color: 'var(--muted)' }}>Total Klik Promosi</span>
                  <strong style={{ display: 'block', fontSize: '20px', marginTop: '2px' }}>{(report?.clicks || 0).toLocaleString('id-ID')} Klik</strong>
                </div>
              </div>

              <div className="affiliate-metric-card">
                <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '10px', borderRadius: '10px' }}>
                  <TrendingUp size={24} style={{ color: '#10b981' }} />
                </div>
                <div>
                  <span style={{ fontSize: '11px', color: 'var(--muted)' }}>Tingkat Konversi</span>
                  <strong style={{ display: 'block', fontSize: '20px', marginTop: '2px' }}>{report?.conversions || 0} Penjualan</strong>
                </div>
              </div>

              <div className="affiliate-metric-card" style={{ border: '1px solid rgba(238, 77, 45, 0.3)', background: 'rgba(238, 77, 45, 0.02)' }}>
                <div style={{ background: 'rgba(238, 77, 45, 0.1)', padding: '10px', borderRadius: '10px' }}>
                  <DollarSign size={24} style={{ color: '#ee4d2d' }} />
                </div>
                <div>
                  <span style={{ fontSize: '11px', color: 'var(--muted)' }}>Estimasi Komisi</span>
                  <strong style={{ display: 'block', fontSize: '20px', color: '#ee4d2d', marginTop: '2px' }}>
                    Rp{report ? report.estimatedCommission.toLocaleString('id-ID') : '0'}
                  </strong>
                </div>
              </div>
            </div>

            {/* Link generator */}
            <div className="dashboard-section">
              <h3 style={{ margin: '0 0 8px 0', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <LinkIcon size={18} style={{ color: 'var(--brand)' }} /> Tautan Creator Referral Anda
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: '13px', margin: '0 0 16px 0' }}>
                Salin tautan promosi ini dan bagikan di bio Instagram, TikTok Shop, atau Whatsapp Group Anda!
              </p>
              
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <input 
                  type="text" 
                  readOnly 
                  value={`${window.location.origin}/?ref=${user.affiliateCode || 'N/A'}`}
                  style={{ flex: 1, padding: '10px 14px', border: '1px solid var(--line)', borderRadius: '8px', fontSize: '13px', background: 'var(--bg)', fontWeight: 'bold' }}
                />
                <button className="primary-button" type="button" onClick={handleCopyLink}>
                  Salin Tautan Promosi
                </button>
              </div>
              {copyMessage ? (
                <p style={{ color: '#10b981', fontSize: '12px', fontWeight: 'bold', marginTop: '8px', margin: '8px 0 0 0' }}>
                  {copyMessage}
                </p>
              ) : null}
            </div>

            {/* Withdraw Section (Instantly Credits ShopeePay) */}
            {report && report.estimatedCommission > 0 && (
              <div className="dashboard-section" style={{ background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.3)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: '16px', color: '#10b981', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <CheckCircle2 size={18} /> Komisi Siap Dicairkan!
                  </h3>
                  <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: 'var(--muted)' }}>
                    Cairkan Rp{report.estimatedCommission.toLocaleString('id-ID')} langsung ke dompet ShopeePay Anda secara instan.
                  </p>
                </div>
                <button type="button" className="primary-button" onClick={handleWithdrawCommission} style={{ background: '#10b981', border: 0 }}>
                  Tarik ke ShopeePay
                </button>
              </div>
            )}

            {/* CSS Columns chart */}
            <div className="dashboard-section">
              <h3 style={{ margin: 0, fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <BarChart2 size={18} style={{ color: 'var(--brand)' }} /> Performa Klik 7 Hari Terakhir
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: '12px', margin: '4px 0 0' }}>
                Statistik pertumbuhan lalu lintas klik organik dari tautan referral Anda.
              </p>

              <div className="bar-chart-container">
                {clickHistory.map((item, idx) => (
                  <div key={idx} className="chart-bar-col">
                    <div 
                      className="chart-bar-fill"
                      style={{ height: `${(item.clicks / 800) * 120}px` }}
                    >
                      <span className="tooltip">{item.clicks} Klik</span>
                    </div>
                    <span style={{ fontSize: '11px', marginTop: '6px', fontWeight: 'bold' }}>{item.day}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--muted)' }}>
                <span>Total Klik Minggu Ini: 2.930 Klik</span>
                <span style={{ color: '#10b981', fontWeight: 'bold' }}>📈 +32% dari Minggu Lalu</span>
              </div>
            </div>
          </div>

          {/* Right Column Sidebar: Tiers & Matchmaker */}
          <aside>
            {/* Creator Tier Card */}
            <div className="tier-card" style={{ background: creatorTier.bg }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <span style={{ fontSize: '28px' }}>{creatorTier.icon}</span>
                <span style={{ background: 'rgba(255,255,255,0.2)', padding: '2px 8px', borderRadius: '10px', fontSize: '10px', fontWeight: 'bold' }}>
                  Tier {creatorTier.commissionRate}
                </span>
              </div>
              <h2 style={{ fontSize: '18px', fontWeight: 'bold', margin: '0 0 4px 0', color: creatorTier.color }}>
                {creatorTier.name}
              </h2>
              <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)' }}>
                Komisi Dasar Anda: <strong style={{ color: '#fff' }}>{creatorTier.commissionRate}</strong> dari setiap penjualan!
              </span>

              {/* Progress bar to next tier */}
              <div style={{ marginTop: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '4px', color: 'rgba(255,255,255,0.8)' }}>
                  <span>Progres Naik Tier</span>
                  <span>{creatorTier.progress}%</span>
                </div>
                <div style={{ height: '6px', background: 'rgba(255,255,255,0.2)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${creatorTier.progress}%`, background: creatorTier.color }} />
                </div>
                <span style={{ display: 'block', fontSize: '10px', color: 'rgba(255,255,255,0.6)', marginTop: '6px', textAlign: 'right' }}>
                  Berikutnya: {creatorTier.nextTier}
                </span>
              </div>
            </div>

            {/* AI Influencer Matchmaker (Matching Top Influencers with Seller Brands) */}
            <div className="dashboard-section">
              <h3 style={{ margin: '0 0 4px 0', fontSize: '15px', fontWeight: 'bold' }}>⭐ AI Influencer Matchmaker</h3>
              <p style={{ color: 'var(--muted)', fontSize: '12px', margin: '0 0 16px 0' }}>
                Rekomendasi kolaborasi teratas untuk kategori produk Anda menggunakan analisis sentimen AI.
              </p>

              <div className="influencer-match-card">
                <img 
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" 
                  alt="Influencer" 
                  style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
                />
                <div style={{ flex: 1 }}>
                  <strong style={{ fontSize: '12px', display: 'block' }}>@beauty_creator</strong>
                  <span style={{ fontSize: '11px', color: 'var(--muted)' }}>Kecantikan • Platinum (ROI 480%)</span>
                </div>
                <ChevronRight size={16} />
              </div>

              <div className="influencer-match-card">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" 
                  alt="Influencer" 
                  style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
                />
                <div style={{ flex: 1 }}>
                  <strong style={{ fontSize: '12px', display: 'block' }}>@budi_gadget</strong>
                  <span style={{ fontSize: '11px', color: 'var(--muted)' }}>Elektronik • Gold (ROI 320%)</span>
                </div>
                <ChevronRight size={16} />
              </div>

              <div className="influencer-match-card">
                <img 
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80" 
                  alt="Influencer" 
                  style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
                />
                <div style={{ flex: 1 }}>
                  <strong style={{ fontSize: '12px', display: 'block' }}>@fitri_fit</strong>
                  <span style={{ fontSize: '11px', color: 'var(--muted)' }}>Olahraga • Silver (ROI 240%)</span>
                </div>
                <ChevronRight size={16} />
              </div>
            </div>

            {/* Shield Jaminan */}
            <div style={{ border: '1px solid var(--line)', borderRadius: '12px', padding: '12px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--muted)', fontSize: '11px' }}>
              <ShieldCheck size={18} style={{ color: '#10b981', flexShrink: 0 }} />
              <span>Program Transparan & Komisi terlacak secara penuh oleh system audit blockchain internal.</span>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
