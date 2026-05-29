import { useEffect, useState } from 'react';
import { Gift, Truck, Video, WalletCards } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { QuickViewModal } from '../components/QuickViewModal';
import { SkeletonGrid } from '../components/SkeletonGrid';
import { addToCart, fetchCart } from '../features/cart/cartSlice';
import { fetchCatalogBoot, fetchProducts, setFilter } from '../features/marketplace/marketplaceSlice';
import { apiFetch } from '../lib/api';
import { useWishlist } from '../hooks/useWishlist';

export function HomePage() {
  const dispatch = useDispatch();
  const { categories, filters, flashSale, products, recommendations, status, vouchers } = useSelector(
    (state) => state.marketplace,
  );
  const { user } = useSelector((state) => state.auth);
  const [activeProduct, setActiveProduct] = useState(null);
  const [selectedVoucher, setSelectedVoucher] = useState(localStorage.getItem('shopedia_selected_voucher') || '');
  const [voucherNotice, setVoucherNotice] = useState(null);
  const [affiliateMessage, setAffiliateMessage] = useState(null);
  const { ids, toggleWishlist } = useWishlist();
  const trendingTags = ['Multi-SKU', 'Lelang', 'Subscription', 'Wholesale', 'Custom POD', 'Preorder'];

  // AI & Smart Filter states
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [minPriceFilter, setMinPriceFilter] = useState('');
  const [maxPriceFilter, setMaxPriceFilter] = useState('');
  const [selectedCityFilter, setSelectedCityFilter] = useState('');
  const [selectedBadgeFilter, setSelectedBadgeFilter] = useState('');
  const [selectedTypeFilter, setSelectedTypeFilter] = useState('');
  const [aiPersonalized, setAiPersonalized] = useState(false);

  useEffect(() => {
    dispatch(fetchCatalogBoot());
    dispatch(fetchCart());
  }, [dispatch]);

  useEffect(() => {
    const timer = window.setTimeout(() => dispatch(fetchProducts(filters)), 250);
    return () => window.clearTimeout(timer);
  }, [dispatch, filters]);

  const handleAdd = async (productId) => {
    await dispatch(addToCart(productId));
    dispatch(fetchCart());
  };

  const handleWishlist = (product) => {
    toggleWishlist(product);
  };

  const handlePromote = async (product) => {
    if (!user?.affiliateCode) {
      setAffiliateMessage('Masuk terlebih dahulu untuk menggunakan fitur affiliate.');
      return;
    }

    try {
      const shareUrl = `${window.location.origin}/products/${product.id}?ref=${user.affiliateCode}`;
      await apiFetch('/affiliate/click', {
        method: 'POST',
        body: JSON.stringify({ code: user.affiliateCode, productId: product.id, source: 'product-card' }),
      });
      await navigator.clipboard.writeText(shareUrl);
      setAffiliateMessage(`Link promosi disalin: ${shareUrl}`);
    } catch (error) {
      setAffiliateMessage(error.message || 'Gagal membuat tautan affiliate. Coba lagi.');
    }
  };

  const applyVoucher = (code) => {
    setSelectedVoucher(code);
    setVoucherNotice(`Voucher ${code} disimpan. Silakan lanjutkan ke checkout.`);
    localStorage.setItem('shopedia_selected_voucher', code);
  };

  return (
    <main>
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">5.5 Mega Sale</p>
          <h1>Marketplace modern dengan realtime commerce stack</h1>
          <p>
            Homepage, flash sale, voucher, cashback, gratis ongkir, QRIS, live shopping, analytics, dan dashboard role.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#products">
              Belanja Sekarang
            </a>
            <Link className="secondary-button" to="/seller">
              Buka Toko
            </Link>
          </div>
          {user?.affiliateCode ? (
            <div className="affiliate-callout">
              <p>
                Kode affiliate Anda: <strong>{user.affiliateCode}</strong>. Klik tombol <em>Promosi</em> pada produk untuk menyalin link
                promosi secara otomatis.
              </p>
            </div>
          ) : null}
          {affiliateMessage ? <p className="affiliate-message">{affiliateMessage}</p> : null}
        </div>
        <div className="hero-panel">
          <div>
            <Video size={24} />
            <strong>Live Shopping</strong>
            <span>1.2K penonton</span>
          </div>
          <div>
            <WalletCards size={24} />
            <strong>QRIS Ready</strong>
            <span>Midtrans/Xendit adapter</span>
          </div>
        </div>
      </section>

      <section className="benefit-row">
        <div>
          <Truck /> Gratis ongkir
        </div>
        <div>
          <Gift /> Voucher diskon
        </div>
        <div>
          <WalletCards /> Cashback point
        </div>
        <div>
          <Video /> Live shopping
        </div>
      </section>

      <section className="panel search-pill-panel" style={{ position: 'relative' }}>
        <style>{`
          .smart-filter-drawer {
            position: fixed;
            top: 0; right: 0; width: 380px; height: 100vh;
            background: white; z-index: 500;
            box-shadow: -8px 0 30px rgba(0,0,0,0.15);
            padding: 24px; display: flex; flex-direction: column; gap: 18px;
            transition: transform 0.3s cubic-bezier(0.165, 0.84, 0.44, 1);
            overflow-y: auto;
          }
          .drawer-backdrop {
            position: fixed; inset: 0; background: rgba(0,0,0,0.4); z-index: 499;
          }
          .filter-group {
            display: flex; flex-direction: column; gap: 6px;
          }
          .filter-group label {
            font-size: 0.78rem; font-weight: bold; color: #555;
          }
          .filter-group input, .filter-group select {
            padding: 8px 12px; border: 1px solid #ddd; border-radius: 6px; font-size: 0.85rem;
          }
          .ai-toggle-box {
            background: #f0fdf4; border: 1px solid #bbf7d0; padding: 12px; border-radius: 8px;
            display: flex; justify-content: space-between; align-items: center;
          }
        `}</style>

        <div className="section-head">
          <div>
            <p className="eyebrow">Pencarian Cerdas AI</p>
            <h2>Pencarian populer & AI tagging</h2>
          </div>
          <button className="primary-button small" type="button" onClick={() => setFilterDrawerOpen(true)}>
            🔍 Filter Lanjutan AI
          </button>
        </div>
        
        <div className="search-pill-row" style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '8px' }}>
          {trendingTags.map((tag) => (
            <button 
              key={tag} 
              className="search-pill" 
              type="button" 
              onClick={() => {
                dispatch(setFilter({ q: tag }));
                alert(`✨ AI Tagging Auto-Search: Menyaring katalog berdasarkan kategori "${tag}"`);
              }}
            >
              # {tag}
            </button>
          ))}
        </div>

        {/* Dynamic Filtering overlay drawer */}
        {filterDrawerOpen && (
          <>
            <div className="drawer-backdrop" onClick={() => setFilterDrawerOpen(false)} />
            <div className="smart-filter-drawer">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', paddingBottom: '12px' }}>
                <strong style={{ fontSize: '1.1rem' }}>🔍 Smart Filter Drawer AI</strong>
                <button className="ghost-button small" onClick={() => setFilterDrawerOpen(false)}>Tutup</button>
              </div>

              {/* Personalization Toggle */}
              <div className="ai-toggle-box">
                <div>
                  <strong style={{ fontSize: '0.85rem', color: '#15803d', display: 'block' }}>Rekomendasi AI Terpersonalasi</strong>
                  <span style={{ fontSize: '0.7rem', color: '#15803d' }}>Rekomendasikan produk berdasarkan data riwayat tontonan</span>
                </div>
                <input 
                  type="checkbox" 
                  checked={aiPersonalized} 
                  onChange={(e) => {
                    setAiPersonalized(e.target.checked);
                    if (e.target.checked) {
                      dispatch(setFilter({ sort: 'trending' }));
                      alert("🤖 AI Model Terintegrasi! Mengatur algoritma Collaborative Filtering terpopuler.");
                    }
                  }} 
                />
              </div>

              {/* Price limits */}
              <div className="filter-group">
                <label>Batas Harga Rupiah</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input type="number" placeholder="Min" value={minPriceFilter} onChange={(e) => setMinPriceFilter(e.target.value)} />
                  <input type="number" placeholder="Max" value={maxPriceFilter} onChange={(e) => setMaxPriceFilter(e.target.value)} />
                </div>
              </div>

              {/* City selector */}
              <div className="filter-group">
                <label>Lokasi Kota Penjual</label>
                <select value={selectedCityFilter} onChange={(e) => setSelectedCityFilter(e.target.value)}>
                  <option value="">Semua Lokasi</option>
                  <option value="Jakarta">Jakarta Barat</option>
                  <option value="Bandung">Kota Bandung</option>
                  <option value="Tangerang">Tangerang</option>
                  <option value="Surabaya">Surabaya</option>
                  <option value="Yogyakarta">Yogyakarta</option>
                </select>
              </div>

              {/* Badge selector */}
              <div className="filter-group">
                <label>Status Toko / Badge</label>
                <select value={selectedBadgeFilter} onChange={(e) => setSelectedBadgeFilter(e.target.value)}>
                  <option value="">Semua Seller</option>
                  <option value="Official Store">👑 Official Store</option>
                  <option value="Star Seller">⭐ Star Seller</option>
                  <option value="Gratis Ongkir Extra">🚚 Gratis Ongkir Extra</option>
                  <option value="Limited Stock">🔥 Limited Stock</option>
                </select>
              </div>

              {/* Advanced Type Selector */}
              <div className="filter-group">
                <label>Tipe Penjualan Produk</label>
                <select value={selectedTypeFilter} onChange={(e) => setSelectedTypeFilter(e.target.value)}>
                  <option value="">Semua Model</option>
                  <option value="multisku">Multi-SKU Variant</option>
                  <option value="auction">Auction / Lelang</option>
                  <option value="subscription">Subscription / Langganan</option>
                  <option value="bundle">Bundle Hemat</option>
                  <option value="preorder">Pre-Order</option>
                  <option value="custom">Custom POD</option>
                  <option value="digital">Voucher Digital</option>
                  <option value="rental">Rental / Sewa</option>
                </select>
              </div>

              <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                <button 
                  className="secondary-button small" 
                  style={{ flex: 1 }}
                  onClick={() => {
                    setMinPriceFilter(''); setMaxPriceFilter(''); setSelectedCityFilter('');
                    setSelectedBadgeFilter(''); setSelectedTypeFilter(''); setAiPersonalized(false);
                    dispatch(setFilter({ q: '', minPrice: '', maxPrice: '', category: 'all', sort: 'popular' }));
                  }}
                >
                  Reset
                </button>
                <button 
                  className="primary-button small" 
                  style={{ flex: 1 }}
                  onClick={() => {
                    dispatch(setFilter({
                      minPrice: minPriceFilter,
                      maxPrice: maxPriceFilter,
                      q: selectedTypeFilter || selectedBadgeFilter || selectedCityFilter || ''
                    }));
                    setFilterDrawerOpen(false);
                  }}
                >
                  Terapkan AI Filter
                </button>
              </div>
            </div>
          </>
        )}
      </section>

      <section className="panel">
        <div className="section-head">
          <div>
            <p className="eyebrow">Kategori</p>
            <h2>Jelajahi marketplace berdasarkan kategori</h2>
          </div>
          <select value={filters.sort} onChange={(event) => dispatch(setFilter({ sort: event.target.value }))}>
            <option value="popular">Terpopuler</option>
            <option value="trending">Trending analytics</option>
            <option value="rating">Rating tertinggi</option>
            <option value="price-low">Harga terendah</option>
            <option value="price-high">Harga tertinggi</option>
          </select>
        </div>
        <div className="category-strip" style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '10px' }}>
          <button className={filters.category === 'all' ? 'active' : ''} onClick={() => dispatch(setFilter({ category: 'all' }))}>
            Semua Kategori
          </button>
          {categories.map((category) => (
            <button
              className={filters.category === category.id ? 'active' : ''}
              key={category.id}
              onClick={() => dispatch(setFilter({ category: category.id }))}
              style={{ whiteSpace: 'nowrap' }}
            >
              {category.name}
            </button>
          ))}
        </div>
      </section>

      <section className="deal-grid">
        <div className="panel">
          <div className="section-head">
            <h2>Flash Sale</h2>
            <span>Realtime countdown ready</span>
          </div>
          <div className="mini-grid">
            {flashSale.slice(0, 4).map((product) => (
              <ProductCard
                product={product}
                key={product.id}
                onAdd={handleAdd}
                onQuickView={setActiveProduct}
                onWishlist={handleWishlist}
                onPromote={user?.affiliateCode ? handlePromote : undefined}
                wishlisted={ids.has(product.id)}
              />
            ))}
          </div>
        </div>
        <div className="panel">
          <div className="section-head">
            <h2>Voucher</h2>
            <span>Auto apply ready</span>
          </div>
          <div className="voucher-list">
            {vouchers.map((voucher) => (
              <div className={`voucher ${selectedVoucher === voucher.code ? 'active' : ''}`} key={voucher.id}>
                <div>
                  <strong>{voucher.code}</strong>
                  <span>
                    {voucher.type} • Rp{voucher.value.toLocaleString('id-ID')} min {voucher.minSpend.toLocaleString('id-ID')}
                  </span>
                </div>
                <button className="secondary-button small" type="button" onClick={() => applyVoucher(voucher.code)}>
                  {selectedVoucher === voucher.code ? 'Dipilih' : 'Pakai'}
                </button>
              </div>
            ))}
          </div>
          {voucherNotice ? <p className="voucher-message">{voucherNotice}</p> : null}
        </div>
      </section>

      <section className="panel" id="products">
        <div className="section-head">
          <div>
            <p className="eyebrow">AI Recommendation</p>
            <h2>Produk pilihan untukmu</h2>
          </div>
          <span>{recommendations.length} rekomendasi</span>
        </div>
        {status === 'loading' ? (
          <SkeletonGrid />
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                product={product}
                key={product.id}
                onAdd={handleAdd}
                onQuickView={setActiveProduct}
                onWishlist={handleWishlist}
                onPromote={user?.affiliateCode ? handlePromote : undefined}
                wishlisted={ids.has(product.id)}
              />
            ))}
          </div>
        )}
      </section>

      {activeProduct ? (
        <QuickViewModal
          product={activeProduct}
          onClose={() => setActiveProduct(null)}
          onAdd={handleAdd}
          onWishlist={handleWishlist}
          wishlisted={ids.has(activeProduct.id)}
        />
      ) : null}
    </main>
  );
}
