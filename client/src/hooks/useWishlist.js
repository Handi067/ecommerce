import { useCallback, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'shopedia_wishlist';

export function useWishlist() {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch (error) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const toggleWishlist = useCallback((product) => {
    setItems((current) => {
      const exists = current.find((item) => item.id === product.id);
      if (exists) {
        return current.filter((item) => item.id !== product.id);
      }
      return [...current, product];
    });
  }, []);

  const removeFromWishlist = useCallback((id) => {
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  const ids = useMemo(() => new Set(items.map((item) => item.id)), [items]);
  const count = items.length;

  return { items, ids, count, toggleWishlist, removeFromWishlist };
}
