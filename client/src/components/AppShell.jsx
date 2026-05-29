import { Bell, Moon, Search, ShoppingCart, Sun } from 'lucide-react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { logout } from '../features/auth/authSlice';
import { setFilter } from '../features/marketplace/marketplaceSlice';
import { toggleTheme } from '../app/uiSlice';
import { useWishlist } from '../hooks/useWishlist';

export function AppShell() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { totalItems } = useSelector((state) => state.cart);
  const { theme } = useSelector((state) => state.ui);
  const { count: wishlistCount } = useWishlist();
  const [coins, setCoins] = useState(() => Number(localStorage.getItem('shopedia_coins') || '1000'));
  const [shopeePay, setShopeePay] = useState(() => Number(localStorage.getItem('shopedia_shopeepay') || '500000'));
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const suggestions = ['Flash Sale', 'Elektronik', 'Kecantikan', 'Olahraga', 'Rumah Tangga', 'Fashion Pria'];

  const filteredSuggestions = suggestions.filter((term) => term.toLowerCase().includes(query.toLowerCase()));

  const updateSearch = (value) => {
    setQuery(value);
    dispatch(setFilter({ q: value }));
  };

  const applySuggestion = (term) => {
    setQuery(term);
    setShowSuggestions(false);
    dispatch(setFilter({ q: term }));
  };

  useEffect(() => {
    if (!localStorage.getItem('shopedia_coins')) localStorage.setItem('shopedia_coins', '1000');
    if (!localStorage.getItem('shopedia_shopeepay')) localStorage.setItem('shopedia_shopeepay', '500000');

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

  return (
    <div className={`app ${theme}`}>
      <header className="navbar">
        <div className="utility">
          <Link to="/seller" style={{ color: 'inherit', textDecoration: 'none' }}>Seller Centre</Link>
          <Link to="/affiliate" style={{ color: 'inherit', textDecoration: 'none' }}>Affiliate</Link>
          <span>Bantuan</span>
          <div className="push header-balances" style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <span className="balance-item" style={{ background: 'rgba(255,255,255,0.15)', padding: '4px 10px', borderRadius: '20px', display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 'bold' }}>
              🪙 <span style={{ color: '#ffe066' }}>{coins.toLocaleString('id-ID')}</span> Koin
            </span>
            <span className="balance-item" style={{ background: 'rgba(255,255,255,0.15)', padding: '4px 10px', borderRadius: '20px', display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 'bold' }}>
              💳 ShopeePay: <span style={{ color: '#66ffd9' }}>Rp{shopeePay.toLocaleString('id-ID')}</span>
            </span>
          </div>
        </div>
        <div className="nav-main">
          <Link className="brand" to="/">
            <span>S</span> Shopedia
          </Link>
          <div className="searchbar-wrapper">
            <label className="searchbar">
              <Search size={18} />
              <input
                value={query}
                placeholder="Cari produk realtime..."
                onChange={(event) => updateSearch(event.target.value)}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
              />
            </label>
            {showSuggestions && filteredSuggestions.length > 0 ? (
              <div className="search-suggestions">
                {filteredSuggestions.map((term) => (
                  <button type="button" key={term} onMouseDown={() => applySuggestion(term)}>
                    {term}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
          <nav className="nav-links">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/live">Live</NavLink>
            <NavLink to="/affiliate">Affiliate</NavLink>
            <NavLink to="/enterprise">Enterprise</NavLink>
            <NavLink to="/seller">Seller</NavLink>
            <NavLink to="/admin">Admin</NavLink>
          </nav>
          <div className="nav-actions">
            <NavLink to="/wishlist">Wishlist{wishlistCount ? ` (${wishlistCount})` : ''}</NavLink>
            <NavLink to="/orders">Orders</NavLink>
            <NavLink to="/notifications">Notifications</NavLink>
            <NavLink to="/profile">Profile</NavLink>
          </div>
          <button className="icon-button" type="button" onClick={() => dispatch(toggleTheme())} title="Theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="icon-button" type="button" title="Notifications">
            <Bell size={18} />
          </button>
          <Link className="cart-link" to="/checkout">
            <ShoppingCart size={18} />
            <span>{totalItems}</span>
          </Link>
          {user ? (
            <button className="ghost-button" type="button" onClick={() => dispatch(logout())}>
              {user.name}
            </button>
          ) : (
            <Link className="ghost-button" to="/login">
              Login
            </Link>
          )}
        </div>
      </header>
      <Outlet />
    </div>
  );
}
