import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, X } from 'lucide-react';
import { addToCart, fetchCart } from '../features/cart/cartSlice';
import { useWishlist } from '../hooks/useWishlist';
import { formatRupiah } from '../lib/api';

export function WishlistPage() {
  const dispatch = useDispatch();
  const { items, removeFromWishlist } = useWishlist();

  const handleAdd = async (productId) => {
    await dispatch(addToCart(productId));
    dispatch(fetchCart());
  };

  return (
    <main className="page-panel">
      <section className="panel">
        <div className="section-head">
          <div>
            <p className="eyebrow">Wishlist</p>
            <h1>Item favoritmu</h1>
          </div>
          <span>{items.length} item disimpan</span>
        </div>
        {items.length ? (
          <div className="mini-grid">
            {items.map((product) => (
              <div key={product.id} className="campaign-card wishlist-item">
                <img src={product.image} alt={product.name} />
                <div>
                  <strong>{product.name}</strong>
                  <span>{formatRupiah(product.price)}</span>
                  <div className="detail-badges">
                    <span>{product.location}</span>
                    <span>{product.rating} ⭐</span>
                  </div>
                </div>
                <div className="wishlist-actions">
                  <Link className="secondary-button small" to={`/products/${product.id}`}>
                    Lihat
                  </Link>
                  <button className="primary-button small" type="button" onClick={() => handleAdd(product.id)}>
                    <ShoppingCart size={14} /> Keranjang
                  </button>
                  <button className="secondary-button small" type="button" onClick={() => removeFromWishlist(product.id)}>
                    <X size={14} /> Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="panel">
            <p>Wishlistmu kosong. Jelajahi produk dan tambahkan favorit terbaik.</p>
          </div>
        )}
      </section>
    </main>
  );
}
