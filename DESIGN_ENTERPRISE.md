# Shopedia Enterprise Marketplace Architecture

## Tujuan
Menyiapkan marketplace modern dengan fitur enterprise seperti AI chatbot, voice/image search, subscription, campaign management, fraud detection, multi-warehouse, invoice automation, analytics, dan microservices-ready architecture.

## Prinsip Arsitektur
- Clean architecture: `routes -> controllers -> services -> repository -> data`.
- Modular design: setiap domain bisnis dipisahkan menjadi modul terpisah.
- Scalable folder structure: `server/src/modules/<domain>/{*.routes.js,*.controller.js,*.service.js,*.repository.js}`.
- Production-ready: rate limiting, helmet, secure JSON parsing, role-based access control, audit trail, health endpoint.
- API documentation: OpenAPI spec tersedia di `server/openapi.yaml`.

## Folder Struktur Enterprise
```
pern-shopee/
  server/
    src/
      config/
      data/
      middlewares/
      modules/
        auth/
        catalog/
        cart/
        orders/
        seller/
        admin/
        payments/
        shipping/
        analytics/
        ai/
        affiliate/
        notifications/
        realtime/
        search/
        chatbot/
        subscription/
        fraud/
        campaign/
        warehouse/
      app.js
    db.sql
    db-enterprise.sql
    openapi.yaml
  client/
    src/
      app/
      components/
      features/
        auth/
        cart/
        marketplace/
        enterprise/
      hooks/
      pages/
        EnterprisePage.jsx
      lib/
```

## Database Schema Enterprise
- `users`, `seller_profiles`, `products`, `orders`, `payments`, `reviews` untuk marketplace dasar.
- `subscription_plans`, `subscriptions` untuk model premium seller.
- `campaigns` untuk campaign management, seller ads, dan analytics.
- `warehouse_locations`, `warehouse_inventory` untuk smart warehouse dan stock sync.
- `fraud_events` untuk anti-fraud detection, review scoring, dan audit.
- `invoices` untuk auto invoice PDF dan accounting integration.
- `audit_trail` untuk audit trail dan compliance.

## Backend API Modular
- `search` module: advanced text/voice/image search.
- `chatbot` module: customer service AI chatbot.
- `subscription` module: premium plan management.
- `fraud` module: fraud alert and risk scoring.
- `campaign` module: campaign creation, performance, bidding analytics.
- `warehouse` module: multi-warehouse inventory and stock reservation.

## Frontend Enterprise Pages
- `EnterprisePage.jsx`: portal analytics enterprise untuk merchant dan admin.
- `store/enterpriseSlice.js`: state management untuk enterprise summary.
- `AppShell.jsx`: menampilkan navigasi enterprise.

## Deployment & Observability
- `docker-compose.yml` sudah menyediakan PostgreSQL dan Redis.
- Tambahkan service monitoring seperti Prometheus, Grafana, RabbitMQ, dan Elasticsearch untuk deployment enterprise.
- Siapkan pipeline CI/CD untuk lint, build, unit test, integration test, dan vulnerability scan.

## Secure Coding Recommendation
- Simpan `JWT_SECRET`, API keys, dan database credentials di environment.
- Gunakan HTTP-only cookies atau bearer token aman untuk autentikasi.
- Validasi input di controller/service.
- Batasi ukuran payload JSON.
- Aktifkan helmet, CORS origin allowlist, dan rate limiting.
- Audit setiap aksi penting di `audit_trail`.
