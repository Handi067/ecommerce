import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { checkout, fetchCart, removeItem } from '../features/cart/cartSlice';
import { apiFetch, formatRupiah } from '../lib/api';
import { Wallet, Coins, CheckCircle, ArrowRight, ShieldCheck, Ticket, Truck } from 'lucide-react';

export function CheckoutPage() {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);
  const [vouchers, setVouchers] = useState([]);
  const [voucherCode, setVoucherCode] = useState(() => localStorage.getItem('shopedia_selected_voucher') || '');
  const [voucherMessage, setVoucherMessage] = useState(null);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [provider, setProvider] = useState('qris');

  // Enterprise Balances Synced from LocalStorage
  const [coins, setCoins] = useState(() => Number(localStorage.getItem('shopedia_coins') || '1000'));
  const [shopeePay, setShopeePay] = useState(() => Number(localStorage.getItem('shopedia_shopeepay') || '500000'));
  const [useCoinsDiscount, setUseCoinsDiscount] = useState(false);

  useEffect(() => {
    dispatch(fetchCart());
    apiFetch('/vouchers')
      .then(setVouchers)
      .catch(() => setVouchers([]));
  }, [dispatch]);

  // Listener to sync coins and ShopeePay changes across pages instantly
  useEffect(() => {
    const handleBalanceChange = () => {
      setCoins(Number(localStorage.getItem('shopedia_coins') || '1000'));
      setShopeePay(Number(localStorage.getItem('shopedia_shopeepay') || '500000'));
    };

    window.addEventListener('shopedia_balance_change', handleBalanceChange);
    window.addEventListener('storage', handleBalanceChange);
    return () => {
      window.removeEventListener('shopedia_balance_change', handleBalanceChange);
      window.removeEventListener('storage', handleBalanceChange);
    };
  }, []);

  const appliedVoucher = useMemo(
    () => vouchers.find((voucher) => voucher.code.toUpperCase() === voucherCode.toUpperCase()),
    [voucherCode, vouchers],
  );

  const previewDiscount = useMemo(() => {
    if (!appliedVoucher || cart.totalPrice < appliedVoucher.minSpend) return 0;
    return appliedVoucher.value;
  }, [appliedVoucher, cart.totalPrice]);

  // Math.min(coins, remaining balance after voucher discount)
  const coinsToUse = useMemo(() => {
    if (!useCoinsDiscount) return 0;
    const remaining = Math.max(0, cart.totalPrice - previewDiscount);
    return Math.min(coins, remaining);
  }, [useCoinsDiscount, coins, cart.totalPrice, previewDiscount]);

  const previewGrandTotal = useMemo(() => {
    const shippingCost = 0; // Free Ongkir Extra active
    return Math.max(0, cart.totalPrice + shippingCost - previewDiscount - coinsToUse);
  }, [cart.totalPrice, previewDiscount, coinsToUse]);

  useEffect(() => {
    localStorage.setItem('shopedia_selected_voucher', voucherCode);
  }, [voucherCode]);

  const handleCheckout = async () => {
    setError(null);
    setSuccess(false);

    if (provider === 'shopeepay' && shopeePay < previewGrandTotal) {
      setError('Saldo ShopeePay Anda tidak mencukupi. Silakan isi ulang di Enterprise Hub.');
      return;
    }

    const result = await dispatch(
      checkout({ 
        paymentProvider: provider, 
        freeShipping: true, 
        voucherCode: voucherCode.trim().toUpperCase(),
        coinsUsed: coinsToUse
      }),
    );

    if (result.error) {
      setError(result.error.message || 'Checkout gagal. Coba lagi.');
      return;
    }

    // Success: Deduct local storage balances
    if (provider === 'shopeepay') {
      const newShopeePay = shopeePay - previewGrandTotal;
      localStorage.setItem('shopedia_shopeepay', newShopeePay.toString());
      setShopeePay(newShopeePay);
    }
    if (useCoinsDiscount && coinsToUse > 0) {
      const newCoins = coins - coinsToUse;
      localStorage.setItem('shopedia_coins', newCoins.toString());
      setCoins(newCoins);
    }

    // Trigger state sync across all active views (AppShell header, Enterprise page, etc)
    window.dispatchEvent(new Event('shopedia_balance_change'));
    setSuccess(true);
    dispatch(fetchCart());
  };

  const handleApplyVoucher = () => {
    if (!voucherCode.trim()) {
      setVoucherMessage('Masukkan kode voucher terlebih dahulu.');
      return;
    }

    if (!appliedVoucher) {
      setVoucherMessage('Kode voucher tidak valid atau belum tersedia.');
      return;
    }

    if (cart.totalPrice < appliedVoucher.minSpend) {
      setVoucherMessage(`Voucher ${appliedVoucher.code} memerlukan belanja minimal Rp${appliedVoucher.minSpend.toLocaleString('id-ID')}.`);
      return;
    }

    setVoucherMessage(`Voucher ${appliedVoucher.code} berhasil dipilih! Diskon Rp${appliedVoucher.value.toLocaleString('id-ID')}.`);
  };

  const hasItems = Array.isArray(cart.items) && cart.items.length > 0;

  return (
    <main className="checkout-enterprise-page" style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px 16px', fontFamily: "'Outfit', 'Inter', sans-serif" }}>
      <style>{`
        .checkout-enterprise-page {
          color: var(--text);
        }
        .checkout-grid {
          display: grid;
          grid-template-columns: 1.6fr 1fr;
          gap: 24px;
        }
        @media (max-width: 980px) {
          .checkout-grid {
            grid-template-columns: 1fr;
          }
        }
        .enterprise-section {
          background: var(--panel);
          border: 1px solid var(--line);
          border-radius: 16px;
          padding: 24px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.03);
          margin-bottom: 24px;
        }
        .section-title {
          font-size: 18px;
          font-weight: 700;
          margin: 0 0 16px 0;
          display: flex;
          align-items: center;
          gap: 8px;
          border-bottom: 1px solid var(--line);
          padding-bottom: 12px;
        }
        .cart-item-row {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px 0;
          border-bottom: 1px dashed var(--line);
        }
        .cart-item-row:last-child {
          border-bottom: 0;
        }
        .cart-item-img {
          width: 64px;
          height: 64px;
          border-radius: 8px;
          object-fit: cover;
          border: 1px solid var(--line);
        }
        .cart-item-details {
          flex: 1;
        }
        .cart-item-name {
          font-weight: 600;
          font-size: 14px;
          margin-bottom: 4px;
          display: block;
        }
        .cart-item-sub {
          font-size: 12px;
          color: var(--muted);
        }
        .cart-item-price {
          font-weight: 700;
          font-size: 15px;
          color: var(--brand);
        }
        .method-option {
          border: 2px solid var(--line);
          border-radius: 12px;
          padding: 14px 18px;
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          transition: all 0.2s ease;
          background: var(--panel);
          margin-bottom: 10px;
        }
        .method-option:hover {
          border-color: var(--brand-hover);
        }
        .method-option.selected {
          border-color: var(--brand);
          background: rgba(238, 77, 45, 0.04);
        }
        .method-badge {
          background: rgba(238, 77, 45, 0.1);
          color: var(--brand);
          font-size: 10px;
          font-weight: bold;
          padding: 2px 6px;
          border-radius: 4px;
          margin-left: auto;
        }
        .coin-discount-box {
          background: rgba(255, 179, 0, 0.06);
          border: 1px solid rgba(255, 179, 0, 0.3);
          border-radius: 12px;
          padding: 16px;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .success-box {
          text-align: center;
          padding: 48px 24px;
          background: var(--panel);
          border: 1px solid var(--line);
          border-radius: 16px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
        }
      `}</style>

      {/* Success View */}
      {success && cart.lastOrder ? (
        <div className="success-box">
          <CheckCircle size={64} color="#10b981" style={{ margin: '0 auto 20px' }} />
          <h1 style={{ fontSize: '28px', fontWeight: 800, margin: '0 0 8px 0' }}>Pembayaran Berhasil!</h1>
          <p style={{ color: 'var(--muted)', fontSize: '15px', maxWidth: '500px', margin: '0 auto 24px' }}>
            Terima kasih! Pesanan Anda telah dibuat dan terkonfirmasi secara instan menggunakan infrastruktur Enterprise Gateway.
          </p>

          <div style={{ maxWidth: '400px', margin: '0 auto 32px', background: 'var(--bg)', padding: '20px', borderRadius: '12px', border: '1px solid var(--line)', textAlign: 'left' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
              <span>ID Pesanan:</span>
              <strong style={{ color: 'var(--brand)' }}>{cart.lastOrder.id.substring(0, 13)}...</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
              <span>Provider Pembayaran:</span>
              <span style={{ textTransform: 'uppercase', fontWeight: 'bold' }}>{cart.lastOrder.payment.provider}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
              <span>Status Pembayaran:</span>
              <span style={{ color: '#10b981', fontWeight: 'bold' }}>LUNAS (Auto-escrowed)</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px dashed var(--line)', paddingTop: '8px', marginTop: '8px', fontSize: '15px' }}>
              <strong>Total Pembayaran:</strong>
              <strong style={{ color: 'var(--brand)', fontSize: '16px' }}>{formatRupiah(cart.lastOrder.grandTotal)}</strong>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <Link to="/orders" className="primary-button" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              Lacak Pengiriman <Truck size={16} />
            </Link>
            <Link to="/" className="secondary-button">
              Lanjut Belanja
            </Link>
          </div>
        </div>
      ) : (
        <div>
          {/* Main Title Banner */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h1 style={{ margin: 0, fontSize: '28px', fontWeight: 800 }}>Checkout Belanja</h1>
              <p style={{ margin: '4px 0 0', color: 'var(--muted)', fontSize: '14px' }}>
                Nikmati jaminan pengiriman Same-Day dengan perlindungan Dana Escrow Pintar.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <span style={{ background: 'var(--panel)', border: '1px solid var(--line)', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                🪙 <strong style={{ color: '#ffa900' }}>{coins.toLocaleString('id-ID')}</strong> Koin Shopee
              </span>
              <span style={{ background: 'var(--panel)', border: '1px solid var(--line)', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                💳 ShopeePay: <strong style={{ color: '#10b981' }}>Rp{shopeePay.toLocaleString('id-ID')}</strong>
              </span>
            </div>
          </div>

          <div className="checkout-grid">
            {/* Left Column: Products & Payment Methods */}
            <div>
              <div className="enterprise-section">
                <h2 className="section-title"><Truck size={18} style={{ color: 'var(--brand)' }} /> Rincian Produk & Pengiriman</h2>
                
                {hasItems ? (
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    {cart.items.map((item) => (
                      <div className="cart-item-row" key={item.id}>
                        <img src={item.image} className="cart-item-img" alt={item.name || ''} />
                        <div className="cart-item-details">
                          <strong className="cart-item-name">{item.name}</strong>
                          <span className="cart-item-sub">
                            {item.quantity} x {formatRupiah(item.price)}
                          </span>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <span className="cart-item-price">{formatRupiah(item.subtotal)}</span>
                          <button 
                            className="ghost-button" 
                            type="button" 
                            onClick={() => dispatch(removeItem(item.id))}
                            style={{ display: 'block', fontSize: '11px', color: 'red', padding: 0, marginTop: '4px', marginLeft: 'auto', border: 0, background: 'transparent', cursor: 'pointer' }}
                          >
                            Hapus
                          </button>
                        </div>
                      </div>
                    ))}
                    
                    {/* Free shipping banner */}
                    <div style={{ background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.2)', padding: '12px', borderRadius: '8px', marginTop: '16px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
                      <span style={{ fontSize: '16px' }}>🚚</span>
                      <div style={{ flex: 1 }}>
                        <strong>Garansi Gratis Ongkir Extra Aktif</strong>
                        <span style={{ display: 'block', fontSize: '11px', color: 'var(--muted)', marginTop: '2px' }}>
                          Hyperlocal warehouse optimisasi rute same-day delivery diaktifkan secara otomatis.
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div style={{ textAlignment: 'center', padding: '24px 0' }}>
                    <p style={{ color: 'var(--muted)' }}>Keranjang belanja Anda kosong.</p>
                    <Link to="/" style={{ color: 'var(--brand)', fontWeight: 'bold' }}>Cari produk diskon sekarang &rarr;</Link>
                  </div>
                )}
              </div>

              {/* Payment Provider Selection */}
              <div className="enterprise-section">
                <h2 className="section-title"><Wallet size={18} style={{ color: 'var(--brand)' }} /> Pilih Metode Pembayaran</h2>

                <div 
                  className={`method-option ${provider === 'shopeepay' ? 'selected' : ''}`}
                  onClick={() => setProvider('shopeepay')}
                >
                  <Wallet size={20} style={{ color: '#10b981' }} />
                  <div>
                    <strong style={{ display: 'block', fontSize: '14px' }}>ShopeePay Instant Wallet</strong>
                    <span style={{ fontSize: '12px', color: 'var(--muted)' }}>
                      Saldo Anda: Rp{shopeePay.toLocaleString('id-ID')}
                    </span>
                  </div>
                  {shopeePay < previewGrandTotal && provider === 'shopeepay' && (
                    <span style={{ color: 'red', fontSize: '11px', fontWeight: 'bold', marginLeft: '12px' }}>
                      ⚠️ Saldo Kurang
                    </span>
                  )}
                  <span className="method-badge">Auto Cashback 5%</span>
                </div>

                <div 
                  className={`method-option ${provider === 'qris' ? 'selected' : ''}`}
                  onClick={() => setProvider('qris')}
                >
                  <span style={{ fontSize: '20px' }}>📱</span>
                  <div>
                    <strong style={{ display: 'block', fontSize: '14px' }}>QRIS Real-Time Settlement</strong>
                    <span style={{ fontSize: '12px', color: 'var(--muted)' }}>Scan barcode otomatis via Gopay, OVO, Dana, LinkAja</span>
                  </div>
                  <span className="method-badge">Instan</span>
                </div>

                <div 
                  className={`method-option ${provider === 'midtrans' ? 'selected' : ''}`}
                  onClick={() => setProvider('midtrans')}
                >
                  <span style={{ fontSize: '20px' }}>🏦</span>
                  <div>
                    <strong style={{ display: 'block', fontSize: '14px' }}>Midtrans Virtual Account Gateway</strong>
                    <span style={{ fontSize: '12px', color: 'var(--muted)' }}>Transfer Bank otomatis dengan konfirmasi instan</span>
                  </div>
                </div>

                <div 
                  className={`method-option ${provider === 'xendit' ? 'selected' : ''}`}
                  onClick={() => setProvider('xendit')}
                >
                  <span style={{ fontSize: '20px' }}>⚡</span>
                  <div>
                    <strong style={{ display: 'block', fontSize: '14px' }}>Xendit Retailer Channel</strong>
                    <span style={{ fontSize: '12px', color: 'var(--muted)' }}>Bayar langsung di Alfamart / Indomaret terdekat</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Checkout Summary & Complete button */}
            <aside>
              {/* Shopee Coins Toggle Box */}
              {coins > 0 && hasItems && (
                <div className="coin-discount-box">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Coins size={22} style={{ color: '#ffa900' }} />
                    <div>
                      <strong style={{ display: 'block', fontSize: '13px' }}>Tukarkan Koin Shopee</strong>
                      <span style={{ fontSize: '11px', color: 'var(--muted)' }}>
                        Maksimal tukar: 🪙 {Math.min(coins, Math.max(0, cart.totalPrice - previewDiscount)).toLocaleString('id-ID')}
                      </span>
                    </div>
                  </div>
                  <label className="switch" style={{ position: 'relative', display: 'inline-block', width: '44px', height: '24px' }}>
                    <input 
                      type="checkbox" 
                      checked={useCoinsDiscount}
                      onChange={(e) => setUseCoinsDiscount(e.target.checked)}
                      style={{ opacity: 0, width: 0, height: 0 }}
                    />
                    <span style={{
                      position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0,
                      backgroundColor: useCoinsDiscount ? '#ffa900' : '#ccc',
                      transition: '.3s', borderRadius: '24px'
                    }}>
                      <span style={{
                        position: 'absolute', content: '""', height: '18px', width: '18px', left: useCoinsDiscount ? '22px' : '4px', bottom: '3px',
                        backgroundColor: 'white', transition: '.3s', borderRadius: '50%'
                      }} />
                    </span>
                  </label>
                </div>
              )}

              {/* Coupon / Voucher application panel */}
              <div className="enterprise-section">
                <h3 style={{ margin: '0 0 12px 0', fontSize: '15px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Ticket size={16} style={{ color: 'var(--brand)' }} /> Gunakan Kode Voucher
                </h3>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    value={voucherCode}
                    onChange={(e) => setVoucherCode(e.target.value)}
                    placeholder="Contoh: RAMADHANSALE"
                    style={{ flex: 1, padding: '8px 12px', border: '1px solid var(--line)', borderRadius: '8px', fontSize: '13px', background: 'var(--bg)' }}
                  />
                  <button className="secondary-button" type="button" onClick={handleApplyVoucher} style={{ padding: '8px 16px', fontSize: '13px' }}>
                    Pakai
                  </button>
                </div>
                {appliedVoucher ? (
                  <p style={{ color: '#10b981', fontSize: '11px', fontWeight: '600', marginTop: '6px', margin: '6px 0 0 0' }}>
                    Diskon {appliedVoucher.type === 'shipping' ? 'Gratis Ongkir' : appliedVoucher.type === 'cashback' ? 'Cashback' : 'Potongan harga'} Rp{appliedVoucher.value.toLocaleString('id-ID')} aktif!
                  </p>
                ) : null}
                {voucherMessage ? <p style={{ color: 'var(--brand)', fontSize: '11px', marginTop: '6px', margin: '6px 0 0 0' }}>{voucherMessage}</p> : null}
              </div>

              {/* Order Invoice Details */}
              <div className="enterprise-section" style={{ background: 'var(--panel)' }}>
                <h3 style={{ margin: '0 0 16px 0', fontSize: '16px', fontWeight: 'bold' }}>Ringkasan Pembayaran</h3>
                
                <div style={{ display: 'flex', justifyBetween: 'space-between', justifyContent: 'space-between', marginBottom: '10px', fontSize: '13px' }}>
                  <span style={{ color: 'var(--muted)' }}>Subtotal Produk</span>
                  <strong>{formatRupiah(cart.totalPrice)}</strong>
                </div>

                <div style={{ display: 'flex', justifyBetween: 'space-between', justifyContent: 'space-between', marginBottom: '10px', fontSize: '13px' }}>
                  <span style={{ color: 'var(--muted)' }}>Ongkos Kirim (Hyperlocal)</span>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ textDecoration: 'line-through', color: 'var(--muted)', marginRight: '6px', fontSize: '11px' }}>Rp18.000</span>
                    <strong style={{ color: '#10b981' }}>Rp0</strong>
                  </div>
                </div>

                {previewDiscount > 0 && (
                  <div style={{ display: 'flex', justifyBetween: 'space-between', justifyContent: 'space-between', marginBottom: '10px', fontSize: '13px', color: 'red' }}>
                    <span>Potongan Voucher</span>
                    <strong>-{formatRupiah(previewDiscount)}</strong>
                  </div>
                )}

                {coinsToUse > 0 && (
                  <div style={{ display: 'flex', justifyBetween: 'space-between', justifyContent: 'space-between', marginBottom: '10px', fontSize: '13px', color: '#ffa900' }}>
                    <span>Diskon Koin Shopee</span>
                    <strong>-Rp{coinsToUse.toLocaleString('id-ID')}</strong>
                  </div>
                )}

                <div style={{ borderTop: '1px solid var(--line)', paddingTop: '14px', marginTop: '14px', display: 'flex', justifyBetween: 'space-between', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 'bold', fontSize: '14px' }}>Total Pembayaran</span>
                  <strong style={{ fontSize: '20px', color: 'var(--brand)' }}>{formatRupiah(previewGrandTotal)}</strong>
                </div>

                {provider === 'shopeepay' && (
                  <div style={{ margin: '14px 0 0 0', padding: '10px', borderRadius: '8px', background: shopeePay >= previewGrandTotal ? 'rgba(16, 185, 129, 0.05)' : 'rgba(239, 68, 68, 0.05)', border: `1px solid ${shopeePay >= previewGrandTotal ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'}`, display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px' }}>
                    <span>💳</span>
                    <div style={{ flex: 1 }}>
                      {shopeePay >= previewGrandTotal ? (
                        <span style={{ color: '#10b981' }}>Saldo ShopeePay Cukup (Sisa: Rp{(shopeePay - previewGrandTotal).toLocaleString('id-ID')})</span>
                      ) : (
                        <span style={{ color: 'red' }}>
                          Saldo ShopeePay Kurang Rp{(previewGrandTotal - shopeePay).toLocaleString('id-ID')}. <Link to="/enterprise" style={{ fontWeight: 'bold', textDecoration: 'underline', color: 'red' }}>Top-up disini</Link>
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Submit Checkout Button */}
                <button 
                  className="primary-button full" 
                  type="button" 
                  disabled={!hasItems || (provider === 'shopeepay' && shopeePay < previewGrandTotal)} 
                  onClick={handleCheckout}
                  style={{ marginTop: '20px', height: '48px', fontSize: '15px', fontWeight: 'bold' }}
                >
                  {cart.status === 'loading' ? 'Sedang Memproses...' : `Konfirmasi Pembayaran via ${provider.toUpperCase()}`}
                </button>

                {error ? (
                  <div style={{ color: 'red', fontSize: '12px', background: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '10px', borderRadius: '8px', marginTop: '12px', fontWeight: '500' }}>
                    {error}
                  </div>
                ) : null}

                {/* Escrow assurance */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'center', color: 'var(--muted)', fontSize: '11px', marginTop: '16px' }}>
                  <ShieldCheck size={14} style={{ color: '#10b981' }} />
                  <span>Garansi Escrow Uang Aman • 100% Proteksi Buyer</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      )}
    </main>
  );
}
