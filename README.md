# Shopedia Enterprise Marketplace

Fullstack marketplace modern dengan React, Redux Toolkit, Express, JWT, role middleware, Socket.IO, dan schema Postgres siap migrasi.

## Feature Coverage

Sudah tersedia sebagai kode berjalan:

- JWT authentication, register, login, Google login placeholder.
- Multi role: `admin`, `seller`, `buyer`.
- Protected route frontend dan role middleware backend.
- Homepage modern, dark mode, responsive UI, loading skeleton.
- Pencarian produk realtime dengan debounce ringan, filter, sorting, pagination metadata.
- Kategori, flash sale, voucher, cashback/free shipping metadata.
- Keranjang, wishlist, checkout, QRIS mock, Midtrans/Xendit adapter mock.
- Seller dashboard, upload produk, multiple image upload mock.
- Admin dashboard, user role management, activity logging.
- Rating/review data model, order tracking, shipping rate mock RajaOngkir.
- Live shopping page, Socket.IO chat/notification/order event server.
- Affiliate tracking, loyalty point field, AI recommendation heuristic, analytics, fraud signal.
- Docker Compose untuk Postgres, Redis, dan API.
- CI workflow untuk install, syntax check, lint, dan build.
- OpenAPI docs tersedia di `/api/openapi.yaml`.
- Enterprise modules: search voice/image AI, chatbot, subscription, campaign, warehouse, fraud analytics, and enterprise summary.

Integrasi yang butuh kredensial asli masih memakai adapter/mock: Google OAuth verification, Midtrans, Xendit, RajaOngkir, Cloudinary/S3, Redis caching, dan AI provider.

## Struktur Folder

```text
pern-shopee/
  client/
    src/
      app/              Redux store dan UI slice
      components/       Reusable shell, cards, protected route, skeleton
      features/         auth, cart, marketplace slices
      hooks/            shared hooks
      lib/              API client dan formatter
      pages/            homepage, login, checkout, live, dashboard
  server/
    src/
      config/           env config
      data/             dummy datastore untuk testing
      middlewares/      auth, role, logger, error handler
      modules/          auth, catalog, cart, orders, payments, shipping, seller, admin, analytics, AI
      utils/            shared utilities
    db.sql              schema Postgres enterprise-ready
  docker-compose.yml
  Dockerfile
```

## Jalankan

Backend:

```bash
cd server
npm install
npm run start
```

Frontend:

```bash
cd client
npm install
npm run dev
```

URL:

- Frontend: `http://127.0.0.1:5173`
- API: `http://localhost:5000/api`
- API docs JSON: `http://localhost:5000/api/docs`

## Akun Demo

Semua memakai password `password123`.

- Admin: `admin@shopedia.test`
- Seller: `seller@shopedia.test`
- Buyer: `buyer@shopedia.test`

## Contoh API

Login:

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@shopedia.test\",\"password\":\"password123\"}"
```

Response:

```json
{
  "user": {
    "id": "usr_admin",
    "name": "Admin Shopedia",
    "email": "admin@shopedia.test",
    "role": "admin"
  },
  "token": "jwt-token"
}
```

Search produk:

```bash
curl "http://localhost:5000/api/products?q=kopi&sort=trending&page=1&limit=12"
```

Tambah ke keranjang:

```bash
curl -X POST http://localhost:5000/api/cart \
  -H "Content-Type: application/json" \
  -d "{\"productId\":1,\"quantity\":2}"
```

Admin dashboard:

```bash
curl http://localhost:5000/api/admin/dashboard \
  -H "Authorization: Bearer <token-admin>"
```

Checkout QRIS:

```bash
curl -X POST http://localhost:5000/api/checkout \
  -H "Content-Type: application/json" \
  -d "{\"paymentProvider\":\"qris\",\"freeShipping\":true,\"voucherCode\":\"GRATISONGKIR\"}"
```

## Docker

```bash
docker compose up --build
```

## Catatan Production

- Ganti dummy datastore ke repository Postgres yang membaca `DATABASE_URL`.
- Gunakan `JWT_SECRET` kuat di `.env`.
- Hubungkan OAuth Google dengan token verification resmi.
- Hubungkan payment adapter ke Midtrans/Xendit SDK/API.
- Hubungkan upload image ke Cloudinary/S3.
- Aktifkan Redis untuk cache search, session blacklist, dan rate limit distributed.
- Tambahkan test integration sebelum deploy production.
