import { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  Sparkles, Gift, Video, WalletCards, ShieldCheck, 
  MapPin, HelpCircle, Bot, Scan, Search, Camera, Mic, 
  Truck, Cpu, BarChart3, Heart, ShoppingCart, MessageSquare, 
  Share2, Play, Pause, ChevronUp, ChevronDown, CheckCircle, 
  UserCheck, AlertTriangle, FileText, Database, Layers, Eye,
  Lock, Settings, RefreshCw, Plus, Trash2, Edit3
} from 'lucide-react';
import { fetchEnterpriseSummary } from '../features/enterprise/enterpriseSlice';
import { formatRupiah } from '../lib/api';

export function EnterprisePage() {
  const dispatch = useDispatch();
  const { summary, status, error } = useSelector((state) => state.enterprise);

  // Global Sync States
  const [coins, setCoins] = useState(() => Number(localStorage.getItem('shopedia_coins') || '1000'));
  const [shopeePay, setShopeePay] = useState(() => Number(localStorage.getItem('shopedia_shopeepay') || '500000'));
  const [loyaltyPoints, setLoyaltyPoints] = useState(() => Number(localStorage.getItem('shopedia_points') || '450'));

  // Active Tab
  const [activeTab, setActiveTab] = useState('gamification');

  // Sync state helper
  const updateGlobalBalances = (newCoins, newShopeePay, newPoints) => {
    if (newCoins !== undefined) {
      localStorage.setItem('shopedia_coins', newCoins.toString());
      setCoins(newCoins);
    }
    if (newShopeePay !== undefined) {
      localStorage.setItem('shopedia_shopeepay', newShopeePay.toString());
      setShopeePay(newShopeePay);
    }
    if (newPoints !== undefined) {
      localStorage.setItem('shopedia_points', newPoints.toString());
      setLoyaltyPoints(newPoints);
    }
    window.dispatchEvent(new Event('shopedia_balance_change'));
  };

  useEffect(() => {
    dispatch(fetchEnterpriseSummary());
  }, [dispatch]);

  // Tab 1: Gamification & Rewards states
  const [dailyCheckInStatus, setDailyCheckInStatus] = useState(() => {
    const lastCheck = localStorage.getItem('shopedia_last_checkin');
    const today = new Date().toDateString();
    return lastCheck === today;
  });
  const [checkInRewardMsg, setCheckInRewardMsg] = useState('');
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinAngle, setSpinAngle] = useState(0);
  const [spinPrizeMsg, setSpinPrizeMsg] = useState('');
  const [cards, setCards] = useState([
    { id: 1, title: 'Kotak Harta 1', open: false, prize: '🪙 200 Koin' },
    { id: 2, title: 'Kotak Harta 2', open: false, prize: '🎁 Gratis Ongkir Extra' },
    { id: 3, title: 'Kotak Harta 3', open: false, prize: '💳 Rp50.000 ShopeePay' },
  ]);

  // Tab 2: Video & Social states
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [videoLikes, setVideoLikes] = useState([820, 1420, 930]);
  const [videoLiked, setVideoLiked] = useState([false, false, false]);
  const [showCommentInput, setShowCommentInput] = useState(false);
  const [videoComments, setVideoComments] = useState([
    ['Bagus banget bajunya!', 'Pengiriman cepet banget', 'Seller ramah poll'],
    ['Wajib dibeli nih kawan', 'Ada diskon coins gak?', 'Keren fiturnya'],
    ['Serat kainnya tebal', 'Sesuai ekspektasi', 'Gokil try-on nya real']
  ]);
  const [newComment, setNewComment] = useState('');

  // Tab 3: Fintech & Payment states
  const [topUpAmount, setTopUpAmount] = useState('100000');
  const [paylaterActive, setPaylaterActive] = useState(() => localStorage.getItem('shopedia_paylater_active') === 'true');
  const [paylaterLimit, setPaylaterLimit] = useState(15000000);
  const [paylaterUsed, setPaylaterUsed] = useState(0);
  const [installmentDuration, setInstallmentDuration] = useState('3');
  const [voucherStack, setVoucherStack] = useState({
    freeOngkir: true,
    cashback: true,
    sellerDiscount: true
  });

  // Tab 4: AI & AR Smart Tools states
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { id: 1, sender: 'bot', text: 'Halo! Saya Shopee AI Shopping Assistant. Ada yang bisa saya bantu hari ini? Tulis pencarian seperti "snekers" atau "serum glowing"!' }
  ]);
  const [scannerType, setScannerType] = useState(null); // 'voice', 'ocr', 'barcode'
  const [scanResult, setScanResult] = useState('');
  const [arSelectedGlasses, setArSelectedGlasses] = useState(null);
  const [arSelectedHat, setArSelectedHat] = useState(null);
  const [arAvatarColor, setArAvatarColor] = useState('#ffcca3');

  // Tab 5: Logistics & Warehouse states
  const [deliveryProgress, setDeliveryProgress] = useState(0);
  const [isDelivering, setIsDelivering] = useState(false);
  const [robots, setRobots] = useState([
    { id: 1, x: 0, y: 0, targetX: 2, targetY: 3, status: 'Picking' },
    { id: 2, x: 4, y: 4, targetX: 1, targetY: 2, status: 'Sorting' }
  ]);
  const [whInventoryState, setWhInventoryState] = useState([
    { id: 1, name: 'Sneakers Casual', stock: 120, location: 'Shelf A3' },
    { id: 2, name: 'Smartwatch AMOLED', stock: 88, location: 'Shelf B1' },
    { id: 3, name: 'Skincare Serum', stock: 310, location: 'Shelf C4' }
  ]);

  // Tab 6: Security & Escrow states
  const [faceScanActive, setFaceScanActive] = useState(false);
  const [faceScanSuccess, setFaceScanSuccess] = useState(false);
  const [npwpNumber, setNpwpNumber] = useState('');
  const [npwpVerified, setNpwpVerified] = useState(false);

  // Tab 7: SaaS BI & Page Builder states
  const [adKeyword, setAdKeyword] = useState('');
  const [adBid, setAdBid] = useState(250);
  const [activeAds, setActiveAds] = useState([
    { keyword: 'sepatu pria', bid: 300, impressions: 12400, clicks: 580 },
    { keyword: 'skincare serum', bid: 200, impressions: 8400, clicks: 310 }
  ]);
  // CMS Drag & Drop Builder
  const [cmsLayout, setCmsLayout] = useState([
    { id: 'banner', type: 'Mega Campaign Banner', title: 'Ramadhan Sale 85% OFF', color: '#ee4d2d' },
    { id: 'flash', type: 'Flash Sale Countdown', title: 'Diskon Kilat Terbatas', color: '#ff7a45' },
    { id: 'products', type: 'Personalized Recommendation', title: 'Rekomendasi Pintar AI', color: '#3b82f6' }
  ]);

  // Gamification Functions
  const handleDailyCheckIn = () => {
    if (dailyCheckInStatus) return;
    const newCoins = coins + 100;
    const newPoints = loyaltyPoints + 20;
    localStorage.setItem('shopedia_last_checkin', new Date().toDateString());
    setDailyCheckInStatus(true);
    setCheckInRewardMsg('🎉 Selamat! Anda mendapatkan +100 Koin & +20 EXP Loyalty Points!');
    updateGlobalBalances(newCoins, undefined, newPoints);
  };

  const handleSpinWheel = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setSpinPrizeMsg('');
    const randomSpin = 1800 + Math.floor(Math.random() * 360);
    setSpinAngle(randomSpin);

    setTimeout(() => {
      setIsSpinning(false);
      const normalizedAngle = (randomSpin % 360);
      let prize = '';
      let coinWin = 0;
      let payWin = 0;
      
      if (normalizedAngle < 60) {
        prize = 'Gratis Ongkir Extra Vcr';
      } else if (normalizedAngle < 120) {
        prize = '500 Koin Shopee';
        coinWin = 500;
      } else if (normalizedAngle < 180) {
        prize = 'Rp10.000 ShopeePay';
        payWin = 10000;
      } else if (normalizedAngle < 240) {
        prize = '1000 Koin Shopee';
        coinWin = 1000;
      } else if (normalizedAngle < 300) {
        prize = 'Voucher Cashback 10%';
      } else {
        prize = 'Coba Lagi Besok';
      }

      setSpinPrizeMsg(`🎁 Selamat! Anda memenangkan: ${prize}`);
      if (coinWin > 0 || payWin > 0) {
        updateGlobalBalances(coins + coinWin, shopeePay + payWin, loyaltyPoints + 10);
      }
    }, 4000);
  };

  const handleCardClick = (id) => {
    setCards(current => current.map(card => {
      if (card.id === id && !card.open) {
        // Apply reward based on box
        if (id === 1) updateGlobalBalances(coins + 200);
        if (id === 3) updateGlobalBalances(undefined, shopeePay + 50000);
        return { ...card, open: true };
      }
      return card;
    }));
  };

  // Video functions
  const handleLikeVideo = (idx) => {
    setVideoLiked(current => {
      const newL = [...current];
      newL[idx] = !newL[idx];
      setVideoLikes(likes => {
        const newLikes = [...likes];
        newLikes[idx] = newL[idx] ? newLikes[idx] + 1 : newLikes[idx] - 1;
        return newLikes;
      });
      return newL;
    });
  };

  const handleAddComment = (idx) => {
    if (!newComment.trim()) return;
    setVideoComments(current => {
      const newC = [...current];
      newC[idx] = [...newC[idx], newComment];
      return newC;
    });
    setNewComment('');
  };

  // Fintech functions
  const handleTopUp = () => {
    const amt = Number(topUpAmount);
    if (isNaN(amt) || amt <= 0) return;
    updateGlobalBalances(undefined, shopeePay + amt);
    alert(`Top-up sebesar Rp${amt.toLocaleString('id-ID')} berhasil menggunakan Bank Virtual Account!`);
  };

  const activatePaylater = () => {
    setPaylaterActive(true);
    localStorage.setItem('shopedia_paylater_active', 'true');
  };

  // AI & Smart Tools functions
  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput.trim();
    setChatMessages(curr => [...curr, { id: curr.length + 1, sender: 'user', text: userMsg }]);
    setChatInput('');

    setTimeout(() => {
      let reply = '';
      const queryLower = userMsg.toLowerCase();
      
      if (queryLower.includes('sneker') || queryLower.includes('sepatu') || queryLower.includes('sneakers')) {
        reply = '🔍 Koreksi Typo Terdeteksi: Menemukan kecocokan untuk "Sneakers Casual Pria Wanita". Produk ini sedang diskon 48% dan berlokasi di Jakarta Barat. Mau ditambahkan ke keranjang belanja Anda?';
      } else if (queryLower.includes('serum') || queryLower.includes('skincare')) {
        reply = '🔍 Menemukan "Skincare Serum Brightening 30ml" dari Seller Nusantara. Produk ini memiliki rating ⭐4.9 dan gratis ongkir! Cukup bayar dengan ShopeePay atau tukarkan Koin Shopee untuk hemat ekstra.';
      } else if (queryLower.includes('ongkir') || queryLower.includes('gratis')) {
        reply = '🚚 Promo Free Ongkir Extra Aktif! Anda bisa memakai voucher GRATISONGKIR pada saat checkout dengan minimal pembelanjaan Rp30.000.';
      } else {
        reply = `AI Assistant: Saya telah menganalisis pertanyaan Anda mengenai "${userMsg}". Berdasarkan Collaborative Filtering AI, kami menyarankan kategori Fashion Pria dan Elektronik yang sedang flash sale. Hubungi kami lagi untuk promo khusus!`;
      }
      setChatMessages(curr => [...curr, { id: curr.length + 1, sender: 'bot', text: reply }]);
    }, 800);
  };

  // Simulated Scanning
  const triggerScan = (type) => {
    setScannerType(type);
    setScanResult('');
    
    setTimeout(() => {
      if (type === 'voice') {
        setScanResult('🎤 "Beli serum glowing harga termurah"');
        setChatMessages(curr => [...curr, 
          { id: curr.length + 1, sender: 'user', text: 'Beli serum glowing harga termurah (Voice Input)' },
          { id: curr.length + 2, sender: 'bot', text: '🎙️ Voice Search Berhasil! Mengalihkan ke hasil pencarian: Skincare Serum Brightening Rp76.000.' }
        ]);
      } else if (type === 'ocr') {
        setScanResult('📸 Teks Terdeteksi: "HEADSET BLUETOOTH GAMING LOW LATENCY"');
        setChatMessages(curr => [...curr, 
          { id: curr.length + 1, sender: 'user', text: 'HEADSET BLUETOOTH (OCR Scan)' },
          { id: curr.length + 2, sender: 'bot', text: '📸 OCR Scan Sukses! Menampilkan Headset Bluetooth Gaming Rp154.000 dengan stok sisa 180 unit.' }
        ]);
      } else if (type === 'barcode') {
        setScanResult('🏷️ Barcode: 8992345671128 -> Teridentifikasi Kopi Gula Aren');
        setChatMessages(curr => [...curr, 
          { id: curr.length + 1, sender: 'user', text: 'Barcode 8992345671128' },
          { id: curr.length + 2, sender: 'bot', text: '🏷️ Barcode Terbaca! Ditemukan Kopi Susu Gula Aren Premium 10 Sachet seharga Rp42.000.' }
        ]);
      }
      setTimeout(() => setScannerType(null), 2000);
    }, 2500);
  };

  // Logistics: Truck move simulator
  const startDeliverySim = () => {
    if (isDelivering) return;
    setIsDelivering(true);
    setDeliveryProgress(0);
    const interval = setInterval(() => {
      setDeliveryProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsDelivering(false);
          updateGlobalBalances(undefined, undefined, loyaltyPoints + 50);
          return 100;
        }
        return prev + 5;
      });
    }, 200);
  };

  // Warehouse Robot movements simulation
  useEffect(() => {
    const robotTimer = setInterval(() => {
      setRobots(curr => curr.map(bot => {
        let nextX = bot.x;
        let nextY = bot.y;
        
        if (bot.x < bot.targetX) nextX++;
        else if (bot.x > bot.targetX) nextX--;
        
        if (bot.y < bot.targetY) nextY++;
        else if (bot.y > bot.targetY) nextY--;

        // If arrived at target, set a new random target coordinate
        if (nextX === bot.targetX && nextY === bot.targetY) {
          const tX = Math.floor(Math.random() * 5);
          const tY = Math.floor(Math.random() * 5);
          const nextStatus = bot.status === 'Picking' ? 'Sorting' : bot.status === 'Sorting' ? 'Packing' : 'Picking';
          return { ...bot, x: nextX, y: nextY, targetX: tX, targetY: tY, status: nextStatus };
        }
        return { ...bot, x: nextX, y: nextY };
      }));
    }, 1500);

    return () => clearInterval(robotTimer);
  }, []);

  // Security KYC Simulation
  const runFaceScan = () => {
    setFaceScanActive(true);
    setFaceScanSuccess(false);
    setTimeout(() => {
      setFaceScanActive(false);
      setFaceScanSuccess(true);
      updateGlobalBalances(undefined, undefined, loyaltyPoints + 150);
    }, 3000);
  };

  const verifyNpwp = () => {
    if (!npwpNumber.trim()) return;
    setNpwpVerified(true);
  };

  // Bidding ads controller
  const addBidKeyword = () => {
    if (!adKeyword.trim()) return;
    setActiveAds(curr => [...curr, { keyword: adKeyword, bid: Number(adBid), impressions: 0, clicks: 0 }]);
    setAdKeyword('');
  };

  const removeBidKeyword = (kw) => {
    setActiveAds(curr => curr.filter(x => x.keyword !== kw));
  };

  // CMS builder functions
  const moveCmsWidget = (index, dir) => {
    const newL = [...cmsLayout];
    const target = index + dir;
    if (target < 0 || target >= newL.length) return;
    const temp = newL[index];
    newL[index] = newL[target];
    newL[target] = temp;
    setCmsLayout(newL);
  };

  return (
    <main className="enterprise-growth-suite page-panel" style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 0' }}>
      
      {/* Dynamic CSS Styling Injector */}
      <style>{`
        .enterprise-growth-suite {
          font-family: 'Outfit', 'Inter', sans-serif;
        }
        .main-grid {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 24px;
          margin-top: 16px;
        }
        @media (max-width: 980px) {
          .main-grid {
            grid-template-columns: 1fr;
          }
        }
        .sidebar-menu {
          background: var(--panel);
          border: 1px solid var(--line);
          border-radius: 16px;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.04);
        }
        .menu-item-btn {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          padding: 12px 16px;
          border: 0;
          border-radius: 12px;
          background: transparent;
          color: var(--text);
          font-weight: 700;
          text-align: left;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .menu-item-btn.active, .menu-item-btn:hover {
          background: rgba(238, 77, 45, 0.08);
          color: var(--brand);
        }
        .enterprise-card {
          background: var(--panel);
          border: 1px solid var(--line);
          border-radius: 16px;
          padding: 24px;
          box-shadow: 0 8px 30px rgba(0,0,0,0.05);
          display: flex;
          flex-direction: column;
          gap: 20px;
          animation: fadeIn 0.3s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .card-header-flex {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid var(--line);
          padding-bottom: 14px;
        }
        .card-header-flex h2 {
          margin: 0;
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 20px;
          color: var(--text);
        }
        /* Spin Wheel Style */
        .wheel-container {
          position: relative;
          width: 300px;
          height: 300px;
          margin: 0 auto;
        }
        .spin-wheel-canvas-mockup {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          border: 8px solid #ee4d2d;
          box-shadow: 0 8px 24px rgba(238, 77, 45, 0.2);
          background: conic-gradient(
            #ee4d2d 0deg 60deg,
            #ff7a45 60deg 120deg,
            #3b82f6 120deg 180deg,
            #10b981 180deg 240deg,
            #8b5cf6 240deg 300deg,
            #facc15 300deg 360deg
          );
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-weight: bold;
        }
        .spin-wheel-pointer {
          position: absolute;
          top: -12px;
          left: calc(50% - 15px);
          width: 30px;
          height: 30px;
          background: #facc15;
          clip-path: polygon(50% 100%, 0 0, 100% 0);
          z-index: 10;
        }
        /* TikTok Feed Simulator */
        .tiktok-phone {
          width: 340px;
          height: 580px;
          border: 12px solid #222;
          border-radius: 36px;
          background: #000;
          overflow: hidden;
          position: relative;
          box-shadow: 0 16px 40px rgba(0,0,0,0.3);
          margin: 0 auto;
        }
        .tiktok-content {
          height: 100%;
          width: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 20px;
          color: #fff;
          position: relative;
          z-index: 2;
        }
        .tiktok-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          z-index: 1;
          filter: brightness(0.6);
          transition: background-image 0.5s ease;
        }
        /* Smart scanning */
        .scan-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.85);
          z-index: 100;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: #fff;
        }
        .scan-box {
          width: 280px;
          height: 280px;
          border: 4px dashed var(--brand);
          border-radius: 16px;
          position: relative;
          overflow: hidden;
          margin-bottom: 24px;
        }
        .scan-laser {
          position: absolute;
          width: 100%;
          height: 4px;
          background: var(--brand);
          box-shadow: 0 0 12px var(--brand);
          animation: scanMove 2s infinite linear;
        }
        @keyframes scanMove {
          0% { top: 0px; }
          50% { top: 276px; }
          100% { top: 0px; }
        }
        /* Delivery SVG map truck */
        .express-map-container {
          width: 100%;
          height: 200px;
          background: var(--bg);
          border-radius: 12px;
          position: relative;
          overflow: hidden;
          border: 1px solid var(--line);
        }
        /* Warehouse Grid */
        .warehouse-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 8px;
          background: var(--bg);
          padding: 12px;
          border-radius: 12px;
          border: 1px solid var(--line);
        }
        .warehouse-cell {
          aspect-ratio: 1;
          background: var(--panel);
          border: 1px dashed var(--line);
          border-radius: 8px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          font-weight: bold;
        }
        .warehouse-robot {
          position: absolute;
          width: 32px;
          height: 32px;
          background: #ee4d2d;
          border-radius: 50%;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(238, 77, 45, 0.4);
          transition: all 1.2s ease-in-out;
          font-size: 10px;
          font-weight: bold;
        }
      `}</style>

      {/* Header Profile Summary */}
      <section className="panel" style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', borderRadius: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ position: 'relative' }}>
            <img 
              src="https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=150&q=80" 
              alt="Avatar" 
              style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--brand)' }}
            />
            <span style={{ position: 'absolute', bottom: 0, right: 0, background: '#ee4d2d', color: '#fff', fontSize: '10px', fontWeight: 'bold', padding: '2px 6px', borderRadius: '10px' }}>
              LV {Math.floor(loyaltyPoints / 500) + 1}
            </span>
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: '22px' }}>Demo Buyer Enterprise Hub</h1>
            <p style={{ margin: '4px 0 0', color: 'var(--muted)', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>⭐ Preferred Member</span> • <span>EXP: {loyaltyPoints % 500}/500</span>
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <div className="metric-card" style={{ padding: '12px 18px', textAlign: 'center', borderRadius: '12px', minWidth: '120px' }}>
            <span style={{ fontSize: '12px', color: 'var(--muted)' }}>🪙 Coins</span>
            <strong style={{ display: 'block', fontSize: '18px', color: '#ffb300', marginTop: '4px' }}>{coins.toLocaleString('id-ID')}</strong>
          </div>
          <div className="metric-card" style={{ padding: '12px 18px', textAlign: 'center', borderRadius: '12px', minWidth: '150px' }}>
            <span style={{ fontSize: '12px', color: 'var(--muted)' }}>💳 ShopeePay</span>
            <strong style={{ display: 'block', fontSize: '18px', color: '#10b981', marginTop: '4px' }}>Rp{shopeePay.toLocaleString('id-ID')}</strong>
          </div>
          <div className="metric-card" style={{ padding: '12px 18px', textAlign: 'center', borderRadius: '12px', minWidth: '120px' }}>
            <span style={{ fontSize: '12px', color: 'var(--muted)' }}>🎖️ Loyalty Rank</span>
            <strong style={{ display: 'block', fontSize: '18px', color: '#8b5cf6', marginTop: '4px' }}>Gold Creator</strong>
          </div>
        </div>
      </section>

      {/* Main Grid View */}
      <div className="main-grid">
        
        {/* Sidebar menu */}
        <aside className="sidebar-menu">
          <button 
            type="button" 
            className={`menu-item-btn ${activeTab === 'gamification' ? 'active' : ''}`}
            onClick={() => setActiveTab('gamification')}
          >
            <Gift size={18} /> Gamifikasi & Coins
          </button>
          <button 
            type="button" 
            className={`menu-item-btn ${activeTab === 'social' ? 'active' : ''}`}
            onClick={() => setActiveTab('social')}
          >
            <Video size={18} /> Video & Livestream
          </button>
          <button 
            type="button" 
            className={`menu-item-btn ${activeTab === 'fintech' ? 'active' : ''}`}
            onClick={() => setActiveTab('fintech')}
          >
            <WalletCards size={18} /> Dompet & Voucher
          </button>
          <button 
            type="button" 
            className={`menu-item-btn ${activeTab === 'ai' ? 'active' : ''}`}
            onClick={() => setActiveTab('ai')}
          >
            <Bot size={18} /> AI & Fitting Room
          </button>
          <button 
            type="button" 
            className={`menu-item-btn ${activeTab === 'logistics' ? 'active' : ''}`}
            onClick={() => setActiveTab('logistics')}
          >
            <Truck size={18} /> Smart Warehouse
          </button>
          <button 
            type="button" 
            className={`menu-item-btn ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            <ShieldCheck size={18} /> Keamanan & Escrow
          </button>
          <button 
            type="button" 
            className={`menu-item-btn ${activeTab === 'saas' ? 'active' : ''}`}
            onClick={() => setActiveTab('saas')}
          >
            <BarChart3 size={18} /> SaaS & Page Builder
          </button>
        </aside>

        {/* Tab Contents */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* TAB 1: GAMIFICATION & COINS */}
          {activeTab === 'gamification' && (
            <div className="enterprise-card">
              <div className="card-header-flex">
                <h2><Gift /> Shopee Gamifikasi & Daily Mission Reward</h2>
                <span className="badge">Prizes Synced</span>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                
                {/* Check In Panel */}
                <div className="panel" style={{ borderRadius: '12px' }}>
                  <h3 style={{ marginTop: 0 }}>📅 Koin Check-In Harian</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '13px' }}>Check-in berturut-turut setiap hari untuk melipatgandakan koin reward Anda!</p>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', margin: '20px 0' }}>
                    {[1, 2, 3, 4, 5, 6, 7].map(day => (
                      <div 
                        key={day}
                        style={{ 
                          padding: '10px 4px', 
                          borderRadius: '8px', 
                          textAlign: 'center', 
                          border: day === 1 && dailyCheckInStatus ? '2px solid var(--brand)' : '1px solid var(--line)',
                          background: day === 1 && dailyCheckInStatus ? 'rgba(238, 77, 45, 0.06)' : 'var(--panel)',
                          opacity: day > 1 ? 0.7 : 1
                        }}
                      >
                        <span style={{ fontSize: '11px', color: 'var(--muted)', display: 'block' }}>H{day}</span>
                        <strong style={{ fontSize: '14px', display: 'block', margin: '4px 0' }}>+{day * 50}</strong>
                        <span>🪙</span>
                      </div>
                    ))}
                  </div>

                  <button 
                    type="button" 
                    className="primary-button full" 
                    disabled={dailyCheckInStatus}
                    onClick={handleDailyCheckIn}
                  >
                    {dailyCheckInStatus ? '✔️ Sudah Ambil Hari Ini' : 'Ambil 100 Koin Sekarang'}
                  </button>

                  {checkInRewardMsg && (
                    <p style={{ color: '#10b981', fontWeight: 'bold', fontSize: '13px', marginTop: '10px', textAlign: 'center' }}>
                      {checkInRewardMsg}
                    </p>
                  )}
                </div>

                {/* Spin Wheel minigame */}
                <div className="panel" style={{ borderRadius: '12px', textAlign: 'center' }}>
                  <h3 style={{ marginTop: 0 }}>🎡 Roda Keberuntungan Shopee</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '13px', marginBottom: '14px' }}>Mainkan Spin Wheel harian untuk memenangkan saldo ShopeePay & Coins gratis!</p>
                  
                  <div className="wheel-container">
                    <div className="spin-wheel-pointer"></div>
                    <div 
                      className="spin-wheel-canvas-mockup"
                      style={{ 
                        transform: `rotate(${spinAngle}deg)`, 
                        transition: isSpinning ? 'transform 4s cubic-bezier(0.1, 0.8, 0.2, 1)' : 'none' 
                      }}
                    >
                      <div style={{ position: 'absolute', transform: 'rotate(0deg) translate(0, -90px)' }}>🚚 Ongkir</div>
                      <div style={{ position: 'absolute', transform: 'rotate(60deg) translate(0, -90px)' }}>🪙 500</div>
                      <div style={{ position: 'absolute', transform: 'rotate(120deg) translate(0, -90px)' }}>💳 10K</div>
                      <div style={{ position: 'absolute', transform: 'rotate(180deg) translate(0, -90px)' }}>🪙 1000</div>
                      <div style={{ position: 'absolute', transform: 'rotate(240deg) translate(0, -90px)' }}>🎁 Cashback</div>
                      <div style={{ position: 'absolute', transform: 'rotate(300deg) translate(0, -90px)' }}>⭐ Coba Lagi</div>
                    </div>
                  </div>

                  <button 
                    type="button" 
                    className="primary-button" 
                    style={{ marginTop: '20px', minWidth: '150px' }}
                    onClick={handleSpinWheel}
                    disabled={isSpinning}
                  >
                    {isSpinning ? 'MEMUTAR...' : 'SPIN SEKARANG!'}
                  </button>

                  {spinPrizeMsg && (
                    <p style={{ color: '#8b5cf6', fontWeight: 'bold', fontSize: '14px', marginTop: '10px' }}>
                      {spinPrizeMsg}
                    </p>
                  )}
                </div>

              </div>

              {/* Card Pick Event */}
              <div className="panel" style={{ borderRadius: '12px' }}>
                <h3 style={{ marginTop: 0 }}>📦 Event Lucky Draw: Kotak Harta Karun</h3>
                <p style={{ color: 'var(--muted)', fontSize: '13px' }}>Buka peti di bawah ini untuk mendapatkan hadiah langsung!</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginTop: '14px' }}>
                  {cards.map(card => (
                    <div 
                      key={card.id}
                      onClick={() => handleCardClick(card.id)}
                      style={{ 
                        border: '2px dashed var(--line)', 
                        borderRadius: '12px', 
                        padding: '24px 16px', 
                        textAlign: 'center', 
                        cursor: card.open ? 'default' : 'pointer',
                        background: card.open ? 'rgba(16, 185, 129, 0.05)' : 'var(--panel)',
                        borderColor: card.open ? '#10b981' : 'var(--line)',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      {card.open ? (
                        <div>
                          <strong style={{ color: '#10b981', display: 'block', fontSize: '16px' }}>TERBUKA!</strong>
                          <span style={{ fontSize: '14px', display: 'block', marginTop: '8px' }}>{card.prize}</span>
                        </div>
                      ) : (
                        <div>
                          <strong style={{ display: 'block', fontSize: '16px' }}>{card.title}</strong>
                          <span style={{ display: 'block', fontSize: '12px', color: 'var(--muted)', marginTop: '8px' }}>Klik untuk buka</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: VIDEO & LIVESTREAM */}
          {activeTab === 'social' && (
            <div className="enterprise-card">
              <div className="card-header-flex">
                <h2><Video /> TikTok-Style Infinite Short Video Feed</h2>
                <span className="badge">Realtime Video Shopping</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px' }}>
                
                {/* TikTok Phone Frame */}
                <div>
                  <div className="tiktok-phone">
                    <div 
                      className="tiktok-bg" 
                      style={{ 
                        backgroundImage: `url(${
                          activeVideoIndex === 0 
                            ? 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80' 
                            : activeVideoIndex === 1
                            ? 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80'
                            : 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80'
                        })` 
                      }} 
                    />
                    <div className="tiktok-content">
                      <div style={{ display: 'flex', justifyBetween: 'space-between', fontSize: '12px', fontWeight: 'bold' }}>
                        <span>Feed Shopee Video</span>
                        <span style={{ background: 'red', padding: '1px 6px', borderRadius: '4px' }}>LIVE</span>
                      </div>
                      
                      {/* Interaction icons */}
                      <div style={{ position: 'absolute', right: '16px', bottom: '120px', display: 'flex', flexDirection: 'column', gap: '16px', zIndex: 5, alignItems: 'center' }}>
                        <button 
                          type="button" 
                          onClick={() => handleLikeVideo(activeVideoIndex)}
                          style={{ border: 0, background: 'rgba(0,0,0,0.5)', width: '42px', height: '42px', borderRadius: '50%', color: videoLiked[activeVideoIndex] ? 'red' : '#fff', cursor: 'pointer' }}
                        >
                          <Heart size={20} fill={videoLiked[activeVideoIndex] ? 'red' : 'none'} />
                        </button>
                        <span style={{ fontSize: '11px', textShadow: '1px 1px 2px #000' }}>{videoLikes[activeVideoIndex]}</span>

                        <button 
                          type="button" 
                          onClick={() => setShowCommentInput(!showCommentInput)}
                          style={{ border: 0, background: 'rgba(0,0,0,0.5)', width: '42px', height: '42px', borderRadius: '50%', color: '#fff', cursor: 'pointer' }}
                        >
                          <MessageSquare size={20} />
                        </button>
                        <span style={{ fontSize: '11px', textShadow: '1px 1px 2px #000' }}>{videoComments[activeVideoIndex].length}</span>

                        <button 
                          type="button" 
                          style={{ border: 0, background: 'rgba(0,0,0,0.5)', width: '42px', height: '42px', borderRadius: '50%', color: '#fff', cursor: 'pointer' }}
                        >
                          <Share2 size={20} />
                        </button>
                      </div>

                      {/* Video descriptions */}
                      <div style={{ zIndex: 5, background: 'rgba(0,0,0,0.4)', padding: '10px', borderRadius: '8px' }}>
                        <strong style={{ display: 'block', fontSize: '14px' }}>@beauty_creator</strong>
                        <p style={{ margin: '4px 0 8px', fontSize: '12px', color: '#eee' }}>Review jujur sneakers ternyaman tahun ini! 😍 Klik keranjang di bawah dan dapatkan komisi 15%!</p>
                        
                        {/* Direct Buy Product card overlay inside video */}
                        <div style={{ display: 'flex', background: '#fff', color: '#000', padding: '6px', borderRadius: '8px', alignItems: 'center', gap: '8px' }}>
                          <img 
                            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=80&q=80" 
                            style={{ width: '40px', height: '40px', borderRadius: '4px', objectFit: 'cover' }} 
                            alt=""
                          />
                          <div style={{ flex: 1 }}>
                            <strong style={{ fontSize: '11px', display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '140px' }}>
                              Sneakers Casual Pria Wanita
                            </strong>
                            <strong style={{ fontSize: '12px', color: 'red', display: 'block' }}>Rp129.000</strong>
                          </div>
                          <button 
                            type="button"
                            onClick={() => {
                              updateGlobalBalances(undefined, shopeePay - 129000, loyaltyPoints + 20);
                              alert('Checkout video shopping berhasil via ShopeePay!');
                            }}
                            style={{ background: 'var(--brand)', color: '#fff', border: 0, padding: '4px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer' }}
                          >
                            Beli
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Phone controls */}
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '14px' }}>
                    <button 
                      type="button" 
                      className="secondary-button"
                      disabled={activeVideoIndex === 0}
                      onClick={() => setActiveVideoIndex(prev => prev - 1)}
                    >
                      <ChevronUp /> Video Sebelumnya
                    </button>
                    <button 
                      type="button" 
                      className="secondary-button"
                      disabled={activeVideoIndex === 2}
                      onClick={() => setActiveVideoIndex(prev => prev + 1)}
                    >
                      <ChevronDown /> Video Selanjutnya
                    </button>
                  </div>
                </div>

                {/* Creator Affiliate Dashboard & Commission Panel */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div className="panel" style={{ borderRadius: '12px' }}>
                    <h3 style={{ marginTop: 0 }}>📊 Dashboard Affiliate Creator</h3>
                    <p style={{ color: 'var(--muted)', fontSize: '13px' }}>Lacak komisi penjualan dan peforma video marketing Anda.</p>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', margin: '14px 0' }}>
                      <div style={{ border: '1px solid var(--line)', padding: '12px', borderRadius: '8px' }}>
                        <span style={{ fontSize: '11px', color: 'var(--muted)' }}>Clicks</span>
                        <strong style={{ display: 'block', fontSize: '18px', marginTop: '4px' }}>1,840 Klik</strong>
                      </div>
                      <div style={{ border: '1px solid var(--line)', padding: '12px', borderRadius: '8px' }}>
                        <span style={{ fontSize: '11px', color: 'var(--muted)' }}>Komisi Tertunda</span>
                        <strong style={{ display: 'block', fontSize: '18px', color: '#10b981', marginTop: '4px' }}>Rp350.000</strong>
                      </div>
                    </div>

                    <h4 style={{ margin: '12px 0 6px' }}>Rekomendasi Influencer Terlaris:</h4>
                    <div style={{ display: 'flex', gap: '8px', flexDirection: 'column' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', borderBottom: '1px solid var(--line)', paddingBottom: '6px' }}>
                        <span>1. Amanda Beauty (ROI 480%)</span>
                        <span style={{ color: 'var(--brand)', fontWeight: 'bold' }}>⭐ Rekomendasi AI</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                        <span>2. Budi Gadget (ROI 320%)</span>
                        <span style={{ color: 'var(--muted)' }}>Tech Affiliate</span>
                      </div>
                    </div>
                  </div>

                  {/* Video comments log */}
                  {showCommentInput && (
                    <div className="panel" style={{ borderRadius: '12px' }}>
                      <h3 style={{ marginTop: 0 }}>💬 Komentar Video</h3>
                      <div style={{ maxHeight: '120px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '10px' }}>
                        {videoComments[activeVideoIndex].map((comment, i) => (
                          <div key={i} style={{ fontSize: '12px', background: 'var(--bg)', padding: '6px', borderRadius: '4px' }}>
                            {comment}
                          </div>
                        ))}
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <input 
                          type="text" 
                          placeholder="Tulis tanggapan..." 
                          value={newComment} 
                          onChange={(e) => setNewComment(e.target.value)}
                          style={{ flex: 1, padding: '6px', border: '1px solid var(--line)', borderRadius: '4px' }}
                        />
                        <button 
                          type="button" 
                          className="primary-button small" 
                          onClick={() => handleAddComment(activeVideoIndex)}
                        >
                          Kirim
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Redirection Link to Livestreaming */}
                  <a href="/live" className="primary-button full" style={{ display: 'flex', justify: 'center', alignItems: 'center' }}>
                    <Video size={16} /> Buka Livestream Commerce Simulator
                  </a>
                </div>

              </div>
            </div>
          )}

          {/* TAB 3: FINTECH & PAYMENTS */}
          {activeTab === 'fintech' && (
            <div className="enterprise-card">
              <div className="card-header-flex">
                <h2><WalletCards /> ShopeePay Internal, PayLater, & Cicilan Simulator</h2>
                <span className="badge">Enterprise Payment Suite</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                
                {/* ShopeePay E-wallet Simulator */}
                <div className="panel" style={{ borderRadius: '12px' }}>
                  <h3 style={{ marginTop: 0 }}>💳 Top-Up & cashback ShopeePay</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '13px' }}>Isi ulang saldo instan dan simpan cashback belanja Anda ke dompet internal.</p>
                  
                  <div style={{ margin: '14px 0' }}>
                    <label htmlFor="topup-amount" style={{ fontSize: '13px', display: 'block', marginBottom: '6px' }}>Jumlah Isi Ulang (Rp)</label>
                    <select 
                      id="topup-amount"
                      value={topUpAmount} 
                      onChange={(e) => setTopUpAmount(e.target.value)}
                      style={{ width: '100%', padding: '8px', border: '1px solid var(--line)', borderRadius: '6px' }}
                    >
                      <option value="50000">Rp50.000</option>
                      <option value="100000">Rp100.000</option>
                      <option value="250000">Rp250.000</option>
                      <option value="500000">Rp500.000</option>
                    </select>
                  </div>

                  <button type="button" className="primary-button full" onClick={handleTopUp}>
                    Top-Up ShopeePay Sekarang
                  </button>
                </div>

                {/* PayLater Calculator */}
                <div className="panel" style={{ borderRadius: '12px' }}>
                  <h3 style={{ marginTop: 0 }}>⚡ Shopee PayLater & Cicilan Cicil</h3>
                  
                  {!paylaterActive ? (
                    <div>
                      <p style={{ color: 'var(--muted)', fontSize: '13px' }}>Aktifkan limit kredit hingga Rp15.000.000 dengan bunga bersahabat!</p>
                      <button type="button" className="primary-button" onClick={activatePaylater}>
                        Aktifkan PayLater Sekarang
                      </button>
                    </div>
                  ) : (
                    <div>
                      <p style={{ color: '#10b981', fontWeight: 'bold', fontSize: '13px', margin: '4px 0 10px' }}>
                        ✔️ PayLater Aktif (Limit: Rp{(paylaterLimit).toLocaleString('id-ID')})
                      </p>
                      
                      <div style={{ border: '1px solid var(--line)', padding: '12px', borderRadius: '8px', margin: '10px 0' }}>
                        <span style={{ fontSize: '11px', color: 'var(--muted)' }}>Kalkulator Simulasi Cicilan:</span>
                        <div style={{ margin: '8px 0' }}>
                          <label htmlFor="installment-select" style={{ fontSize: '12px', display: 'block', marginBottom: '4px' }}>Tenor Cicilan</label>
                          <select 
                            id="installment-select"
                            value={installmentDuration} 
                            onChange={(e) => setInstallmentDuration(e.target.value)}
                            style={{ width: '100%', padding: '6px', border: '1px solid var(--line)', borderRadius: '6px', fontSize: '12px' }}
                          >
                            <option value="3">3 Bulan (Bunga 2.5%)</option>
                            <option value="6">6 Bulan (Bunga 2.3%)</option>
                            <option value="12">12 Bulan (Bunga 2.0%)</option>
                          </select>
                        </div>
                        <span style={{ fontSize: '12px', fontWeight: 'bold' }}>
                          Angsuran Bulanan: Rp{Math.round((250000 / Number(installmentDuration)) * 1.025).toLocaleString('id-ID')} / bulan
                        </span>
                      </div>
                    </div>
                  )}
                </div>

              </div>

              {/* Voucher Stacking System */}
              <div className="panel" style={{ borderRadius: '12px' }}>
                <h3 style={{ marginTop: 0 }}>🏷️ Voucher Stacking & Diskon Multi-Layer</h3>
                <p style={{ color: 'var(--muted)', fontSize: '13px' }}>Simulasikan penumpukan voucher belanja untuk memperoleh potongan maksimal.</p>
                
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', margin: '14px 0' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', cursor: 'pointer' }}>
                    <input 
                      type="checkbox" 
                      checked={voucherStack.freeOngkir} 
                      onChange={(e) => setVoucherStack({...voucherStack, freeOngkir: e.target.checked})}
                    />
                    Voucher Free Ongkir Extra (-Rp20.000)
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', cursor: 'pointer' }}>
                    <input 
                      type="checkbox" 
                      checked={voucherStack.cashback} 
                      onChange={(e) => setVoucherStack({...voucherStack, cashback: e.target.checked})}
                    />
                    Voucher Cashback 10% (-Rp12.900)
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', cursor: 'pointer' }}>
                    <input 
                      type="checkbox" 
                      checked={voucherStack.sellerDiscount} 
                      onChange={(e) => setVoucherStack({...voucherStack, sellerDiscount: e.target.checked})}
                    />
                    Kupon Toko Seller Pro (-Rp15.000)
                  </label>
                </div>

                <div style={{ background: 'var(--bg)', padding: '14px', borderRadius: '8px', border: '1px solid var(--line)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '4px' }}>
                    <span>Harga Barang Awal:</span>
                    <span>Rp129.000</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'red', marginBottom: '4px' }}>
                    <span>Potongan Stacked:</span>
                    <span>
                      -Rp{(
                        (voucherStack.freeOngkir ? 20000 : 0) + 
                        (voucherStack.cashback ? 12900 : 0) + 
                        (voucherStack.sellerDiscount ? 15000 : 0)
                      ).toLocaleString('id-ID')}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '14px', borderTop: '1px solid var(--line)', paddingTop: '6px', marginTop: '6px' }}>
                    <span>Harga Akhir:</span>
                    <span style={{ color: 'var(--brand)' }}>
                      Rp{(
                        Math.max(0, 129000 - (
                          (voucherStack.freeOngkir ? 20000 : 0) + 
                          (voucherStack.cashback ? 12900 : 0) + 
                          (voucherStack.sellerDiscount ? 15000 : 0)
                        ))
                      ).toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 4: AI & AR SMART TOOLS */}
          {activeTab === 'ai' && (
            <div className="enterprise-card">
              <div className="card-header-flex">
                <h2><Bot /> Shopee AI Chatbot & AR Try-On Room</h2>
                <span className="badge">AI Tech Stack</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '20px' }}>
                
                {/* AI Chatbot Assistant */}
                <div className="panel" style={{ borderRadius: '12px', display: 'flex', flexDirection: 'column', height: '400px' }}>
                  <h3 style={{ marginTop: 0 }}>🤖 Shopee AI Shopping Assistant</h3>
                  
                  {/* Chat message frame */}
                  <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px', padding: '10px', background: 'var(--bg)', borderRadius: '8px', marginBottom: '10px' }}>
                    {chatMessages.map(msg => (
                      <div 
                        key={msg.id}
                        style={{ 
                          alignSelf: msg.sender === 'bot' ? 'flex-start' : 'flex-end',
                          background: msg.sender === 'bot' ? 'var(--panel)' : 'var(--brand)',
                          color: msg.sender === 'bot' ? 'var(--text)' : '#fff',
                          padding: '10px 14px',
                          borderRadius: '12px',
                          maxWidth: '80%',
                          fontSize: '12px',
                          boxShadow: '0 2px 6px rgba(0,0,0,0.05)'
                        }}
                      >
                        {msg.text}
                      </div>
                    ))}
                  </div>

                  {/* Suggestion Prompts */}
                  <div style={{ display: 'flex', gap: '6px', marginBottom: '8px', flexWrap: 'wrap' }}>
                    <button 
                      type="button"
                      onClick={() => { setChatInput('Cari snekers berkualitas'); }}
                      style={{ fontSize: '11px', background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: '12px', padding: '4px 8px', cursor: 'pointer' }}
                    >
                      "Cari snekers" (typo)
                    </button>
                    <button 
                      type="button"
                      onClick={() => { setChatInput('Rekomendasi serum brightening'); }}
                      style={{ fontSize: '11px', background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: '12px', padding: '4px 8px', cursor: 'pointer' }}
                    >
                      "Serum glowing HPA"
                    </button>
                  </div>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input 
                      type="text" 
                      placeholder="Tanyakan sesuatu pada Shopee AI..." 
                      value={chatInput} 
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                      style={{ flex: 1, padding: '10px', border: '1px solid var(--line)', borderRadius: '6px' }}
                    />
                    <button type="button" className="primary-button" onClick={handleSendChat}>Kirim</button>
                  </div>
                </div>

                {/* AR try-on product */}
                <div className="panel" style={{ borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <h3 style={{ marginTop: 0, alignSelf: 'start' }}>🕶️ AR Fitting Room & Virtual Try-On</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '12px', alignSelf: 'start', margin: '0 0 14px' }}>Coba kacamata & topi secara langsung pada model mockup digital AI!</p>
                  
                  {/* Virtual Model Mockup Frame */}
                  <div style={{ width: '180px', height: '180px', borderRadius: '50%', background: arAvatarColor, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background-color 0.3s ease' }}>
                    {/* Model eyes */}
                    <div style={{ width: '14px', height: '14px', borderRadius: '50%', background: '#000', position: 'absolute', top: '75px', left: '50px' }} />
                    <div style={{ width: '14px', height: '14px', borderRadius: '50%', background: '#000', position: 'absolute', top: '75px', right: '50px' }} />
                    {/* Model mouth */}
                    <div style={{ width: '40px', height: '8px', borderRadius: '0 0 20px 20px', borderBottom: '3px solid #000', position: 'absolute', top: '120px' }} />

                    {/* OVERLAY ACCESSORIES VIA STATE */}
                    {arSelectedGlasses === 'sunglasses' && (
                      <div style={{ position: 'absolute', top: '65px', zIndex: 10, display: 'flex', gap: '8px' }}>
                        <div style={{ width: '44px', height: '24px', background: '#222', borderRadius: '8px', border: '2px solid gold' }} />
                        <div style={{ width: '44px', height: '24px', background: '#222', borderRadius: '8px', border: '2px solid gold' }} />
                      </div>
                    )}
                    {arSelectedGlasses === 'modern' && (
                      <div style={{ position: 'absolute', top: '68px', zIndex: 10, display: 'flex', gap: '8px' }}>
                        <div style={{ width: '42px', height: '22px', background: 'rgba(0,150,250,0.4)', borderRadius: '50%', border: '2px solid #000' }} />
                        <div style={{ width: '42px', height: '22px', background: 'rgba(0,150,250,0.4)', borderRadius: '50%', border: '2px solid #000' }} />
                      </div>
                    )}
                    {arSelectedHat === 'redcap' && (
                      <div style={{ position: 'absolute', top: '-10px', width: '120px', height: '40px', background: 'red', borderRadius: '40px 40px 0 0', zIndex: 11 }}>
                        <div style={{ width: '140px', height: '10px', background: 'darkred', borderRadius: '10px', position: 'absolute', bottom: 0, left: '-10px' }} />
                      </div>
                    )}
                    {arSelectedHat === 'crown' && (
                      <div style={{ position: 'absolute', top: '-25px', zIndex: 11, fontSize: '32px' }}>👑</div>
                    )}
                  </div>

                  {/* Controls */}
                  <div style={{ marginTop: '20px', width: '100%' }}>
                    <span style={{ fontSize: '11px', color: 'var(--muted)', display: 'block', marginBottom: '6px' }}>Warna Kulit Model:</span>
                    <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                      {['#ffcca3', '#e0ac69', '#f1c27d', '#8d5524'].map(col => (
                        <button 
                          key={col} 
                          type="button" 
                          onClick={() => setArAvatarColor(col)} 
                          style={{ width: '20px', height: '20px', borderRadius: '50%', border: '1px solid #ccc', background: col, cursor: 'pointer' }} 
                        />
                      ))}
                    </div>

                    <span style={{ fontSize: '11px', color: 'var(--muted)', display: 'block', marginBottom: '6px' }}>Coba Kacamata:</span>
                    <div style={{ display: 'flex', gap: '6px', marginBottom: '12px' }}>
                      <button type="button" className="secondary-button small" onClick={() => setArSelectedGlasses('sunglasses')}>🕶️ Hitam Emas</button>
                      <button type="button" className="secondary-button small" onClick={() => setArSelectedGlasses('modern')}>👓 Modern</button>
                      <button type="button" className="secondary-button small" onClick={() => setArSelectedGlasses(null)}>❌ Lepas</button>
                    </div>

                    <span style={{ fontSize: '11px', color: 'var(--muted)', display: 'block', marginBottom: '6px' }}>Coba Topi:</span>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button type="button" className="secondary-button small" onClick={() => setArSelectedHat('redcap')}>🧢 Topi Merah</button>
                      <button type="button" className="secondary-button small" onClick={() => setArSelectedHat('crown')}>👑 Crown Gold</button>
                      <button type="button" className="secondary-button small" onClick={() => setArSelectedHat(null)}>❌ Lepas</button>
                    </div>
                  </div>

                </div>

              </div>

              {/* Realtime Smart Scanning Features */}
              <div className="panel" style={{ borderRadius: '12px' }}>
                <h3 style={{ marginTop: 0 }}>📷 OCR Scanner, Voice & Barcode Search</h3>
                <p style={{ color: 'var(--muted)', fontSize: '13px' }}>Simulasikan pencarian barang masa depan dengan masukan suara atau memindai tulisan di barang fisik.</p>
                
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button type="button" className="secondary-button" onClick={() => triggerScan('voice')}>
                    <Mic size={16} /> Cari via Suara (Voice)
                  </button>
                  <button type="button" className="secondary-button" onClick={() => triggerScan('ocr')}>
                    <Camera size={16} /> Pindai Tulisan Barang (OCR)
                  </button>
                  <button type="button" className="secondary-button" onClick={() => triggerScan('barcode')}>
                    <Scan size={16} /> Scan Barcode Fisik
                  </button>
                </div>
              </div>

              {/* Scan Overlay Simulator */}
              {scannerType && (
                <div className="scan-overlay">
                  <div className="scan-box">
                    <div className="scan-laser" />
                  </div>
                  <h3>Sedang Memindai dengan AI Smart Engine...</h3>
                  <p style={{ color: '#aaa', fontSize: '12px' }}>Harap tunggu sebentar...</p>
                </div>
              )}
            </div>
          )}

          {/* TAB 5: SMART LOGISTICS & WAREHOUSE */}
          {activeTab === 'logistics' && (
            <div className="enterprise-card">
              <div className="card-header-flex">
                <h2><Truck /> Shopee Express & Smart Warehouse Automation</h2>
                <span className="badge">Hyperlocal logistics</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                
                {/* Simulated SVG driver map */}
                <div className="panel" style={{ borderRadius: '12px' }}>
                  <h3 style={{ marginTop: 0 }}>🚚 Shopee Express Hyperlocal Map Tracking</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '12px', marginBottom: '10px' }}>
                    Pelacakan kurir Same-Day secara realtime di peta rute yang dioptimalkan AI.
                  </p>

                  <div className="express-map-container">
                    {/* SVG map background layout */}
                    <svg width="100%" height="100%" viewBox="0 0 400 200" style={{ background: '#e2e8f0' }}>
                      <path d="M 50 150 Q 150 50, 250 150 T 350 50" fill="none" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
                      {/* Hyperlocal Warehouse icon */}
                      <circle cx="50" cy="150" r="14" fill="#ee4d2d" />
                      <text x="38" y="180" fontSize="10" fontWeight="bold">Gudang</text>
                      
                      {/* Driver Delivery Truck */}
                      <g transform={`translate(${50 + (deliveryProgress * 3)}, ${150 - (deliveryProgress * 0.9)})`}>
                        <circle cx="0" cy="0" r="10" fill="#10b981" />
                        <text x="-4" y="4" fill="#fff" fontSize="10">🚚</text>
                      </g>

                      {/* Home destination */}
                      <circle cx="350" cy="50" r="14" fill="#3b82f6" />
                      <text x="330" y="80" fontSize="10" fontWeight="bold">Rumah User</text>
                    </svg>
                  </div>

                  <button 
                    type="button" 
                    className="primary-button full" 
                    style={{ marginTop: '14px' }}
                    onClick={startDeliverySim}
                    disabled={isDelivering}
                  >
                    {isDelivering ? `Pesanan Dikirim (${deliveryProgress}%)` : 'Mulai Pengiriman Same-Day'}
                  </button>
                </div>

                {/* Warehouse robot pick simulation grid */}
                <div className="panel" style={{ borderRadius: '12px' }}>
                  <h3 style={{ marginTop: 0 }}>🤖 Warehouse Robot Simulation Dashboard</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '12px', marginBottom: '10px' }}>
                    Simulasi 2D Grid Robot penyortir paket (AGV) yang mengambil barang otomatis.
                  </p>

                  <div className="warehouse-grid">
                    {[...Array(25)].map((_, i) => {
                      const cellX = i % 5;
                      const cellY = Math.floor(i / 5);
                      // Check if a robot is at this cell
                      const activeBot = robots.find(bot => bot.x === cellX && bot.y === cellY);
                      
                      return (
                        <div key={i} className="warehouse-cell">
                          {activeBot ? (
                            <div className="warehouse-robot" title={`Robot ${activeBot.id}: ${activeBot.status}`}>
                              🤖{activeBot.id}
                            </div>
                          ) : (
                            <span style={{ color: '#bbb' }}>{cellX},{cellY}</span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div style={{ display: 'flex', gap: '8px', marginTop: '12px', fontSize: '11px', color: 'var(--muted)' }}>
                    <span>🔴 Robot 1: {robots[0].status}</span>
                    <span>🔵 Robot 2: {robots[1].status}</span>
                  </div>
                </div>

              </div>

              {/* Warehouse Restocking AI */}
              <div className="panel" style={{ borderRadius: '12px' }}>
                <h3 style={{ marginTop: 0 }}>📦 Predictive Restocking & RFID Inventory</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px' }}>
                  {whInventoryState.map(item => (
                    <div key={item.id} style={{ border: '1px solid var(--line)', padding: '10px', borderRadius: '8px' }}>
                      <strong>{item.name}</strong>
                      <span style={{ display: 'block', fontSize: '12px', color: 'var(--muted)', marginTop: '4px' }}>Lokasi: {item.location}</span>
                      <span style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', color: item.stock < 100 ? 'red' : 'green', marginTop: '4px' }}>
                        Stok: {item.stock} unit {item.stock < 100 ? '⚠️ Predictive Restock AI' : '✔️ Aman'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 6: SECURITY & ESCROW */}
          {activeTab === 'security' && (
            <div className="enterprise-card">
              <div className="card-header-flex">
                <h2><ShieldCheck /> Keamanan Enterprise, Face Recognition KYC & Escrow</h2>
                <span className="badge">Anti-Fraud Protection</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                
                {/* Face recognition scan onboarding mockup */}
                <div className="panel" style={{ borderRadius: '12px', textAlign: 'center' }}>
                  <h3 style={{ marginTop: 0, textAlign: 'left' }}>🤳 Secure KYC Face Recognition</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '13px', textAlign: 'left' }}>
                    Verifikasi biometrik wajah instan untuk menjamin keamanan penarikan dana dompet.
                  </p>

                  <div style={{ width: '160px', height: '160px', borderRadius: '50%', border: '4px solid #10b981', margin: '20px auto', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#ddd' }}>
                    {faceScanActive ? (
                      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justify: 'center', position: 'relative' }}>
                        <span style={{ fontSize: '48px', animation: 'pulse 1s infinite' }}>👤</span>
                        {/* Circular alignment overlay */}
                        <div style={{ position: 'absolute', width: '110px', height: '110px', borderRadius: '50%', border: '3px dashed #10b981' }}></div>
                      </div>
                    ) : faceScanSuccess ? (
                      <span style={{ fontSize: '48px' }}>✔️</span>
                    ) : (
                      <span style={{ fontSize: '48px' }}>👤</span>
                    )}
                  </div>

                  <button type="button" className="primary-button" onClick={runFaceScan} disabled={faceScanActive}>
                    {faceScanActive ? 'Memindai Struktur Wajah...' : faceScanSuccess ? 'Verifikasi Wajah Sukses' : 'Mulai Scan KYC Biometrik'}
                  </button>
                </div>

                {/* Seller NPWP verification */}
                <div className="panel" style={{ borderRadius: '12px' }}>
                  <h3 style={{ marginTop: 0 }}>📄 Verifikasi Pajak Merchant (NPWP)</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '13px' }}>
                    Lengkapi NPWP Anda untuk mendapatkan lencana verifikasi toko resmi di katalog.
                  </p>

                  <div style={{ margin: '14px 0' }}>
                    <label htmlFor="npwp-input" style={{ fontSize: '12px', display: 'block', marginBottom: '4px' }}>Nomor NPWP Penjual (15 Digit)</label>
                    <input 
                      id="npwp-input"
                      type="text" 
                      placeholder="Contoh: 01.234.567.8-901.000" 
                      value={npwpNumber}
                      onChange={(e) => setNpwpNumber(e.target.value)}
                      style={{ width: '100%', padding: '8px', border: '1px solid var(--line)', borderRadius: '6px' }}
                    />
                  </div>

                  <button type="button" className="primary-button" onClick={verifyNpwp}>
                    Kirim & Verifikasi Pajak
                  </button>

                  {npwpVerified && (
                    <p style={{ color: '#10b981', fontWeight: 'bold', fontSize: '13px', marginTop: '10px' }}>
                      ✔️ NPWP Berhasil Diverifikasi! Official Store Badge diaktifkan.
                    </p>
                  )}
                </div>

              </div>

              {/* Escrow Status Timeline and Anti Fraud Scoring logs */}
              <div className="panel" style={{ borderRadius: '12px' }}>
                <h3 style={{ marginTop: 0 }}>🛡️ AI Anti-Fraud Scoring & Escrow Dashboard</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '20px' }}>
                  <div>
                    <span style={{ fontSize: '11px', color: 'var(--muted)' }}>Log Audit Sistem Anti-Fraud:</span>
                    <pre style={{ margin: '8px 0 0', fontSize: '11px', background: 'var(--bg)', border: '1px solid var(--line)' }}>
{`[AUDIT AI] 11:21:40 - Deteksi Bot Traffic: Aman (Score 1.2/100)
[AUDIT AI] 11:21:42 - Penilaian Fraud Transaksi ID #94101: Aman (Normal)
[AUDIT AI] 11:21:45 - Lokasi Login: Jakarta (Sesuai dengan Device Trust)
[AUDIT AI] 11:21:48 - Proteksi WAF Gateway: Aktif (0 serbuan terblokir)`}
                    </pre>
                  </div>
                  <div style={{ border: '1px solid var(--line)', padding: '12px', borderRadius: '8px' }}>
                    <strong>Dana Escrow Aktif (Buyer Protection)</strong>
                    <div style={{ marginTop: '8px' }}>
                      <span style={{ display: 'block', fontSize: '12px', color: 'var(--muted)' }}>Status Penampung Dana Pembelian:</span>
                      <strong style={{ display: 'block', fontSize: '16px', color: 'var(--brand)', marginTop: '4px' }}>Rp375.000 (Ditahan di Escrow)</strong>
                      <span style={{ display: 'block', fontSize: '11px', color: 'var(--muted)', marginTop: '6px' }}>*Dana akan cair ke Seller Nusantara setelah pembeli melakukan konfirmasi penerimaan barang.</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 7: SAAS BI & CMS BUILDER */}
          {activeTab === 'saas' && (
            <div className="enterprise-card">
              <div className="card-header-flex">
                <h2><BarChart3 /> Merchant SaaS Business Insights & CMS Builder</h2>
                <span className="badge">BI Analytics</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                
                {/* Ads Keyword bidding dashboard */}
                <div className="panel" style={{ borderRadius: '12px' }}>
                  <h3 style={{ marginTop: 0 }}>📈 Bidding Iklan Kata Kunci Merchant</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '13px' }}>Bidding kata kunci pencarian populer untuk melipatgandakan impression toko Anda.</p>
                  
                  <div style={{ display: 'flex', gap: '8px', margin: '14px 0' }}>
                    <input 
                      type="text" 
                      placeholder="Contoh: sepatu sneakers" 
                      value={adKeyword}
                      onChange={(e) => setAdKeyword(e.target.value)}
                      style={{ flex: 1, padding: '8px', border: '1px solid var(--line)', borderRadius: '6px' }}
                    />
                    <button type="button" className="primary-button" onClick={addBidKeyword}>Tambah Iklan</button>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {activeAds.map(ad => (
                      <div key={ad.keyword} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg)', padding: '8px', borderRadius: '6px', fontSize: '12px' }}>
                        <div>
                          <strong>{ad.keyword}</strong>
                          <span style={{ display: 'block', color: 'var(--muted)' }}>Bid: Rp{ad.bid}/klik</span>
                        </div>
                        <button type="button" onClick={() => removeBidKeyword(ad.keyword)} style={{ background: 'transparent', border: 0, color: 'red', cursor: 'pointer' }}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* No-Code Drag and Drop Page Builder */}
                <div className="panel" style={{ borderRadius: '12px' }}>
                  <h3 style={{ marginTop: 0 }}>🛠️ No-Code Drag & Drop Page Builder</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '12px', marginBottom: '10px' }}>
                    Sesuaikan urutan modul tampilan utama toko Anda untuk personalisasi promo.
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {cmsLayout.map((widget, i) => (
                      <div 
                        key={widget.id} 
                        style={{ 
                          border: '2px solid var(--line)', 
                          borderRadius: '8px', 
                          padding: '10px 14px', 
                          display: 'flex', 
                          justifyContent: 'space-between', 
                          alignItems: 'center',
                          borderLeft: `5px solid ${widget.color}`
                        }}
                      >
                        <div>
                          <strong style={{ fontSize: '13px' }}>{widget.type}</strong>
                          <span style={{ display: 'block', fontSize: '11px', color: 'var(--muted)' }}>"{widget.title}"</span>
                        </div>
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <button 
                            type="button" 
                            disabled={i === 0} 
                            onClick={() => moveCmsWidget(i, -1)}
                            style={{ background: 'var(--panel)', border: '1px solid var(--line)', padding: '2px 4px', cursor: 'pointer' }}
                          >
                            ▲
                          </button>
                          <button 
                            type="button" 
                            disabled={i === cmsLayout.length - 1} 
                            onClick={() => moveCmsWidget(i, 1)}
                            style={{ background: 'var(--panel)', border: '1px solid var(--line)', padding: '2px 4px', cursor: 'pointer' }}
                          >
                            ▼
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* BI Trend Prediction, competency pricing, churn predictor */}
              <div className="panel" style={{ borderRadius: '12px' }}>
                <h3 style={{ marginTop: 0 }}>📊 BI Trend & Forecasting Dashboard (Merchant Pro)</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px' }}>
                  <div style={{ border: '1px solid var(--line)', padding: '12px', borderRadius: '8px' }}>
                    <span style={{ fontSize: '11px', color: 'var(--muted)' }}>AI Sales Prediction Bulan Depan</span>
                    <strong style={{ display: 'block', fontSize: '18px', color: 'var(--brand)', marginTop: '4px' }}>+34% Growth</strong>
                    <span style={{ display: 'block', fontSize: '10px', color: 'var(--muted)', marginTop: '4px' }}>*Faktor Ramadhan & Mega Campaign 11.11</span>
                  </div>
                  <div style={{ border: '1px solid var(--line)', padding: '12px', borderRadius: '8px' }}>
                    <span style={{ fontSize: '11px', color: 'var(--muted)' }}>AI Competitor Price Tracker</span>
                    <strong style={{ display: 'block', fontSize: '18px', color: '#10b981', marginTop: '4px' }}>Rekomendasi: Rp127.500</strong>
                    <span style={{ display: 'block', fontSize: '10px', color: 'var(--muted)', marginTop: '4px' }}>*Harga Anda lebih tinggi Rp1.500 dari rata-rata</span>
                  </div>
                  <div style={{ border: '1px solid var(--line)', padding: '12px', borderRadius: '8px' }}>
                    <span style={{ fontSize: '11px', color: 'var(--muted)' }}>Customer Churn Predictor AI</span>
                    <strong style={{ display: 'block', fontSize: '18px', color: '#8b5cf6', marginTop: '4px' }}>Rendah (Score 4%)</strong>
                    <span style={{ display: 'block', fontSize: '10px', color: 'var(--muted)', marginTop: '4px' }}>*Loyalty Koin tinggi meningkatkan retensi pembeli</span>
                  </div>
                </div>
              </div>

            </div>
          )}

        </section>

      </div>

    </main>
  );
}
