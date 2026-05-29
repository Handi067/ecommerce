import { useEffect, useState, useRef } from 'react';
import { 
  BarChart3, Package, ShieldAlert, Users, TrendingUp, Cpu, 
  Layers, MapPin, Printer, AlertTriangle, FileText, CheckCircle2,
  RefreshCw, Sparkles, Image, Settings, HelpCircle, ArrowRight
} from 'lucide-react';
import { apiFetch, formatRupiah } from '../lib/api';

export function DashboardPage({ type }) {
  const [data, setData] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const path = type === 'admin' ? '/admin/dashboard' : '/seller/dashboard';

  // AI Description states
  const [aiKeywords, setAiKeywords] = useState('Sneakers, casual, comfy, breathable');
  const [generatedDesc, setGeneratedDesc] = useState('');
  const [generatingDesc, setGeneratingDesc] = useState(false);

  // AI Background Remover states
  const [bgRemoveActive, setBgRemoveActive] = useState(false);
  const [sliderPos, setSliderPos] = useState(50);
  const [removingBg, setRemovingBg] = useState(false);

  // Dynamic Pricing states
  const [autoPricingEnabled, setAutoPricingEnabled] = useState(false);
  const [optimizedPrices, setOptimizedPrices] = useState({
    sneakers: 129000,
    smartwatch: 219000,
    serum: 76000
  });

  // AGV Sorting Robots coordinates
  const [robots, setRobots] = useState([
    { id: 'AGV-01', x: 1, y: 2, status: 'Sorting', destination: 'Rack A3' },
    { id: 'AGV-02', x: 3, y: 4, status: 'Picking', destination: 'Rack C4' }
  ]);

  // Operational Invoice / Label Printer preview details
  const [printDocType, setPrintDocType] = useState(null); // 'invoice', 'label'

  // Counterfeit auditor dispute audit logs
  const [fraudTickets, setFraudTickets] = useState([
    { id: 'DSP-8821', product: 'Exclusive Action Figure', reason: 'Counterfeit suspicious title duplication', score: 85, status: 'Pending Review' },
    { id: 'DSP-1090', product: 'Skincare Brightening Serum', reason: 'Potential fake review manipulation', score: 42, status: 'Audited & Clear' }
  ]);

  useEffect(() => {
    apiFetch(path)
      .then(setData)
      .catch((error) => setData({ error: error.message }));
  }, [path]);

  // Simulated real-time sorting AGV coordinates movement
  useEffect(() => {
    const robotInterval = setInterval(() => {
      setRobots(curr => curr.map(bot => {
        let newX = bot.x;
        let newY = bot.y;
        const targetX = bot.id === 'AGV-01' ? 3 : 1;
        const targetY = bot.id === 'AGV-01' ? 4 : 2;

        if (newX < targetX) newX++;
        else if (newX > targetX) newX--;

        if (newY < targetY) newY++;
        else if (newY > targetY) newY--;

        if (newX === targetX && newY === targetY) {
          return {
            ...bot,
            x: bot.id === 'AGV-01' ? 1 : 3,
            y: bot.id === 'AGV-01' ? 2 : 4,
            status: bot.status === 'Picking' ? 'Sorting' : 'Picking'
          };
        }
        return { ...bot, x: newX, y: newY };
      }));
    }, 1500);

    return () => clearInterval(robotInterval);
  }, []);

  // AI Description Generator Streamer simulation
  const handleGenerateDesc = () => {
    if (!aiKeywords.trim()) return;
    setGeneratingDesc(true);
    setGeneratedDesc('');
    
    let fullText = `🌟 PRODUK UNGGULAN TERLARIS 🌟\n\nManjakan diri Anda dengan produk premium berkualitas tinggi ini! Didesain khusus menggunakan material modern yang sangat ${aiKeywords.split(',')[1] || 'nyaman'}, produk ini adalah pilihan sempurna untuk menunjang aktivitas Anda sehari-hari.\n\n✨ Mengapa Harus Memilih Produk Ini?\n- Material breathable berkualitas premium untuk kenyamanan maksimal\n- Desain estetis modern terinspirasi gaya kekinian\n- Daya tahan luar biasa cocok untuk jangka panjang\n\n🛒 Stok terbatas! Klik "Beli Sekarang" untuk mendapatkan penawaran diskon Mega Campaign dan gratis ongkir extra dari Shopedia!`;
    
    let curIndex = 0;
    const interval = setInterval(() => {
      if (curIndex >= fullText.length) {
        clearInterval(interval);
        setGeneratingDesc(false);
        return;
      }
      setGeneratedDesc(prev => prev + fullText.charAt(curIndex));
      curIndex += 4; // print fast
    }, 20);
  };

  // AI Background Remover Simulator
  const handleRemoveBg = () => {
    setRemovingBg(true);
    setTimeout(() => {
      setRemovingBg(false);
      setBgRemoveActive(true);
      alert("✨ AI Background Removal Sukses! Warna latar belakang dipotong bersih.");
    }, 1200);
  };

  // Pricing automation calculator
  const triggerAutoPricing = () => {
    const nextVal = !autoPricingEnabled;
    setAutoPricingEnabled(nextVal);
    if (nextVal) {
      setOptimizedPrices({
        sneakers: 119000, // Price dropped by AI to maximize sales velocity!
        smartwatch: 205000,
        serum: 69000
      });
      alert("🤖 Algoritma Dynamic Pricing AI Aktif! Harga dioptimasi otomatis sesuai kompetitor & elastisitas pasar.");
    } else {
      setOptimizedPrices({
        sneakers: 129000,
        smartwatch: 219000,
        serum: 76000
      });
    }
  };

  if (!data) {
    return <main className="panel page-panel">Memuat Kontrol Dashboard Seller...</main>;
  }

  if (data.error) {
    return <main className="panel page-panel">{data.error}</main>;
  }

  const summary = data.summary || {};
  const orders = data.recentOrders || [];
  const customers = data.topCustomers || [];

  return (
    <main className="page-panel dashboard-enterprise-center">
      <style>{`
        .dashboard-enterprise-center {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .metric-enterprise-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }
        @media(max-width: 800px) {
          .metric-enterprise-grid { grid-template-columns: 1fr 1fr; }
        }
        .metric-card-ent {
          background: white;
          border: 1px solid rgba(0,0,0,0.06);
          border-radius: 12px;
          padding: 16px;
          display: flex;
          align-items: center;
          gap: 16px;
          cursor: pointer;
          transition: all 0.3s;
        }
        .metric-card-ent.active {
          border-color: #ee4d2d;
          box-shadow: 0 4px 12px rgba(238, 77, 45, 0.08);
        }
        .dashboard-tabs-list {
          display: flex;
          gap: 8px;
          border-bottom: 2px solid #f3f4f6;
          padding-bottom: 8px;
          overflow-x: auto;
        }
        .dashboard-tabs-list button {
          background: none; border: none;
          padding: 8px 16px; font-size: 0.85rem; font-weight: 600;
          color: #666; cursor: pointer; border-radius: 6px;
          white-space: nowrap;
        }
        .dashboard-tabs-list button.active {
          background: #ffebe9; color: #ee4d2d;
        }
        .speedometer-outer {
          position: relative; width: 140px; height: 70px;
          border-radius: 140px 140px 0 0;
          background: #eee; overflow: hidden;
          margin: 0 auto;
        }
        .speedometer-fill {
          position: absolute; top: 0; left: 0; width: 100%; height: 100%;
          background: linear-gradient(90deg, #10b981, #f59e0b, #ef4444);
          transform-origin: bottom center;
        }
        .speedometer-needle {
          position: absolute; bottom: 0; left: 50%;
          width: 4px; height: 60px; background: #222;
          transform-origin: bottom center;
          transform: rotate(20deg);
        }
        .warehouse-grid-layout {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 8px;
          max-width: 400px;
          margin: 0 auto;
        }
        .wh-cell {
          aspect-ratio: 1; border: 1px solid #ddd; border-radius: 6px;
          display: flex; align-items: center; justify-content: center;
          font-size: 0.75rem; font-weight: bold; background: #fafafa;
        }
        .wh-cell.active-robot {
          background: #ee4d2d; color: white;
          box-shadow: 0 0 10px rgba(238, 77, 45, 0.4);
        }
        .bg-comparison-container {
          position: relative; width: 100%; height: 280px;
          border-radius: 12px; overflow: hidden; border: 1px solid #ddd;
        }
        .bg-overlay-half {
          position: absolute; inset: 0;
          background-size: cover; background-position: center;
        }
        .doc-printable-preview {
          background: white; border: 1px solid #ddd;
          box-shadow: 0 4px 15px rgba(0,0,0,0.08);
          max-width: 500px; margin: 0 auto; padding: 24px;
          font-family: monospace; font-size: 0.75rem; color: #222;
        }
      `}</style>

      {/* HEADER SECTION */}
      <section className="section-head" style={{ borderBottom: '1px solid #eee', paddingBottom: '12px' }}>
        <div>
          <p className="eyebrow">Enterprise Seller Control Center</p>
          <h1 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Cpu color="#ee4d2d" /> {type === 'admin' ? 'Admin Global Console' : 'Seller Growth Engine AI'}
          </h1>
        </div>
      </section>

      {/* KPI METRIC CARDS */}
      <section className="metric-enterprise-grid">
        <div className={`metric-card-ent ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
          <div style={{ background: '#e0f2fe', color: '#0284c7', padding: '10px', borderRadius: '8px' }}><Users size={20} /></div>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#666', display: 'block' }}>Kategori Pembeli</span>
            <strong style={{ fontSize: '1.25rem' }}>{summary.users || 120} Member</strong>
          </div>
        </div>
        <div className={`metric-card-ent ${activeTab === 'analytics' ? 'active' : ''}`} onClick={() => setActiveTab('analytics')}>
          <div style={{ background: '#f3e8ff', color: '#7e22ce', padding: '10px', borderRadius: '8px' }}><Package size={20} /></div>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#666', display: 'block' }}>Total Transaksi</span>
            <strong style={{ fontSize: '1.25rem' }}>{summary.orders || 42} Order</strong>
          </div>
        </div>
        <div className={`metric-card-ent`} onClick={() => setActiveTab('analytics')}>
          <div style={{ background: '#dcfce7', color: '#15803d', padding: '10px', borderRadius: '8px' }}><TrendingUp size={20} /></div>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#666', display: 'block' }}>Omzet GMV Penjualan</span>
            <strong style={{ fontSize: '1.25rem' }}>{formatRupiah(summary.revenue || 5800000)}</strong>
          </div>
        </div>
        <div className={`metric-card-ent ${activeTab === 'disputes' ? 'active' : ''}`} onClick={() => setActiveTab('disputes')}>
          <div style={{ background: '#ffe4e6', color: '#be123c', padding: '10px', borderRadius: '8px' }}><ShieldAlert size={20} /></div>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#666', display: 'block' }}>Fraud Risk & Dispute</span>
            <strong style={{ fontSize: '1.25rem' }}>{summary.fraudRiskOrders || 2} Kasus</strong>
          </div>
        </div>
      </section>

      {/* OPERATIONS NAVIGATION TABS */}
      <section className="dashboard-tabs-list">
        <button className={activeTab === 'overview' ? 'active' : ''} onClick={() => setActiveTab('overview')}>📊 Ringkasan BI</button>
        <button className={activeTab === 'analytics' ? 'active' : ''} onClick={() => setActiveTab('analytics')}>💰 Elastisitas & Dynamic Pricing</button>
        <button className={activeTab === 'ai-studio' ? 'active' : ''} onClick={() => setActiveTab('ai-studio')}>🎨 AI Design Studio</button>
        <button className={activeTab === 'logistics' ? 'active' : ''} onClick={() => setActiveTab('logistics')}>📦 Pergudangan & AGV</button>
        <button className={activeTab === 'disputes' ? 'active' : ''} onClick={() => setActiveTab('disputes')}>⚖️ Dispute & Fraud AI</button>
      </section>

      {/* TAB 1: OVERVIEW BI SUMMARY */}
      {activeTab === 'overview' && (
        <section className="panel" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div>
            <h3>Speedometer Margin Profit Bisnis</h3>
            <p style={{ fontSize: '0.75rem', color: '#666', margin: '4px 0 16px 0' }}>Analisis persentase margin keuntungan bersih setelah pemotongan biaya iklan keyword.</p>
            <div className="speedometer-outer">
              <div className="speedometer-needle" style={{ transform: 'rotate(45deg)' }}></div>
            </div>
            <div style={{ textAlign: 'center', marginTop: '10px' }}>
              <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#f59e0b' }}>78.5% (Sehat)</span>
            </div>
          </div>
          <div>
            <h3>Metrik Kecepatan Penjualan (Sales Velocity)</h3>
            <p style={{ fontSize: '0.75rem', color: '#666', margin: '4px 0 12px 0' }}>Tren kecepatan konversi klik menjadi pembelian dalam 7 hari terakhir.</p>
            <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '8px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justify: 'space-between', fontSize: '0.8rem' }}>
                <span>Klik Harian Rata-rata</span>
                <strong>4,892 Klik</strong>
              </div>
              <div style={{ display: 'flex', justify: 'space-between', fontSize: '0.8rem' }}>
                <span>Konversi Pembelian (CTR)</span>
                <strong style={{ color: '#16a34a' }}>4.82% (Sangat Tinggi)</strong>
              </div>
              <div style={{ display: 'flex', justify: 'space-between', fontSize: '0.8rem' }}>
                <span>Prediksi Waktu Habis Stok</span>
                <span style={{ background: '#fef3c7', color: '#b45309', padding: '1px 6px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold' }}>1.5 Hari (Segera Restock)</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TAB 2: DYNAMIC PRICING ANALYTICS */}
      {activeTab === 'analytics' && (
        <section className="panel">
          <div style={{ display: 'flex', justify: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <div>
              <h3>AI Auto-Optimasi Harga Kompetitor</h3>
              <p style={{ fontSize: '0.75rem', color: '#666' }}>Mengubah harga secara otomatis demi memenangkan buy-box.</p>
            </div>
            <button className={`primary-button small ${autoPricingEnabled ? 'active' : ''}`} onClick={triggerAutoPricing}>
              {autoPricingEnabled ? '🤖 Matikan Dynamic Pricing' : '🚀 Aktifkan Dynamic Pricing AI'}
            </button>
          </div>
          <table style={{ width: '100%', fontSize: '0.85rem', borderCollapse: 'collapse', marginTop: '12px' }}>
            <thead>
              <tr style={{ background: '#f3f4f6', textAlign: 'left' }}>
                <th style={{ padding: '8px' }}>Nama Produk</th>
                <th style={{ padding: '8px' }}>Harga Dasar Toko</th>
                <th style={{ padding: '8px' }}>Harga Kompetitor Rata-rata</th>
                <th style={{ padding: '8px' }}>Harga Optimasi AI</th>
                <th style={{ padding: '8px' }}>Margin Profit</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: '8px' }}>Sneakers Casual Premium</td>
                <td style={{ padding: '8px' }}>Rp129.000</td>
                <td style={{ padding: '8px' }}>Rp122.000</td>
                <td style={{ padding: '8px', color: '#ee4d2d', fontWeight: 'bold' }}>{formatRupiah(optimizedPrices.sneakers)}</td>
                <td style={{ padding: '8px', color: '#16a34a' }}>{autoPricingEnabled ? '18%' : '24%'}</td>
              </tr>
              <tr>
                <td style={{ padding: '8px' }}>Smartwatch AMOLED optimizer</td>
                <td style={{ padding: '8px' }}>Rp219.000</td>
                <td style={{ padding: '8px' }}>Rp209.000</td>
                <td style={{ padding: '8px', color: '#ee4d2d', fontWeight: 'bold' }}>{formatRupiah(optimizedPrices.smartwatch)}</td>
                <td style={{ padding: '8px', color: '#16a34a' }}>{autoPricingEnabled ? '15%' : '20%'}</td>
              </tr>
              <tr>
                <td style={{ padding: '8px' }}>Skincare Serum Brightening</td>
                <td style={{ padding: '8px' }}>Rp76.000</td>
                <td style={{ padding: '8px' }}>Rp70.000</td>
                <td style={{ padding: '8px', color: '#ee4d2d', fontWeight: 'bold' }}>{formatRupiah(optimizedPrices.serum)}</td>
                <td style={{ padding: '8px', color: '#16a34a' }}>{autoPricingEnabled ? '10%' : '18%'}</td>
              </tr>
            </tbody>
          </table>
        </section>
      )}

      {/* TAB 3: AI DESIGN STUDIO */}
      {activeTab === 'ai-studio' && (
        <section className="panel" style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: '24px' }}>
          {/* Column 1: Copywriting */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h3>✍️ AI Copywriter & SEO Generator</h3>
            <p style={{ fontSize: '0.75rem', color: '#666' }}>Masukkan kata kunci produk Anda untuk membuat deskripsi dengan CTR konversi tinggi.</p>
            <input 
              type="text" 
              value={aiKeywords} 
              onChange={(e) => setAiKeywords(e.target.value)} 
              style={{ padding: '8px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '0.85rem' }} 
            />
            <button className="primary-button small" onClick={handleGenerateDesc} disabled={generatingDesc}>
              {generatingDesc ? <RefreshCw className="spin-anim" size={14} /> : 'Generate Deskripsi AI'}
            </button>
            {generatedDesc && (
              <div style={{ background: '#f8fafc', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '0.78rem', whiteSpace: 'pre-wrap', maxHeight: '180px', overflowY: 'auto' }}>
                {generatedDesc}
              </div>
            )}
          </div>
          {/* Column 2: BG Remover */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h3>🖼️ AI Background Transparent Cutter</h3>
            <p style={{ fontSize: '0.75rem', color: '#666' }}>Memotong warna latar belakang foto produk secara instan menjadi PNG transparan.</p>
            <div className="bg-comparison-container">
              {/* Background checkered grid (simulating transparency) */}
              <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(#ccc 1px, transparent 1px)', backgroundSize: '10px 10px' }} />
              
              {/* Image with removed background */}
              {bgRemoveActive ? (
                <div className="bg-overlay-half" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80')` }} />
              ) : (
                <div style={{ position: 'absolute', inset: 0, background: '#eee', display: 'flex', alignItems: 'center', justify: 'center' }}>
                  <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80" alt="raw" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  {/* Mock colored background covering */}
                  <div style={{ position: 'absolute', inset: 0, background: 'rgba(238, 77, 45, 0.15)', mixBlendMode: 'color' }} />
                </div>
              )}

              {removingBg && (
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', flexDirection: 'column', alignItems: 'center', justify: 'center', color: 'white', gap: '8px' }}>
                  <RefreshCw className="spin-anim" /> Processing BG Cutout...
                </div>
              )}
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="primary-button small" onClick={handleRemoveBg} disabled={removingBg}>Memotong Latar Foto</button>
              <button className="secondary-button small" onClick={() => setBgRemoveActive(false)}>Reset Latar Belakang</button>
            </div>
          </div>
        </section>
      )}

      {/* TAB 4: SMART WAREHOUSING & PRINT LABELS */}
      {activeTab === 'logistics' && (
        <section className="panel" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div>
            <h3>🤖 Lokasi Rantai Robot Gudang AGV</h3>
            <p style={{ fontSize: '0.75rem', color: '#666', marginBottom: '14px' }}>Koordinat picking real-time robot pengangkut barang otomatis di grid gudang Jakarta.</p>
            <div className="warehouse-grid-layout">
              {Array.from({ length: 25 }).map((_, idx) => {
                const x = idx % 5;
                const y = Math.floor(idx / 5);
                const matchedRobot = robots.find(r => r.x === x && r.y === y);
                return (
                  <div key={idx} className={`wh-cell ${matchedRobot ? 'active-robot' : ''}`}>
                    {matchedRobot ? matchedRobot.id : `${x},${y}`}
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop: '12px', fontSize: '0.75rem' }}>
              {robots.map(r => (
                <p key={r.id}>⚙️ Robot <strong>{r.id}</strong> di koordinat <strong>{r.x}, {r.y}</strong> ({r.status} menuju {r.destination})</p>
              ))}
            </div>
          </div>
          <div>
            <h3>🖨️ Printer Dokumen Operasional</h3>
            <p style={{ fontSize: '0.75rem', color: '#666', marginBottom: '12px' }}>Cetak faktur invoice pembayaran atau label pengiriman kurir pengangkut barang instan.</p>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
              <button className="secondary-button small" onClick={() => setPrintDocType('invoice')}>Cetak Faktur Invoice</button>
              <button className="secondary-button small" onClick={() => setPrintDocType('label')}>Cetak Label Pengiriman Barcode</button>
            </div>

            {printDocType === 'invoice' && (
              <div className="doc-printable-preview">
                <p>=== FAKTUR RESMI INVOICE SHOPEDIA ===</p>
                <p>No: INV/20260520/SP/981</p>
                <p>Tanggal: 2026-05-20</p>
                <p>---------------------------------</p>
                <p>Item: Sneakers Casual Premium x1</p>
                <p>Harga: Rp129.000</p>
                <p>Ongkir: Rp15.000</p>
                <p>Koin Potongan: -Rp10.000</p>
                <p>---------------------------------</p>
                <strong style={{ fontSize: '0.85rem' }}>Total Bayar: Rp134.000</strong>
                <p style={{ marginTop: '10px' }}>[Lunas Via ShopeePay]</p>
                <button className="primary-button small" style={{ width: '100%', marginTop: '10px' }} onClick={() => window.print()}>Print Dokumen</button>
              </div>
            )}

            {printDocType === 'label' && (
              <div className="doc-printable-preview" style={{ border: '2px solid #222', borderRadius: '8px' }}>
                <div style={{ display: 'flex', justify: 'space-between', borderBottom: '1px solid #222', paddingBottom: '6px' }}>
                  <strong>KURIR: SHOPEDIA EXPRESS</strong>
                  <strong>REGULER</strong>
                </div>
                <p style={{ marginTop: '6px' }}>Penerima: Najib E-Commerce (089223847291)</p>
                <p>Alamat: Jl Nusantara Raya No 10, Jakarta Barat</p>
                <p>---------------------------------</p>
                <p>Pengirim: Seller Nusantara Shopedia (Yogyakarta)</p>
                
                {/* Visual Barcode */}
                <div style={{ display: 'flex', justifyContent: 'center', margin: '8px 0' }}>
                  <svg width="180" height="40">
                    <rect width="2" height="30" x="10" fill="#222" />
                    <rect width="4" height="30" x="15" fill="#222" />
                    <rect width="1" height="30" x="22" fill="#222" />
                    <rect width="6" height="30" x="25" fill="#222" />
                    <rect width="2" height="30" x="35" fill="#222" />
                    <rect width="4" height="30" x="40" fill="#222" />
                    <rect width="1" height="30" x="48" fill="#222" />
                    <rect width="6" height="30" x="52" fill="#222" />
                    <rect width="2" height="30" x="62" fill="#222" />
                    <rect width="4" height="30" x="68" fill="#222" />
                    <rect width="2" height="30" x="75" fill="#222" />
                    <rect width="6" height="30" x="80" fill="#222" />
                    <rect width="2" height="30" x="90" fill="#222" />
                    <rect width="4" height="30" x="95" fill="#222" />
                    <rect width="1" height="30" x="102" fill="#222" />
                    <rect width="6" height="30" x="105" fill="#222" />
                    <rect width="2" height="30" x="115" fill="#222" />
                    <rect width="4" height="30" x="120" fill="#222" />
                    <rect width="2" height="30" x="128" fill="#222" />
                    <rect width="6" height="30" x="132" fill="#222" />
                    <rect width="2" height="30" x="142" fill="#222" />
                    <rect width="4" height="30" x="148" fill="#222" />
                    <rect width="1" height="30" x="155" fill="#222" />
                    <rect width="6" height="30" x="158" fill="#222" />
                  </svg>
                </div>
                <p style={{ textAlign: 'center', fontSize: '0.65rem' }}>*SPX-ID-982184719-JAK*</p>
                <button className="primary-button small" style={{ width: '100%', marginTop: '10px' }} onClick={() => window.print()}>Print Label</button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* TAB 5: DISPUTES & FRAUD CONTROL */}
      {activeTab === 'disputes' && (
        <section className="panel">
          <h3>⚖️ Audit Counterfeit AI & Disputes</h3>
          <p style={{ fontSize: '0.75rem', color: '#666', marginBottom: '14px' }}>
            Kecerdasan buatan menyaring secara otomatis judul duplikat, barang tiruan ilegal, serta memoderasi keaslian ulasan bintang 5.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {fraudTickets.map(ticket => (
              <div key={ticket.id} style={{ border: '1px solid #ffe4e6', background: '#fff8f8', padding: '14px', borderRadius: '8px', display: 'flex', justify: 'space-between', alignItems: 'center' }}>
                <div>
                  <strong style={{ fontSize: '0.85rem', color: '#be123c' }}>Tiket Kasus: {ticket.id}</strong>
                  <span style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold' }}>Produk: {ticket.product}</span>
                  <p style={{ fontSize: '0.75rem', color: '#555' }}>Indikasi AI: {ticket.reason}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ 
                    background: ticket.score >= 80 ? '#ef4444' : '#10b981', 
                    color: 'white', padding: '2px 8px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold' 
                  }}>
                    Skor Duplikat AI: {ticket.score}%
                  </span>
                  <span style={{ display: 'block', fontSize: '0.72rem', color: '#777', marginTop: '6px' }}>Status: {ticket.status}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
