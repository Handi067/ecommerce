import { X } from 'lucide-react';
import { formatRupiah } from '../lib/api';

export function QuickViewModal({ product, onClose, onAdd, onWishlist, wishlisted }) {
  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal-card">
        <button className="icon-button modal-close" type="button" onClick={onClose} aria-label="Close modal">
          <X size={18} />
        </button>
        <div className="quickview-grid">
          <img src={product.image} alt={product.name} />
          <div>
            <p className="eyebrow">Quick View</p>
            <h2>{product.name}</h2>
            <div className="price">
              <strong>{formatRupiah(product.price)}</strong>
              <small>{formatRupiah(product.oldPrice)}</small>
            </div>
            <p>{product.description || 'Detail produk interaktif lengkap untuk pengalaman belanja modern.'}</p>
            <div className="meta">
              <span>Rating: {product.rating}</span>
              <span>Terjual {Number(product.sold).toLocaleString('id-ID')}</span>
            </div>
            <div className="modal-actions">
              <button className="primary-button" type="button" onClick={() => onAdd(product.id)}>
                Tambah ke Keranjang
              </button>
              <button className="secondary-button" type="button" onClick={() => onWishlist(product)}>
                {wishlisted ? 'Hapus Wishlist' : 'Tambah Wishlist'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
