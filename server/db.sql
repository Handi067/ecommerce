CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TYPE user_role AS ENUM ('admin', 'seller', 'buyer');
CREATE TYPE order_status AS ENUM (
  'waiting_payment',
  'paid',
  'packed',
  'shipped',
  'delivered',
  'cancelled',
  'refunded'
);
CREATE TYPE payment_provider AS ENUM ('qris', 'midtrans', 'xendit');

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email CITEXT UNIQUE NOT NULL,
  password_hash TEXT,
  google_id TEXT UNIQUE,
  role user_role NOT NULL DEFAULT 'buyer',
  avatar_url TEXT,
  loyalty_point INTEGER NOT NULL DEFAULT 0,
  affiliate_code TEXT UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE seller_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  store_name TEXT NOT NULL,
  store_slug TEXT NOT NULL UNIQUE,
  city TEXT NOT NULL,
  rating NUMERIC(2, 1) NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  icon TEXT NOT NULL,
  parent_id TEXT REFERENCES categories(id)
);

CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  category_id TEXT NOT NULL REFERENCES categories(id),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  price INTEGER NOT NULL CHECK (price >= 0),
  old_price INTEGER NOT NULL DEFAULT 0,
  stock INTEGER NOT NULL DEFAULT 0,
  sold INTEGER NOT NULL DEFAULT 0,
  rating NUMERIC(2, 1) NOT NULL DEFAULT 0,
  review_count INTEGER NOT NULL DEFAULT 0,
  discount INTEGER NOT NULL DEFAULT 0,
  badge TEXT,
  location TEXT NOT NULL,
  tags TEXT[] NOT NULL DEFAULT '{}',
  search_vector TSVECTOR GENERATED ALWAYS AS (
    setweight(to_tsvector('simple', coalesce(name, '')), 'A') ||
    setweight(to_tsvector('simple', coalesce(description, '')), 'B') ||
    setweight(to_tsvector('simple', array_to_string(tags, ' ')), 'C')
  ) STORED,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE product_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE carts (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, product_id)
);

CREATE TABLE wishlists (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, product_id)
);

CREATE TABLE vouchers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,
  type TEXT NOT NULL CHECK (type IN ('discount', 'cashback', 'shipping')),
  value INTEGER NOT NULL,
  min_spend INTEGER NOT NULL DEFAULT 0,
  starts_at TIMESTAMPTZ,
  ends_at TIMESTAMPTZ,
  usage_limit INTEGER
);

CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  buyer_id UUID NOT NULL REFERENCES users(id),
  status order_status NOT NULL DEFAULT 'waiting_payment',
  address JSONB NOT NULL,
  courier TEXT NOT NULL,
  shipping_cost INTEGER NOT NULL DEFAULT 0,
  discount INTEGER NOT NULL DEFAULT 0,
  total_price INTEGER NOT NULL,
  grand_total INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id),
  seller_id UUID NOT NULL REFERENCES users(id),
  price INTEGER NOT NULL,
  quantity INTEGER NOT NULL,
  subtotal INTEGER NOT NULL
);

CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL UNIQUE REFERENCES orders(id) ON DELETE CASCADE,
  provider payment_provider NOT NULL,
  external_id TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  payload JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE order_tracking (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  status TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (product_id, user_id)
);

CREATE TABLE chats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id TEXT NOT NULL,
  sender_id UUID NOT NULL REFERENCES users(id),
  receiver_id UUID REFERENCES users(id),
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  body TEXT,
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE affiliate_clicks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  affiliate_code TEXT NOT NULL,
  product_id UUID REFERENCES products(id),
  source TEXT,
  commission_rate NUMERIC(5, 2) NOT NULL DEFAULT 3,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  method TEXT NOT NULL,
  path TEXT NOT NULL,
  status_code INTEGER NOT NULL,
  ip INET,
  metadata JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_products_category_created ON products (category_id, created_at DESC);
CREATE INDEX idx_products_seller_created ON products (seller_id, created_at DESC);
CREATE INDEX idx_products_price ON products (price);
CREATE INDEX idx_products_trending ON products (sold DESC, rating DESC);
CREATE INDEX idx_products_search ON products USING GIN (search_vector);
CREATE INDEX idx_orders_buyer_created ON orders (buyer_id, created_at DESC);
CREATE INDEX idx_order_items_seller ON order_items (seller_id);
CREATE INDEX idx_notifications_user_unread ON notifications (user_id, created_at DESC) WHERE read_at IS NULL;
CREATE INDEX idx_activity_logs_created ON activity_logs (created_at DESC);

-- Sample seed data for enterprise display

INSERT INTO users (name, email, password_hash, role, avatar_url, loyalty_point, affiliate_code, created_at, updated_at)
VALUES
  ('Admin Shopedia', 'admin@shopedia.test', crypt('password123', gen_salt('bf')), 'admin', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80', 9800, 'ADMIN55', now(), now()),
  ('Seller Nusantara', 'seller@shopedia.test', crypt('password123', gen_salt('bf')), 'seller', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80', 2100, 'SELLER55', now(), now()),
  ('Buyer Demo', 'buyer@shopedia.test', crypt('password123', gen_salt('bf')), 'buyer', 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=200&q=80', 450, 'BUYER55', now(), now());

INSERT INTO categories (id, name, icon)
VALUES
  ('fashion', 'Fashion', 'shirt'),
  ('phone', 'Elektronik', 'phone'),
  ('beauty', 'Beauty', 'sparkle'),
  ('home', 'Rumah', 'home'),
  ('food', 'Makanan', 'bag'),
  ('sport', 'Olahraga', 'activity'),
  ('baby', 'Ibu & Bayi', 'heart'),
  ('automotive', 'Otomotif', 'wheel');

INSERT INTO products (seller_id, category_id, name, slug, description, price, old_price, stock, sold, rating, review_count, discount, badge, location, tags, created_at, updated_at)
VALUES
  ((SELECT id FROM users WHERE email = 'seller@shopedia.test'), 'fashion', 'Sneakers Casual Pria Wanita Lightweight', 'sneakers-casual-lightweight', 'Sepatu nyaman untuk jalan santai dan aktivitas harian.', 129000, 249000, 120, 1280, 4.8, 322, 48, 'Terlaris', 'Jakarta Barat', ARRAY['sneakers', 'sepatu', 'fashion'], now(), now()),
  ((SELECT id FROM users WHERE email = 'seller@shopedia.test'), 'phone', 'Smartwatch AMOLED Anti Air Mode Sport', 'smartwatch-amoled-sport', 'Jam tangan pintar dengan layar AMOLED dan fitur kebugaran modern.', 219000, 399000, 88, 845, 4.7, 189, 45, 'Mall', 'Bandung', ARRAY['smartwatch', 'gadget', 'sport'], now(), now()),
  ((SELECT id FROM users WHERE email = 'seller@shopedia.test'), 'beauty', 'Skincare Serum Brightening 30ml', 'skincare-serum-brightening', 'Serum pencerah wajah dengan vitamin C dan hyaluronic acid.', 76000, 115000, 310, 2300, 4.9, 690, 34, 'Gratis Ongkir', 'Tangerang', ARRAY['skincare', 'serum', 'beauty'], now(), now()),
  ((SELECT id FROM users WHERE email = 'seller@shopedia.test'), 'home', 'Lampu Meja Minimalis LED Rechargeable', 'lampu-meja-led-rechargeable', 'Lampu meja hemat energi dengan pengisian USB dan dimmable.', 99000, 159000, 67, 540, 4.6, 122, 38, 'Promo', 'Surabaya', ARRAY['lampu', 'meja', 'rumah'], now(), now()),
  ((SELECT id FROM users WHERE email = 'seller@shopedia.test'), 'food', 'Paket Kopi Arabika Nusantara 250g', 'kopi-arabika-nusantara-250g', 'Kopi pilihan dengan aroma khas Nusantara, cocok untuk kopi pagi Anda.', 79000, 125000, 216, 980, 4.8, 204, 37, 'COD', 'Jakarta Selatan', ARRAY['kopi', 'makanan', 'minuman'], now(), now()),
  ((SELECT id FROM users WHERE email = 'seller@shopedia.test'), 'sport', 'Headset Bluetooth Gaming Low Latency', 'headset-bluetooth-gaming', 'Headset gaming bluetooth dengan latensi rendah dan suara bass kuat.', 154000, 289000, 180, 1520, 4.8, 421, 47, 'Flash', 'Jakarta Utara', ARRAY['headset', 'gaming', 'bluetooth'], now(), now());

INSERT INTO vouchers (code, type, value, min_spend, starts_at, ends_at, usage_limit)
VALUES
  ('GRATISONGKIR', 'shipping', 20000, 30000, now(), now() + INTERVAL '7 days', 1000),
  ('CASHBACK10', 'cashback', 10000, 100000, now(), now() + INTERVAL '7 days', 800),
  ('FLASH55', 'discount', 55000, 250000, now(), now() + INTERVAL '7 days', 500);

INSERT INTO reviews (product_id, user_id, rating, comment, created_at)
VALUES
  ((SELECT id FROM products WHERE slug = 'sneakers-casual-lightweight'), (SELECT id FROM users WHERE email = 'buyer@shopedia.test'), 5, 'Nyaman dan ringan.', now()),
  ((SELECT id FROM products WHERE slug = 'skincare-serum-brightening'), (SELECT id FROM users WHERE email = 'buyer@shopedia.test'), 5, 'Cocok untuk kulit saya.', now());
