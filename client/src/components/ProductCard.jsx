import { Eye, Heart, Plus, Share2, Star, Cpu, Gift, Layers, ShoppingBag, Leaf, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatRupiah } from '../lib/api';

export function ProductCard({ product, onAdd, onQuickView, onWishlist, wishlisted, onPromote }) {
  // Determine badge styling and label
  const renderBadge = () => {
    if (product.type === 'auction') {
      return <span className="premium-badge badge-auction">🔨 Live Auction</span>;
    }
    if (product.type === 'subscription') {
      return <span className="premium-badge badge-sub">🔄 Subscribe & Save</span>;
    }
    if (product.type === 'wholesale') {
      return <span className="premium-badge badge-wholesale">📦 B2B Grosir</span>;
    }
    if (product.type === 'custom') {
      return <span className="premium-badge badge-custom">🎨 Custom POD</span>;
    }
    if (product.type === 'preorder') {
      return <span className="premium-badge badge-preorder">⏰ Pre-Order</span>;
    }
    if (product.type === 'limited') {
      return <span className="premium-badge badge-limited">🔥 Flash Stock</span>;
    }
    if (product.badge === 'Official Store' || product.badge === 'Mall') {
      return <span className="premium-badge badge-official">👑 Official Store</span>;
    }
    if (product.tags?.includes('eco')) {
      return <span className="premium-badge badge-eco">🌱 Eco-Friendly</span>;
    }
    return <span className="premium-badge">{product.badge || 'Star Seller'}</span>;
  };

  return (
    <article className="product-card enterprise-card">
      <style>{`
        .enterprise-card {
          position: relative;
          background: var(--surface-card, #ffffff);
          border: 1px solid var(--border-color, rgba(0,0,0,0.06));
          border-radius: 12px;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
          display: flex;
          flex-direction: column;
        }
        .enterprise-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 24px rgba(238, 77, 45, 0.12);
          border-color: rgba(238, 77, 45, 0.2);
        }
        .product-media {
          position: relative;
          width: 100%;
          padding-top: 100%;
          background: #f8f9fa;
          overflow: hidden;
        }
        .product-media img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);
        }
        .enterprise-card:hover .product-media img {
          transform: scale(1.08);
        }
        .discount-tag {
          position: absolute;
          top: 8px;
          left: 8px;
          background: #ee4d2d;
          color: white;
          padding: 2px 6px;
          font-size: 0.75rem;
          font-weight: 700;
          border-radius: 4px;
          z-index: 10;
        }
        .wishlist-btn-overlay {
          position: absolute;
          top: 8px;
          right: 8px;
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(4px);
          border: none;
          color: #888;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s;
          z-index: 10;
        }
        .wishlist-btn-overlay.active {
          color: #ee4d2d;
          background: #ffebe9;
        }
        .premium-badge {
          display: inline-flex;
          align-items: center;
          font-size: 0.7rem;
          font-weight: 600;
          padding: 2px 8px;
          border-radius: 99px;
          margin-bottom: 6px;
          width: fit-content;
        }
        .badge-auction { background: #ffe8d6; color: #a0522d; border: 1px solid #d2b48c; }
        .badge-sub { background: #e0f2fe; color: #0369a1; border: 1px solid #bae6fd; }
        .badge-wholesale { background: #f3e8ff; color: #6b21a8; border: 1px solid #e9d5ff; }
        .badge-custom { background: #fef3c7; color: #b45309; border: 1px solid #fde68a; }
        .badge-preorder { background: #ecfdf5; color: #047857; border: 1px solid #a7f3d0; }
        .badge-limited { background: #ffe4e6; color: #be123c; border: 1px solid #fecdd3; animation: pulseRed 1.5s infinite; }
        .badge-official { background: #ee4d2d; color: white; }
        .badge-eco { background: #dcfce7; color: #15803d; border: 1px solid #bbf7d0; }

        @keyframes pulseRed {
          0% { opacity: 1; }
          50% { opacity: 0.7; }
          100% { opacity: 1; }
        }
        .variant-summary {
          font-size: 0.75rem;
          color: #888;
          margin-top: 4px;
          display: flex;
          align-items: center;
          gap: 4px;
        }
      `}</style>

      <div className="product-media">
        <Link className="product-media-link" to={`/products/${product.id}`} style={{ display: 'block', width: '100%', height: '100%' }}>
          <img src={product.image} alt={product.name} />
        </Link>
        {product.discount > 0 ? <span className="discount-tag">{product.discount}% OFF</span> : null}
        <button
          type="button"
          aria-label="Wishlist"
          className={`wishlist-btn-overlay ${wishlisted ? 'active' : ''}`}
          onClick={() => onWishlist(product)}
        >
          <Heart size={15} fill={wishlisted ? '#ee4d2d' : 'none'} />
        </button>
      </div>

      <div className="product-body" style={{ padding: '12px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {renderBadge()}
        
        <h3 style={{ fontSize: '0.9rem', margin: '4px 0 8px 0', lineHeight: '1.4', height: '2.8rem', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
          <Link to={`/products/${product.id}`} style={{ color: '#222', textDecoration: 'none' }}>
            {product.name}
          </Link>
        </h3>

        <div className="price" style={{ marginTop: 'auto', marginBottom: '8px' }}>
          <strong style={{ color: '#ee4d2d', fontSize: '1.05rem' }}>{formatRupiah(product.price)}</strong>
          {product.oldPrice ? (
            <small style={{ textDecoration: 'line-through', color: '#999', marginLeft: '6px', fontSize: '0.8rem' }}>
              {formatRupiah(product.oldPrice)}
            </small>
          ) : null}
        </div>

        <div className="meta" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem', color: '#666', marginBottom: '6px' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '3px', color: '#ffb900', fontWeight: '600' }}>
            <Star size={13} fill="#ffb900" /> {product.rating}
          </span>
          <span>Terjual {Number(product.sold || 0).toLocaleString('id-ID')}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.72rem', color: '#888', marginBottom: '10px' }}>
          <span>📍 {product.location}</span>
          {product.skus && (
            <span className="variant-summary">
              <Layers size={11} /> {product.skus.length} SKU
            </span>
          )}
        </div>

        <div className="product-actions" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginTop: 'auto' }}>
          <button className="secondary-button small" type="button" onClick={() => onQuickView(product)} style={{ padding: '6px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
            <Eye size={12} /> Detail
          </button>
          
          <button className="primary-button small" type="button" onClick={() => onAdd(product.id)} style={{ padding: '6px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
            <Plus size={12} /> Beli
          </button>
        </div>
      </div>
    </article>
  );
}
