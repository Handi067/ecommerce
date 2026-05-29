import { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Heart, ShoppingCart, ShieldCheck, Share2, Star, 
  Cpu, Layers, Layers3, Activity, RotateCw, Camera, Eye, 
  ChevronRight, Calendar, Sparkles, RefreshCw, Send, CheckCircle2,
  AlertCircle, Truck, FileText, BadgePercent, QrCode
} from 'lucide-react';
import { addToCart, fetchCart } from '../features/cart/cartSlice';
import { apiFetch, formatRupiah } from '../lib/api';
import { useWishlist } from '../hooks/useWishlist';

export function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState('loading');
  const [promotionInfo, setPromotionInfo] = useState(null);
  const { ids, toggleWishlist } = useWishlist();

  // Navigation / Immersive Gallery states
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [zoomStyle, setZoomStyle] = useState({ display: 'none' });
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });

  // 360 & AR states
  const [is360Active, setIs360Active] = useState(false);
  const [rotationFrame, setRotationFrame] = useState(0);
  const [isArActive, setIsArActive] = useState(false);
  const [arOverlay, setArOverlay] = useState('glasses'); // glasses, cap, mustache
  const [webcamStreaming, setWebcamStreaming] = useState(false);

  // Multi-SKU states
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [currentSku, setCurrentSku] = useState(null);
  const [computedPrice, setComputedPrice] = useState(0);
  const [computedStock, setComputedStock] = useState(0);

  // Subscription states
  const [purchaseMode, setPurchaseMode] = useState('once'); // once, subscription

  // Custom POD states
  const [customText, setCustomText] = useState('');
  const [podTextPos, setPodTextPos] = useState({ x: 50, y: 50 });

  // Virtual Top-up states
  const [topupNumber, setTopupNumber] = useState('');
  const [digitalKey, setDigitalKey] = useState('');
  const [digitalLoading, setDigitalLoading] = useState(false);

  // Live Auction states
  const [highestBid, setHighestBid] = useState(0);
  const [bidHistory, setBidHistory] = useState([]);
  const [auctionTimer, setAuctionTimer] = useState('');
  const [bidAmount, setBidAmount] = useState('');
  const [auctionFinished, setAuctionFinished] = useState(false);

  // Rental states
  const [rentalStart, setRentalStart] = useState('');
  const [rentalEnd, setRentalEnd] = useState('');
  const [rentalDuration, setRentalDuration] = useState(0);
  const [rentalCost, setRentalCost] = useState(0);

  // Frequently Bought Together states
  const [bundleChecks, setBundleChecks] = useState([true, true]);
  const [bundleTotal, setBundleTotal] = useState(0);

  // Delivery SLA Calculator states
  const [selectedCity, setSelectedCity] = useState('Jakarta');
  const [shippingFee, setShippingFee] = useState(15000);
  const [shippingSla, setShippingSla] = useState('1-2 Hari (Reguler)');
  const [customDuty, setCustomDuty] = useState(0);

  // Compare Product Drawer states
  const [compareDrawerOpen, setCompareDrawerOpen] = useState(false);
  const [compareProduct, setCompareProduct] = useState(null);

  // QR / Barcode Drawer
  const [qrOpen, setQrOpen] = useState(false);

  // Fetch product data
  useEffect(() => {
    setStatus('loading');
    apiFetch(`/products/${id}`)
      .then((data) => {
        setProduct(data);
        setComputedPrice(data.price);
        setComputedStock(data.stock || 10);
        setStatus('succeeded');
        
        // Initialize Auction states
        if (data.type === 'auction' && data.auctionDetails) {
          setHighestBid(data.auctionDetails.currentHighestBid);
          setBidHistory(data.auctionDetails.history || []);
        }

        // Initialize SKU defaults
        if (data.type === 'multisku' && data.skus?.length > 0) {
          const first = data.skus[0];
          setSelectedColor(first.color);
          setSelectedSize(first.size);
          setCurrentSku(first);
          setComputedPrice(first.price);
          setComputedStock(first.stock);
        }
      })
      .catch(() => setStatus('failed'));
  }, [id]);

  // Sync pricing on SKU variation selection
  useEffect(() => {
    if (!product || product.type !== 'multisku' || !product.skus) return;
    const sku = product.skus.find(s => s.color === selectedColor && s.size === selectedSize);
    if (sku) {
      setCurrentSku(sku);
      setComputedPrice(sku.price);
      setComputedStock(sku.stock);
    } else {
      setCurrentSku(null);
    }
  }, [selectedColor, selectedSize, product]);

  // Calculate rental pricing
  useEffect(() => {
    if (!rentalStart || !rentalEnd || !product || product.type !== 'rental') return;
    const start = new Date(rentalStart);
    const end = new Date(rentalEnd);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
    setRentalDuration(diffDays);
    const dailyRate = product.rentalDetails?.pricePerDay || 75000;
    const deposit = product.rentalDetails?.securityDeposit || 150000;
    setRentalCost(dailyRate * diffDays + deposit);
  }, [rentalStart, rentalEnd, product]);

  // Sync frequently bought together total
  useEffect(() => {
    if (!product) return;
    let base = purchaseMode === 'subscription' ? computedPrice * 0.9 : computedPrice;
    if (product.type === 'bundle' && product.bundleItems) {
      // For bundle type, the price covers the main item or we can buy the bundle at promotional rate
      base = product.bundlePrice;
    }
    let total = base;
    if (bundleChecks[0]) total += 45000; // item 2
    if (bundleChecks[1]) total += 39000; // item 3
    setBundleTotal(total);
  }, [bundleChecks, computedPrice, product, purchaseMode]);

  // Simulated live auction countdown
  useEffect(() => {
    if (!product || product.type !== 'auction') return;
    const interval = setInterval(() => {
      const target = new Date(product.auctionDetails?.endTime || '2026-06-25T18:00:00.000Z');
      const now = new Date();
      const difference = target - now;
      if (difference <= 0) {
        setAuctionTimer('Lelang Selesai!');
        setAuctionFinished(true);
        clearInterval(interval);
        return;
      }
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);
      setAuctionTimer(`${days}h ${hours}m ${minutes}m ${seconds}s`);
    }, 1000);
    return () => clearInterval(interval);
  }, [product]);

  // Zoom-on-hover logic
  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.target.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    setZoomPos({ x, y });
    setZoomStyle({
      display: 'block',
      backgroundImage: `url(${currentSku?.image || product.images[activeImgIndex] || product.image})`,
      backgroundPosition: `${x}% ${y}%`
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: 'none' });
  };

  // 360 rotater simulator drag
  const handle360Drag = (e) => {
    const sliderVal = Number(e.target.value);
    setRotationFrame(sliderVal);
  };

  // Simulated AR try-on camera trigger
  const handleArWebcam = () => {
    setWebcamStreaming(true);
    setTimeout(() => {
      alert("📸 Virtual Webcam Siap! Menggunakan teknologi AR filter overlay.");
    }, 500);
  };

  // Dynamic shipping SLA calculation
  const handleCityChange = (city) => {
    setSelectedCity(city);
    if (city === 'Jakarta') {
      setShippingFee(15000);
      setShippingSla('1-2 Hari (Reguler)');
      setCustomDuty(0);
    } else if (city === 'Surabaya') {
      setShippingFee(24000);
      setShippingSla('2-3 Hari (Reguler)');
      setCustomDuty(0);
    } else if (city === 'Medan') {
      setShippingFee(38000);
      setShippingSla('3-4 Hari (Express)');
      setCustomDuty(0);
    } else if (city === 'Singapore') {
      setShippingFee(95000);
      setShippingSla('5-7 Hari (Cross-Border Air)');
      setCustomDuty(18500); // custom import tax
    }
  };

  // Add to cart with synched balances/states
  const handleCart = async () => {
    if (!product) return;
    // Track selected configurations
    const metadata = {
      skuId: currentSku?.id || null,
      color: selectedColor || null,
      size: selectedSize || null,
      mode: purchaseMode,
      customText: product.type === 'custom' ? customText : null,
      rentalDates: product.type === 'rental' ? { start: rentalStart, end: rentalEnd } : null,
      calculatedPrice: computedPrice
    };
    
    // Add to cart slice
    await dispatch(addToCart(product.id));
    dispatch(fetchCart());
    
    // Custom window notification toast
    const newPoints = Number(localStorage.getItem('shopedia_points') || '450') + 15;
    localStorage.setItem('shopedia_points', newPoints.toString());
    window.dispatchEvent(new Event('shopedia_balance_change'));
    
    alert(`🛒 Berhasil dimasukkan ke keranjang!\nConfig: ${JSON.stringify(metadata)}\nKoin Loyalitas bertambah +15 EXP!`);
  };

  // Bidding lelang simulation
  const handlePlaceBid = () => {
    const parsedBid = Number(bidAmount);
    if (isNaN(parsedBid) || parsedBid <= highestBid) {
      alert(`⚠️ Bid minimal harus lebih tinggi dari penawaran tertinggi saat ini: ${formatRupiah(highestBid)}`);
      return;
    }
    
    // Add bid to history local state
    const newBidObj = {
      bidder: user?.name || 'Pembeli Demo',
      amount: parsedBid,
      time: new Date().toISOString()
    };
    
    setHighestBid(parsedBid);
    setBidHistory(curr => [newBidObj, ...curr]);
    setBidAmount('');
    
    // EXP points rewards
    const newPoints = Number(localStorage.getItem('shopedia_points') || '450') + 30;
    localStorage.setItem('shopedia_points', newPoints.toString());
    window.dispatchEvent(new Event('shopedia_balance_change'));
    
    alert(`🎉 Penawaran Anda sebesar ${formatRupiah(parsedBid)} BERHASIL dimasukkan!\nEXP loyalis Anda naik +30!`);
  };

  // Digital Top-up key generator
  const handleDigitalTopup = () => {
    if (!topupNumber.trim()) {
      alert("⚠️ Masukkan nomor Handphone atau ID Game terlebih dahulu!");
      return;
    }
    setDigitalLoading(true);
    setTimeout(() => {
      const generatedToken = "SP-GShells-" + Math.floor(100000 + Math.random() * 900000) + "-KEY";
      setDigitalKey(generatedToken);
      setDigitalLoading(false);
    }, 1500);
  };

  // Promosikan affiliate link
  const handleAffiliatePromotion = async () => {
    if (!user?.affiliateCode) {
      setPromotionInfo('Masuk untuk mendapatkan tautan affiliate promosi.');
      return;
    }
    if (!product) return;
    try {
      const shareUrl = `${window.location.origin}/products/${product.id}?ref=${user.affiliateCode}`;
      await apiFetch('/affiliate/click', {
        method: 'POST',
        body: JSON.stringify({ code: user.affiliateCode, productId: product.id, source: 'product-detail' }),
      });
      await navigator.clipboard.writeText(shareUrl);
      setPromotionInfo(`🎉 Link promosi affiliate disalin: ${shareUrl}`);
    } catch (error) {
      setPromotionInfo('Gagal membuat tautan affiliate. Coba lagi.');
    }
  };

  // Compare products comparison details
  const triggerCompare = () => {
    setCompareDrawerOpen(true);
    // Find first product of similar category to mock compare specs
    apiFetch(`/products?category=${product.category}`)
      .then(res => {
        const other = res.items?.find(p => p.id !== product.id);
        if (other) setCompareProduct(other);
      });
  };

  if (status === 'loading') {
    return (
      <main className="page-panel">
        <div className="skeleton-grid" style={{ padding: '24px' }}>
          <div className="skeleton-item" style={{ height: '350px', width: '100%', borderRadius: '12px', background: '#eee' }}></div>
          <div className="skeleton-item" style={{ height: '40px', width: '60%', margin: '12px 0', background: '#eee' }}></div>
          <div className="skeleton-item" style={{ height: '20px', width: '40%', margin: '6px 0', background: '#eee' }}></div>
        </div>
      </main>
    );
  }

  if (status === 'failed' || !product) {
    return <main className="page-panel">Produk tidak ditemukan atau gagal terhubung ke backend.</main>;
  }

  // Preloaded mock images for 360 degree spin simulation
  const mock360Images = [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=700&q=80'
  ];

  return (
    <main className="page-panel detail-enterprise-room">
      <style>{`
        .detail-enterprise-room {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 24px;
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
        }
        @media(max-width: 900px) {
          .detail-enterprise-room { grid-template-columns: 1fr; }
        }
        .gallery-container {
          background: white;
          padding: 16px;
          border-radius: 16px;
          border: 1px solid rgba(0,0,0,0.06);
          position: relative;
        }
        .zoom-lens-window {
          position: absolute;
          width: 350px;
          height: 350px;
          border: 2px solid #ee4d2d;
          border-radius: 12px;
          background-repeat: no-repeat;
          z-index: 100;
          pointer-events: none;
          box-shadow: 0 8px 30px rgba(0,0,0,0.15);
          background-size: 800px 800px;
        }
        .main-media-box {
          position: relative;
          width: 100%;
          padding-top: 100%;
          border-radius: 12px;
          overflow: hidden;
          background: #fdfdfd;
          cursor: crosshair;
        }
        .main-media-box img {
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%; object-fit: contain;
        }
        .thumb-strip {
          display: flex;
          gap: 10px;
          margin-top: 12px;
          overflow-x: auto;
        }
        .thumb-strip img {
          width: 60px; height: 60px; object-fit: cover; border-radius: 6px;
          cursor: pointer; border: 2px solid transparent;
        }
        .thumb-strip img.active { border-color: #ee4d2d; }
        .details-wrapper {
          background: white;
          padding: 24px;
          border-radius: 16px;
          border: 1px solid rgba(0,0,0,0.06);
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .sku-btn {
          border: 1px solid #ddd;
          background: white;
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 0.85rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        .sku-btn.active {
          border-color: #ee4d2d;
          color: #ee4d2d;
          background: #ffebe9;
          font-weight: 600;
        }
        .spec-box {
          background: #f9fafb;
          border-radius: 12px;
          padding: 16px;
          border: 1px dashed #ddd;
        }
        .sentiment-bar {
          height: 8px; border-radius: 99px; background: #eee; overflow: hidden; display: flex;
        }
        .sentiment-p { background: #10b981; }
        .sentiment-n { background: #6b7280; }
        .sentiment-neg { background: #ef4444; }

        /* Complex interactive widgets */
        .ar-window-mock {
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
          background: #222;
          z-index: 50;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: white;
        }
        .ar-camera-feed {
          position: relative;
          width: 80%; height: 75%;
          background: #111;
          border: 2px solid #ee4d2d;
          border-radius: 12px;
          overflow: hidden;
        }
        .ar-overlay-item {
          position: absolute;
          pointer-events: none;
          transition: all 0.3s;
        }
        .compare-drawer {
          position: fixed;
          bottom: 0; right: 0; width: 450px; height: 100vh;
          background: white; z-index: 200; box-shadow: -10px 0 30px rgba(0,0,0,0.15);
          padding: 24px; display: flex; flex-direction: column; gap: 16px;
          transition: transform 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
        }
      `}</style>

      {/* GALLERY & 360 / AR PREVIEWS */}
      <div className="gallery-container">
        <button className="secondary-button small" type="button" onClick={() => navigate(-1)} style={{ marginBottom: '12px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <ArrowLeft size={14} /> Kembali ke Beranda
        </button>

        {/* 360 rotational panel */}
        {is360Active ? (
          <div className="main-media-box" style={{ background: '#f5f5f7' }}>
            <img 
              src={mock360Images[rotationFrame % mock360Images.length]} 
              alt="360 Rotation" 
              style={{ objectFit: 'contain' }}
            />
            <div style={{ position: 'absolute', bottom: '16px', left: '10%', right: '10%', background: 'rgba(0,0,0,0.7)', padding: '8px 16px', borderRadius: '99px', display: 'flex', alignItems: 'center', gap: '10px', zIndex: 10 }}>
              <RotateCw size={14} color="white" className="spin-anim" />
              <input 
                type="range" 
                min="0" 
                max="10" 
                value={rotationFrame} 
                onChange={handle360Drag} 
                style={{ flex: 1, accentColor: '#ee4d2d' }} 
              />
              <span style={{ color: 'white', fontSize: '0.75rem' }}>Drag Untuk Memutar 360°</span>
            </div>
          </div>
        ) : isArActive ? (
          <div className="ar-window-mock">
            <div className="ar-camera-feed">
              {webcamStreaming ? (
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justify: 'center', position: 'relative' }}>
                  {/* Virtual user avatar placeholder simulating webcam stream */}
                  <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: '#fbcfe8', border: '4px solid white' }}></div>
                  <span style={{ position: 'absolute', top: '10px', left: '10px', background: '#ef4444', padding: '2px 8px', borderRadius: '4px', fontSize: '0.65rem' }}>● LIVE FEED MOCK</span>

                  {/* AR overlay accessories */}
                  {arOverlay === 'glasses' && (
                    <div className="ar-overlay-item" style={{ top: '35%', fontSize: '3rem' }}>🕶️</div>
                  )}
                  {arOverlay === 'cap' && (
                    <div className="ar-overlay-item" style={{ top: '15%', fontSize: '3rem' }}>🧢</div>
                  )}
                  {arOverlay === 'mustache' && (
                    <div className="ar-overlay-item" style={{ top: '48%', fontSize: '2.5rem' }}>🧔</div>
                  )}
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', gap: '12px' }}>
                  <Camera size={40} color="#666" />
                  <button className="primary-button small" onClick={handleArWebcam}>Aktifkan Kamera</button>
                  <span style={{ fontSize: '0.75rem', color: '#999' }}>Memerlukan izin webcam</span>
                </div>
              )}
            </div>
            <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
              <button className={`secondary-button small ${arOverlay === 'glasses' ? 'active' : ''}`} onClick={() => setArOverlay('glasses')}>🕶️ Kacamata</button>
              <button className={`secondary-button small ${arOverlay === 'cap' ? 'active' : ''}`} onClick={() => setArOverlay('cap')}>🧢 Topi</button>
              <button className={`secondary-button small ${arOverlay === 'mustache' ? 'active' : ''}`} onClick={() => setArOverlay('mustache')}>🧔 Brewok</button>
              <button className="ghost-button small text-white" onClick={() => setIsArActive(false)}>Tutup</button>
            </div>
          </div>
        ) : (
          <div 
            className="main-media-box"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <img src={currentSku?.image || product.images[activeImgIndex] || product.image} alt={product.name} />
            
            {/* Custom POD overlay indicator */}
            {product.type === 'custom' && customText && (
              <div style={{
                position: 'absolute',
                top: `${podTextPos.y}%`,
                left: `${podTextPos.x}%`,
                transform: 'translate(-50%, -50%)',
                background: 'rgba(0,0,0,0.8)',
                color: 'white',
                padding: '4px 12px',
                borderRadius: '4px',
                fontWeight: 'bold',
                fontSize: '0.85rem',
                border: '1px solid #ee4d2d',
                pointerEvents: 'none',
                maxWidth: '80%',
                wordBreak: 'break-all'
              }}>
                {customText}
              </div>
            )}
          </div>
        )}

        {/* Thumbnail controllers */}
        <div className="thumb-strip">
          {!is360Active && !isArActive && (product.images || [product.image]).map((img, idx) => (
            <img 
              key={idx} 
              src={img} 
              alt="thumb" 
              className={activeImgIndex === idx ? 'active' : ''} 
              onClick={() => setActiveImgIndex(idx)}
            />
          ))}
        </div>

        {/* Media mode togglers */}
        <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
          <button 
            className={`secondary-button small style={{ flex: 1 }}`} 
            type="button" 
            onClick={() => { setIs360Active(!is360Active); setIsArActive(false); }}
            style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
          >
            <RotateCw size={14} /> View 360°
          </button>
          <button 
            className="secondary-button small" 
            type="button" 
            onClick={() => { setIsArActive(!isArActive); setIs360Active(false); }}
            style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
          >
            <Camera size={14} /> AR Try-on
          </button>
          <button 
            className="secondary-button small" 
            type="button" 
            onClick={() => setQrOpen(true)}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            aria-label="QR Code"
          >
            <QrCode size={14} />
          </button>
        </div>

        {/* Zoom Window Panel on Hover */}
        <div className="zoom-lens-window" style={{ ...zoomStyle, left: '105%', top: '50px' }} />

        {/* AI Sentiment Analysis reviews preview */}
        <div style={{ marginTop: '24px', borderTop: '1px solid #eee', paddingTop: '16px' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#444' }}>💡 Analisis Sentimen AI Ulasan</span>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '6px', fontSize: '0.75rem' }}>
            <span>96% Positif (Sangat Puas)</span>
            <span style={{ background: '#dcfce7', color: '#15803d', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' }}>Genuine Review Cert. 100%</span>
          </div>
          <div className="sentiment-bar" style={{ marginTop: '6px' }}>
            <div className="sentiment-p" style={{ width: '96%' }}></div>
            <div className="sentiment-n" style={{ width: '3%' }}></div>
            <div className="sentiment-neg" style={{ width: '1%' }}></div>
          </div>
        </div>
      </div>

      {/* CORE SPECIFICATIONS & INTERACTION CONFIGURATORS */}
      <div className="details-wrapper">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ background: '#ffebe9', color: '#ee4d2d', padding: '2px 8px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold' }}>
              {product.badge || 'モール Mall'}
            </span>
            {product.type === 'preorder' && (
              <span style={{ background: '#fef3c7', color: '#b45309', padding: '2px 8px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold' }}>
                ⏰ Pre-Order {product.preorderETA} Hari
              </span>
            )}
            {product.type === 'limited' && (
              <span style={{ background: '#ffe4e6', color: '#be123c', padding: '2px 8px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold' }}>
                🔥 Stok Terbatas! Sisa {computedStock} unit
              </span>
            )}
          </div>
          <h1 style={{ fontSize: '1.4rem', margin: '8px 0', color: '#222' }}>{product.name}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.85rem', color: '#666' }}>
            <span style={{ display: 'flex', alignItems: 'center', color: '#ffb900' }}>
              <Star size={14} fill="#ffb900" /> {product.rating} (Rating)
            </span>
            <span>|</span>
            <span>{Number(product.sold || 0).toLocaleString('id-ID')} Terjual</span>
            <span>|</span>
            <span>📍 {product.location}</span>
          </div>
        </div>

        {/* Pricing Segment with Stacked discount rules */}
        <div style={{ background: '#fafafa', padding: '16px', borderRadius: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
            <strong style={{ fontSize: '1.8rem', color: '#ee4d2d' }}>
              {formatRupiah(purchaseMode === 'subscription' ? computedPrice * 0.9 : computedPrice)}
            </strong>
            {product.oldPrice ? (
              <span style={{ textDecoration: 'line-through', color: '#999', fontSize: '0.95rem' }}>
                {formatRupiah(product.oldPrice)}
              </span>
            ) : null}
            {purchaseMode === 'subscription' && (
              <span style={{ background: '#dcfce7', color: '#15803d', fontSize: '0.75rem', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' }}>
                Langganan Save 10%
              </span>
            )}
          </div>
          <p style={{ fontSize: '0.75rem', color: '#ee4d2d', marginTop: '6px', fontWeight: '600' }}>
            🪙 Bisa bayar pakai Koin & hemat ekstra hingga 25% dengan ShopeePay!
          </p>
        </div>

        {/* Multi-SKU Variant Grids */}
        {product.type === 'multisku' && product.skus && (
          <div className="spec-box" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <strong>Variasi Produk SKU</strong>
            <div>
              <span style={{ fontSize: '0.8rem', color: '#666', display: 'block', marginBottom: '6px' }}>Warna:</span>
              <div style={{ display: 'flex', gap: '8px' }}>
                {Array.from(new Set(product.skus.map(s => s.color))).map(c => (
                  <button 
                    key={c} 
                    className={`sku-btn ${selectedColor === c ? 'active' : ''}`}
                    onClick={() => setSelectedColor(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: '#666', display: 'block', marginBottom: '6px' }}>Ukuran:</span>
              <div style={{ display: 'flex', gap: '8px' }}>
                {Array.from(new Set(product.skus.map(s => s.size))).map(sz => (
                  <button 
                    key={sz} 
                    className={`sku-btn ${selectedSize === sz ? 'active' : ''}`}
                    onClick={() => setSelectedSize(sz)}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SUBSCRIPTION SETTINGS */}
        {product.type === 'subscription' && product.subscriptionTerms && (
          <div className="spec-box" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontWeight: 'bold', fontSize: '0.85rem' }}>🔄 Penawaran Langganan Merchant</span>
            <div style={{ display: 'flex', gap: '12px' }}>
              <label style={{ flex: 1, padding: '10px', border: '1px solid #ddd', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input 
                  type="radio" 
                  name="purchaseMode" 
                  checked={purchaseMode === 'once'} 
                  onChange={() => setPurchaseMode('once')} 
                />
                <div>
                  <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600' }}>Sekali Beli</span>
                  <span style={{ fontSize: '0.75rem', color: '#777' }}>Harga Normal</span>
                </div>
              </label>
              <label style={{ flex: 1, padding: '10px', border: '1px solid #10b981', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', background: '#f0fdf4' }}>
                <input 
                  type="radio" 
                  name="purchaseMode" 
                  checked={purchaseMode === 'subscription'} 
                  onChange={() => setPurchaseMode('subscription')} 
                />
                <div>
                  <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#15803d' }}>Langganan Bulanan</span>
                  <span style={{ fontSize: '0.75rem', color: '#15803d' }}>Hemat 10% (Tiap Bulan)</span>
                </div>
              </label>
            </div>
            <p style={{ fontSize: '0.75rem', color: '#555' }}>
              💡 {product.subscriptionTerms.description}
            </p>
          </div>
        )}

        {/* CUSTOM PRINT-ON-DEMAND EDITOR */}
        {product.type === 'custom' && product.customFields && (
          <div className="spec-box">
            <strong>🎨 Custom POD Studio</strong>
            <span style={{ fontSize: '0.75rem', color: '#666', display: 'block', margin: '4px 0 10px 0' }}>
              Teks yang Anda masukkan akan langsung dicetak pada produk ini!
            </span>
            <input 
              type="text" 
              placeholder={product.customFields.placeholder} 
              value={customText} 
              onChange={(e) => setCustomText(e.target.value)} 
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '0.85rem' }} 
            />
            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: '0.7rem', color: '#666' }}>Posisi X: {podTextPos.x}%</span>
                <input type="range" min="10" max="90" value={podTextPos.x} onChange={(e) => setPodTextPos(p => ({ ...p, x: Number(e.target.value) }))} style={{ width: '100%', accentColor: '#ee4d2d' }} />
              </div>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: '0.7rem', color: '#666' }}>Posisi Y: {podTextPos.y}%</span>
                <input type="range" min="10" max="90" value={podTextPos.y} onChange={(e) => setPodTextPos(p => ({ ...p, y: Number(e.target.value) }))} style={{ width: '100%', accentColor: '#ee4d2d' }} />
              </div>
            </div>
          </div>
        )}

        {/* DIGITAL / VIRTUAL TOP-UP WIDGET */}
        {product.type === 'digital' && product.digitalData && (
          <div className="spec-box">
            <strong>⚡ Instan Top-Up Digital</strong>
            <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
              <input 
                type="text" 
                placeholder="Masukkan No Handphone / Akun ID Game..." 
                value={topupNumber} 
                onChange={(e) => setTopupNumber(e.target.value)} 
                style={{ flex: 1, padding: '10px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '0.85rem' }} 
              />
              <button className="primary-button small" onClick={handleDigitalTopup} disabled={digitalLoading}>
                {digitalLoading ? <RefreshCw className="spin-anim" size={14} /> : 'Kirim Kode'}
              </button>
            </div>
            {digitalKey && (
              <div style={{ background: '#dcfce7', border: '1px solid #15803d', padding: '12px', borderRadius: '8px', marginTop: '10px', fontSize: '0.8rem', color: '#15803d' }}>
                <CheckCircle2 size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
                Pembayaran Sukses! Token Voucher Game: <strong>{digitalKey}</strong>
              </div>
            )}
            <p style={{ fontSize: '0.75rem', color: '#777', marginTop: '8px' }}>
              ℹ️ {product.digitalData.instructions}
            </p>
          </div>
        )}

        {/* LIVE AUCTION SYSTEM */}
        {product.type === 'auction' && product.auctionDetails && (
          <div className="spec-box" style={{ background: '#ffebe9', borderColor: '#fecdd3' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ color: '#be123c' }}>🔨 Lelang Terbuka Aktif</strong>
              <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#be123c', background: 'white', padding: '2px 8px', borderRadius: '4px' }}>
                Timer: {auctionTimer}
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', margin: '14px 0' }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: '#666', display: 'block' }}>Penawaran Tertinggi:</span>
                <strong style={{ fontSize: '1.25rem', color: '#ee4d2d' }}>{formatRupiah(highestBid)}</strong>
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', color: '#666', display: 'block' }}>Total Bid Masuk:</span>
                <strong style={{ fontSize: '1.25rem', color: '#222' }}>{bidHistory.length} Kali</strong>
              </div>
            </div>
            {!auctionFinished && (
              <div style={{ display: 'flex', gap: '8px' }}>
                <input 
                  type="number" 
                  placeholder={`Min Bid: ${formatRupiah(highestBid + 50000)}`} 
                  value={bidAmount} 
                  onChange={(e) => setBidAmount(e.target.value)} 
                  style={{ flex: 1, padding: '10px', borderRadius: '6px', border: '1px solid #fecdd3', fontSize: '0.85rem' }} 
                />
                <button className="primary-button" onClick={handlePlaceBid}>Ajukan Bid</button>
              </div>
            )}
            
            {/* Bid Logs */}
            <div style={{ marginTop: '12px', borderTop: '1px dashed #fca5a5', paddingTop: '8px' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>Riwayat Aktivitas Penawaran:</span>
              <div style={{ maxHeight: '100px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {bidHistory.map((bh, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: idx === 0 ? '#ee4d2d' : '#555', fontWeight: idx === 0 ? 'bold' : 'normal' }}>
                    <span>👤 {bh.bidder}</span>
                    <span>{formatRupiah(bh.amount)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* RENTAL CALENDAR BOOKING */}
        {product.type === 'rental' && product.rentalDetails && (
          <div className="spec-box">
            <strong>📅 Kalender Sewa Online</strong>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '10px' }}>
              <div>
                <span style={{ fontSize: '0.7rem', color: '#666' }}>Tanggal Mulai:</span>
                <input type="date" value={rentalStart} onChange={(e) => setRentalStart(e.target.value)} style={{ width: '100%', padding: '6px', borderRadius: '4px', border: '1px solid #ddd' }} />
              </div>
              <div>
                <span style={{ fontSize: '0.7rem', color: '#666' }}>Tanggal Akhir:</span>
                <input type="date" value={rentalEnd} onChange={(e) => setRentalEnd(e.target.value)} style={{ width: '100%', padding: '6px', borderRadius: '4px', border: '1px solid #ddd' }} />
              </div>
            </div>
            {rentalDuration > 0 && (
              <div style={{ marginTop: '12px', background: '#f3f4f6', padding: '10px', borderRadius: '6px', fontSize: '0.8rem' }}>
                <p>Durasi: <strong>{rentalDuration} Hari</strong></p>
                <p>Total Sewa (+Deposit Rp150.000): <strong style={{ color: '#ee4d2d' }}>{formatRupiah(rentalCost)}</strong></p>
              </div>
            )}
          </div>
        )}

        {/* DELIVERY SLA CALCULATOR */}
        <div className="spec-box" style={{ background: '#f8fafc', borderColor: '#cbd5e1' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 'bold', fontSize: '0.85rem', color: '#1e293b' }}>
            <Truck size={15} /> Estimasi Ongkir & SLA Layanan
          </div>
          <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
            <span style={{ fontSize: '0.8rem', color: '#666', alignSelf: 'center' }}>Tujuan Kota:</span>
            <select value={selectedCity} onChange={(e) => handleCityChange(e.target.value)} style={{ flex: 1, padding: '6px', borderRadius: '4px', border: '1px solid #cbd5e1' }}>
              <option value="Jakarta">Jakarta Barat (Lokal)</option>
              <option value="Surabaya">Surabaya (Jawa Timur)</option>
              <option value="Medan">Medan (Sumatera Utara)</option>
              <option value="Singapore">Singapore (Cross-Border Internasional)</option>
            </select>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '10px', fontSize: '0.75rem', color: '#475569' }}>
            <div>
              <span>Biaya Kirim:</span>
              <strong style={{ display: 'block', fontSize: '0.85rem', color: '#ee4d2d' }}>{formatRupiah(shippingFee)}</strong>
            </div>
            <div>
              <span>SLA Pengiriman:</span>
              <strong style={{ display: 'block', fontSize: '0.85rem' }}>{shippingSla}</strong>
            </div>
          </div>
          {customDuty > 0 && (
            <div style={{ background: '#f1f5f9', borderLeft: '3px solid #64748b', padding: '6px', marginTop: '6px', fontSize: '0.7rem', color: '#475569' }}>
              ⚠️ Biaya impor & pajak ekspor bea cukai: <strong>{formatRupiah(customDuty)}</strong> sudah otomatis masuk kalkulator tagihan.
            </div>
          )}
        </div>

        {/* FREQUENTLY BOUGHT TOGETHER / UPSELL */}
        <div className="spec-box">
          <strong>🛍️ Sering Dibeli Bersama (Bundling Diskon)</strong>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input type="checkbox" checked disabled />
              <img src={product.image} alt="main" style={{ width: '40px', height: '40px', borderRadius: '4px', objectFit: 'cover' }} />
              <div style={{ flex: 1 }}>
                <span style={{ display: 'block', fontSize: '0.75rem', fontWeight: 'bold' }}>Produk Ini</span>
                <span style={{ fontSize: '0.7rem', color: '#ee4d2d' }}>{formatRupiah(computedPrice)}</span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input type="checkbox" checked={bundleChecks[0]} onChange={(e) => setBundleChecks(c => [e.target.checked, c[1]])} />
              <img src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=200&q=80" alt="acc1" style={{ width: '40px', height: '40px', borderRadius: '4px', objectFit: 'cover' }} />
              <div style={{ flex: 1 }}>
                <span style={{ display: 'block', fontSize: '0.75rem', fontWeight: 'bold' }}>Premium Facial Hydrating Wash</span>
                <span style={{ fontSize: '0.7rem', color: '#666' }}>Rp45.000</span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input type="checkbox" checked={bundleChecks[1]} onChange={(e) => setBundleChecks(c => [c[0], e.target.checked])} />
              <img src="https://images.unsplash.com/photo-1608248597481-496100c8c836?auto=format&fit=crop&w=200&q=80" alt="acc2" style={{ width: '40px', height: '40px', borderRadius: '4px', objectFit: 'cover' }} />
              <div style={{ flex: 1 }}>
                <span style={{ display: 'block', fontSize: '0.75rem', fontWeight: 'bold' }}>Glowing Face Toner Mist 100ml</span>
                <span style={{ fontSize: '0.7rem', color: '#666' }}>Rp39.000</span>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px', borderTop: '1px solid #eee', paddingTop: '8px' }}>
            <div>
              <span style={{ fontSize: '0.75rem', color: '#666' }}>Total 3 item:</span>
              <strong style={{ display: 'block', fontSize: '1rem', color: '#ee4d2d' }}>{formatRupiah(bundleTotal)}</strong>
            </div>
            <button className="primary-button small" onClick={handleCart}>Beli Bundling</button>
          </div>
        </div>

        {/* PRIMARY CHECKOUT & WISH ACTION TRIGGER */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: '10px' }}>
          <button className="primary-button" onClick={handleCart} style={{ fontSize: '1rem', padding: '12px 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <ShoppingCart size={18} /> Tambah ke Keranjang
          </button>
          
          <button className="secondary-button" onClick={() => toggleWishlist(product)} style={{ padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }} aria-label="Favorite">
            <Heart size={18} fill={ids.has(product.id) ? '#ee4d2d' : 'none'} color={ids.has(product.id) ? '#ee4d2d' : '#888'} />
          </button>

          <button className="secondary-button" onClick={triggerCompare} style={{ padding: '12px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Layers3 size={18} /> Bandingkan
          </button>
        </div>

        {/* Affiliate promoter bar */}
        <div style={{ borderTop: '1px solid #eee', paddingTop: '12px' }}>
          <button className="secondary-button small" onClick={handleAffiliatePromotion} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
            <Share2 size={14} /> Dapatkan Komisi Affiliate Dengan Promosi
          </button>
          {promotionInfo && (
            <p style={{ fontSize: '0.75rem', color: '#047857', background: '#ecfdf5', padding: '8px', borderRadius: '6px', marginTop: '8px', border: '1px solid #a7f3d0' }}>
              {promotionInfo}
            </p>
          )}
        </div>
      </div>

      {/* DETAILED SPEC COMPARE SIDE DRAWER */}
      {compareDrawerOpen && (
        <div className="compare-drawer" style={{ transform: compareDrawerOpen ? 'translateX(0)' : 'translateX(100%)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', paddingBottom: '12px' }}>
            <strong style={{ fontSize: '1.1rem' }}>⚖️ Bandingkan Produk</strong>
            <button className="ghost-button small" onClick={() => setCompareDrawerOpen(false)}>Tutup</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', textAlign: 'center', overflowY: 'auto' }}>
            {/* Main product column */}
            <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px' }}>
              <img src={product.image} alt="main" style={{ width: '60px', height: '60px', borderRadius: '4px', objectFit: 'cover', margin: '0 auto 8px auto' }} />
              <span style={{ fontSize: '0.75rem', fontWeight: 'bold', display: 'block', height: '2.4rem', overflow: 'hidden' }}>{product.name}</span>
              <strong style={{ color: '#ee4d2d', display: 'block', margin: '6px 0', fontSize: '0.85rem' }}>{formatRupiah(computedPrice)}</strong>
              <div style={{ borderTop: '1px solid #e2e8f0', marginTop: '10px', paddingTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.75rem' }}>
                <p>⭐ {product.rating} Rating</p>
                <p>📦 {computedStock} Stok</p>
                <p>📍 {product.location}</p>
                <p>📝 {product.category}</p>
              </div>
            </div>
            {/* Compare product column */}
            {compareProduct ? (
              <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px' }}>
                <img src={compareProduct.image} alt="other" style={{ width: '60px', height: '60px', borderRadius: '4px', objectFit: 'cover', margin: '0 auto 8px auto' }} />
                <span style={{ fontSize: '0.75rem', fontWeight: 'bold', display: 'block', height: '2.4rem', overflow: 'hidden' }}>{compareProduct.name}</span>
                <strong style={{ color: '#ee4d2d', display: 'block', margin: '6px 0', fontSize: '0.85rem' }}>{formatRupiah(compareProduct.price)}</strong>
                <div style={{ borderTop: '1px solid #e2e8f0', marginTop: '10px', paddingTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.75rem' }}>
                  <p>⭐ {compareProduct.rating} Rating</p>
                  <p>📦 {compareProduct.stock} Stok</p>
                  <p>📍 {compareProduct.location}</p>
                  <p>📝 {compareProduct.category}</p>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justify: 'center', color: '#999', fontSize: '0.75rem' }}>
                Mencari produk pembanding...
              </div>
            )}
          </div>
        </div>
      )}

      {/* QR & BARCODE MODAL */}
      {qrOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: 'white', padding: '24px', borderRadius: '16px', maxWidth: '350px', textAlign: 'center', position: 'relative' }}>
            <strong style={{ fontSize: '1.1rem', display: 'block', marginBottom: '8px' }}>🏷️ Scan Barcode SKU</strong>
            <p style={{ fontSize: '0.75rem', color: '#666', marginBottom: '16px' }}>Scan barcode/QR di bawah pada kasir scanner gudang untuk pencarian stok instan.</p>
            
            {/* Interactive Barcode SVG Generator */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
              <svg width="200" height="80">
                <rect width="200" height="80" fill="#f8fafc" rx="6" />
                {/* Barcode lines */}
                <rect x="20" y="15" width="4" height="40" fill="#222" />
                <rect x="28" y="15" width="2" height="40" fill="#222" />
                <rect x="34" y="15" width="6" height="40" fill="#222" />
                <rect x="44" y="15" width="2" height="40" fill="#222" />
                <rect x="52" y="15" width="8" height="40" fill="#222" />
                <rect x="64" y="15" width="4" height="40" fill="#222" />
                <rect x="74" y="15" width="2" height="40" fill="#222" />
                <rect x="80" y="15" width="6" height="40" fill="#222" />
                <rect x="90" y="15" width="4" height="40" fill="#222" />
                <rect x="100" y="15" width="2" height="40" fill="#222" />
                <rect x="108" y="15" width="8" height="40" fill="#222" />
                <rect x="120" y="15" width="4" height="40" fill="#222" />
                <rect x="128" y="15" width="2" height="40" fill="#222" />
                <rect x="134" y="15" width="6" height="40" fill="#222" />
                <rect x="144" y="15" width="2" height="40" fill="#222" />
                <rect x="152" y="15" width="8" height="40" fill="#222" />
                <rect x="164" y="15" width="4" height="40" fill="#222" />
                <rect x="174" y="15" width="2" height="40" fill="#222" />
                
                {/* Barcode code */}
                <text x="100" y="70" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="bold" fill="#444">
                  {currentSku?.id || `sku_prod_${product.id}`}
                </text>
              </svg>
            </div>
            
            <button className="primary-button small" style={{ width: '100%' }} onClick={() => alert("⬇️ Mengunduh file label cetak barcode PNG...")}>
              Download Label Cetak
            </button>
            <button className="ghost-button small" style={{ width: '100%', marginTop: '8px' }} onClick={() => setQrOpen(false)}>Tutup</button>
          </div>
        </div>
      )}
    </main>
  );
}
