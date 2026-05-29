import { useState, useEffect } from 'react';
import { Send, Heart, Gift, ShoppingCart, UserCheck, Play, Smile, Volume2 } from 'lucide-react';

export function LivePage() {
  const [messages, setMessages] = useState([
    { id: 1, text: 'Keren banget bajunya kak! 😍', author: 'Amanda Cantika', time: '1m' },
    { id: 2, text: 'Ada voucher cashback extra ga hari ini?', author: 'Budi Santoso', time: '2m' },
    { id: 3, text: 'Ready kacamata AR nya kak?', author: 'Rian Tech', time: '3m' },
  ]);
  const [draft, setDraft] = useState('');
  const [viewerCount, setViewerCount] = useState(1280);
  const [likeCount, setLikeCount] = useState(4820);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [floatingHearts, setFloatingHearts] = useState([]);
  const [activeAlert, setActiveAlert] = useState('');
  const [selectedGift, setSelectedGift] = useState(null);

  // Sync state loaded from local storage
  const [coins, setCoins] = useState(() => Number(localStorage.getItem('shopedia_coins') || '1000'));
  const [shopeePay, setShopeePay] = useState(() => Number(localStorage.getItem('shopedia_shopeepay') || '500000'));

  // Listen to balance updates
  useEffect(() => {
    const handleBalanceChange = () => {
      setCoins(Number(localStorage.getItem('shopedia_coins') || '1000'));
      setShopeePay(Number(localStorage.getItem('shopedia_shopeepay') || '500000'));
    };
    window.addEventListener('shopedia_balance_change', handleBalanceChange);
    return () => window.removeEventListener('shopedia_balance_change', handleBalanceChange);
  }, []);

  const updateGlobalBalances = (newCoins, newShopeePay) => {
    if (newCoins !== undefined) {
      localStorage.setItem('shopedia_coins', newCoins.toString());
      setCoins(newCoins);
    }
    if (newShopeePay !== undefined) {
      localStorage.setItem('shopedia_shopeepay', newShopeePay.toString());
      setShopeePay(newShopeePay);
    }
    window.dispatchEvent(new Event('shopedia_balance_change'));
  };

  // Simulate viewer joining and commenting
  useEffect(() => {
    const viewerTimer = setInterval(() => {
      setViewerCount(curr => curr + Math.floor(Math.random() * 5) - 2);
    }, 3000);

    const names = ['Andi', 'Siti', 'Dewi', 'Joko', 'Fajar', 'Siska', 'Rian', 'Lina'];
    const textComments = [
      'Gokil harganya miring bgt!',
      'Udah checkout ya min mantap',
      'Sepatu casual ready warna apa aja kak?',
      'Bisa COD ga kak daerah Bandung?',
      'Review serum whitening nya dong kak',
      'Coins shopee nya bisa kepake semua ya?',
    ];

    const commentTimer = setInterval(() => {
      const randomName = names[Math.floor(Math.random() * names.length)];
      const randomText = textComments[Math.floor(Math.random() * textComments.length)];
      setMessages(current => [
        ...current,
        { id: Date.now(), text: randomText, author: randomName, time: 'Baru saja' }
      ]);
    }, 5000);

    return () => {
      clearInterval(viewerTimer);
      clearInterval(commentTimer);
    };
  }, []);

  const sendMessage = (event) => {
    event.preventDefault();
    if (!draft.trim()) return;

    setMessages((current) => [
      ...current,
      { id: Date.now(), text: draft, author: 'Anda (Gold Member)', time: 'Baru saja' },
    ]);
    setDraft('');
  };

  // Flying hearts reaction generator
  const triggerHeartReaction = () => {
    setLikeCount(curr => curr + 1);
    const id = Date.now() + Math.random();
    const randomLeft = Math.floor(Math.random() * 120) + 10;
    const randomColor = `hsl(${Math.floor(Math.random() * 360)}, 100%, 60%)`;
    setFloatingHearts(prev => [...prev, { id, left: randomLeft, color: randomColor }]);

    setTimeout(() => {
      setFloatingHearts(prev => prev.filter(heart => heart.id !== id));
    }, 2000);
  };

  // Simulated gifts sender
  const sendGiftToHost = (giftType, price) => {
    if (shopeePay < price) {
      alert('Saldo ShopeePay tidak mencukupi untuk membeli gift ini!');
      return;
    }

    const newPay = shopeePay - price;
    updateGlobalBalances(undefined, newPay);

    let alertMsg = '';
    if (giftType === 'rose') {
      alertMsg = '🌹 Anda mengirim Mawar Indah ke Host!';
    } else if (giftType === 'crown') {
      alertMsg = '👑 Anda menyematkan Mahkota Emas ke Host!';
    } else if (giftType === 'car') {
      alertMsg = '🏎️ ANDA MENGIRIM SPORTER MOBIL BALAP BALAP! (Visual Alert)';
    }

    setActiveAlert(alertMsg);
    setMessages(current => [
      ...current,
      { id: Date.now(), text: alertMsg, author: 'SISTEM', time: 'Baru saja' }
    ]);

    setTimeout(() => {
      setActiveAlert('');
    }, 4000);
  };

  // Instant Stream Checkout purchase
  const handleInstantBuy = () => {
    const cost = 129000;
    const coinDiscount = coins >= 1000 ? 1000 : 0; // maximum 1000 coins discount
    const finalPrice = cost - coinDiscount;

    if (shopeePay < finalPrice) {
      alert('Saldo ShopeePay tidak cukup untuk checkout instan!');
      return;
    }

    const nextPay = shopeePay - finalPrice;
    const nextCoins = coins - coinDiscount;

    updateGlobalBalances(nextCoins, nextPay);
    setShowCheckoutModal(false);

    const successMsg = `🛒 Anda baru saja CHECKOUT INSTAN Sneakers Casual seharga Rp${finalPrice.toLocaleString('id-ID')} via Live Commerce!`;
    setActiveAlert(successMsg);
    setMessages(current => [
      ...current,
      { id: Date.now(), text: `🎉 CHECKOUT LIVE SUKSES! Membeli Sneakers seharga Rp${finalPrice.toLocaleString('id-ID')}`, author: 'Anda', time: 'Baru saja' }
    ]);

    setTimeout(() => {
      setActiveAlert('');
    }, 5000);
  };

  return (
    <main className="page-panel livestream-suite" style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 0' }}>
      
      {/* Dynamic CSS Styling Injector */}
      <style>{`
        .livestream-suite {
          font-family: 'Outfit', 'Inter', sans-serif;
        }
        .live-stage-grid {
          display: grid;
          grid-template-columns: 1fr 360px;
          gap: 20px;
        }
        @media (max-width: 980px) {
          .live-stage-grid {
            grid-template-columns: 1fr;
          }
        }
        .video-broadcaster {
          border-radius: 20px;
          overflow: hidden;
          background: #000;
          height: 600px;
          position: relative;
          box-shadow: 0 12px 36px rgba(0,0,0,0.15);
          border: 4px solid var(--line);
        }
        .video-stream-bg {
          width: 100%;
          height: 100%;
          object-fit: cover;
          background: url('https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80') center/cover;
          filter: brightness(0.85);
        }
        .stream-controls-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 24px;
          z-index: 5;
          color: #fff;
        }
        .heart-float {
          position: absolute;
          bottom: 120px;
          font-size: 24px;
          animation: floatUp 2s forwards ease-out;
          opacity: 0.9;
        }
        @keyframes floatUp {
          0% {
            transform: translateY(0) scale(1) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(-240px) scale(1.4) rotate(20deg);
            opacity: 0;
          }
        }
        .gift-alert-banner {
          position: absolute;
          top: 80px;
          left: 5%;
          width: 90%;
          background: linear-gradient(90deg, #ee4d2d, #ff7a45);
          padding: 10px 16px;
          border-radius: 8px;
          color: #fff;
          font-weight: bold;
          text-align: center;
          box-shadow: 0 4px 15px rgba(0,0,0,0.2);
          animation: slideDownIn 0.5s ease-out;
        }
        @keyframes slideDownIn {
          from { transform: translateY(-20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .instant-product-card {
          display: flex;
          background: #fff;
          color: #000;
          padding: 10px;
          border-radius: 12px;
          align-items: center;
          gap: 12px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.15);
          width: 320px;
          position: absolute;
          bottom: 24px;
          left: 24px;
          border-left: 5px solid var(--brand);
        }
      `}</style>

      {/* Floating alert banners */}
      {activeAlert && (
        <div className="gift-alert-banner">
          📢 {activeAlert}
        </div>
      )}

      {/* Synchronized Header balances */}
      <section className="panel" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', alignItems: 'center', borderRadius: '16px', marginBottom: '16px' }}>
        <div>
          <span className="eyebrow" style={{ color: 'var(--brand)' }}>🔴 LIVE SHOPPING SIMULATOR</span>
          <h1 style={{ margin: 0, fontSize: '24px' }}>Beauty Flash Live Show</h1>
        </div>
        <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
          <span style={{ fontSize: '13px', color: 'var(--muted)' }}>Saldo Terintegrasi:</span>
          <span style={{ background: 'rgba(238, 77, 45, 0.08)', padding: '6px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' }}>
            🪙 {coins.toLocaleString('id-ID')} Koin
          </span>
          <span style={{ background: 'rgba(16, 185, 129, 0.08)', padding: '6px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' }}>
            💳 ShopeePay: Rp{shopeePay.toLocaleString('id-ID')}
          </span>
        </div>
      </section>

      <div className="live-stage-grid">
        
        {/* Left Broadcaster Window */}
        <div className="video-broadcaster">
          <div className="video-stream-bg" />
          
          {/* Floating Hearts Reaction Canvas Overlay */}
          {floatingHearts.map(heart => (
            <div 
              key={heart.id} 
              className="heart-float"
              style={{ left: `${heart.left}%`, color: heart.color }}
            >
              ❤️
            </div>
          ))}

          {/* Controls overlay */}
          <div className="stream-controls-overlay">
            
            {/* Header info */}
            <div style={{ display: 'flex', justify: 'space-between', width: '100%', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <span style={{ background: '#ee4d2d', padding: '4px 8px', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold' }}>LIVE</span>
                <span style={{ background: 'rgba(0,0,0,0.6)', padding: '4px 8px', borderRadius: '6px', fontSize: '12px' }}>👁️ {viewerCount.toLocaleString('id-ID')} Penonton</span>
              </div>
              <div style={{ background: 'rgba(0,0,0,0.6)', padding: '4px 8px', borderRadius: '6px', fontSize: '12px' }}>
                ⭐ {likeCount.toLocaleString('id-ID')} Likes
              </div>
            </div>

            {/* Instant checkout item overlay */}
            <div className="instant-product-card">
              <img 
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=80&q=80" 
                style={{ width: '50px', height: '50px', borderRadius: '8px', objectFit: 'cover' }} 
                alt=""
              />
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: '10px', color: 'var(--brand)', fontWeight: 'bold', display: 'block' }}>🔥 LIVE PROMO</span>
                <strong style={{ fontSize: '12px', display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '140px' }}>
                  Sneakers Casual Lightweight
                </strong>
                <strong style={{ fontSize: '13px', color: 'red' }}>Rp129.000</strong>
              </div>
              <button 
                type="button" 
                onClick={() => setShowCheckoutModal(true)}
                className="primary-button small" 
                style={{ padding: '6px 12px', fontSize: '12px' }}
              >
                Checkout
              </button>
            </div>

            {/* Right side floating controls */}
            <div style={{ position: 'absolute', right: '20px', bottom: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <button 
                type="button"
                onClick={triggerHeartReaction}
                style={{ border: 0, width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(238, 77, 45, 0.9)', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <Heart size={24} fill="#fff" />
              </button>
            </div>

          </div>
        </div>

        {/* Right Chat Column */}
        <aside className="live-chat" style={{ display: 'flex', flexDirection: 'column', height: '600px', padding: '20px', borderRadius: '20px' }}>
          <h2 style={{ fontSize: '18px', margin: '0 0 14px' }}>Live Chat Realtime</h2>
          
          <div className="chat-list" style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px', padding: '10px', background: 'var(--bg)', borderRadius: '12px' }}>
            {messages.map((message) => (
              <div key={message.id} className="chat-item" style={{ padding: '6px 10px', borderRadius: '8px', background: message.author === 'SISTEM' ? 'rgba(238, 77, 45, 0.08)' : 'var(--panel)', border: message.author === 'Anda (Gold Member)' ? '1px solid var(--brand)' : '1px solid var(--line)' }}>
                <strong style={{ fontSize: '11px', display: 'block', color: message.author === 'SISTEM' ? 'red' : 'var(--brand)' }}>{message.author}</strong>
                <span style={{ fontSize: '12px', display: 'block', marginTop: '2px', color: 'var(--text)' }}>{message.text}</span>
              </div>
            ))}
          </div>

          {/* Virtual Gift sending buttons */}
          <div style={{ borderTop: '1px solid var(--line)', paddingTop: '12px', marginTop: '12px' }}>
            <span style={{ fontSize: '11px', color: 'var(--muted)', display: 'block', marginBottom: '8px' }}>🎁 Kirim Gift ke Streamer:</span>
            <div style={{ display: 'flex', gap: '6px' }}>
              <button 
                type="button" 
                onClick={() => sendGiftToHost('rose', 1000)}
                style={{ flex: 1, padding: '8px', fontSize: '11px', background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: '8px', cursor: 'pointer', textAlign: 'center' }}
              >
                🌹 Mawar<br/><span style={{ color: 'var(--brand)' }}>Rp1.000</span>
              </button>
              <button 
                type="button" 
                onClick={() => sendGiftToHost('crown', 20000)}
                style={{ flex: 1, padding: '8px', fontSize: '11px', background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: '8px', cursor: 'pointer', textAlign: 'center' }}
              >
                👑 Crown<br/><span style={{ color: 'var(--brand)' }}>Rp20.000</span>
              </button>
              <button 
                type="button" 
                onClick={() => sendGiftToHost('car', 100000)}
                style={{ flex: 1, padding: '8px', fontSize: '11px', background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: '8px', cursor: 'pointer', textAlign: 'center' }}
              >
                🏎️ Mobil<br/><span style={{ color: 'var(--brand)' }}>Rp100.000</span>
              </button>
            </div>
          </div>

          <form className="chat-form" onSubmit={sendMessage} style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
            <input
              placeholder="Tulis komentar..."
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              style={{ flex: 1, padding: '10px', border: '1px solid var(--line)', borderRadius: '8px' }}
            />
            <button type="submit" className="primary-button" style={{ padding: '0 14px' }}>
              <Send size={16} />
            </button>
          </form>
        </aside>

      </div>

      {/* Realtime Stream Checkout Modal */}
      {showCheckoutModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: '20px', padding: '24px', width: '360px', boxShadow: '0 12px 40px rgba(0,0,0,0.3)', animation: 'slideDownIn 0.3s ease-out' }}>
            <h3 style={{ margin: '0 0 14px' }}>Checkout Instan Streaming</h3>
            
            <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
              <img 
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=120&q=80" 
                style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }}
                alt=""
              />
              <div>
                <strong>Sneakers Casual Lightweight</strong>
                <span style={{ display: 'block', fontSize: '14px', color: 'red', fontWeight: 'bold', marginTop: '4px' }}>Rp129.000</span>
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', padding: '12px 0', margin: '14px 0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyBetween: 'space-between', fontSize: '13px', justifyContent: 'space-between' }}>
                <span>Metode Pembayaran:</span>
                <strong style={{ color: '#10b981' }}>💳 ShopeePay</strong>
              </div>
              <div style={{ display: 'flex', justifyBetween: 'space-between', fontSize: '13px', justifyContent: 'space-between' }}>
                <span>Potongan Koin (Max 1000):</span>
                <strong>-Rp{coins >= 1000 ? '1.000' : '0'}</strong>
              </div>
              <div style={{ display: 'flex', justifyBetween: 'space-between', fontSize: '14px', fontWeight: 'bold', justifyContent: 'space-between', paddingTop: '4px' }}>
                <span>Total Bayar:</span>
                <span style={{ color: 'var(--brand)' }}>Rp{(129000 - (coins >= 1000 ? 1000 : 0)).toLocaleString('id-ID')}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button 
                type="button" 
                className="primary-button full" 
                onClick={handleInstantBuy}
              >
                Bayar Sekarang
              </button>
              <button 
                type="button" 
                className="secondary-button" 
                onClick={() => setShowCheckoutModal(false)}
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}

    </main>
  );
}
