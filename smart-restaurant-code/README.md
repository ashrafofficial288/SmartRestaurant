# Smart Restaurant

Multi-tenant restaurant SaaS. **Status: Phase 1 (foundation) only.** No registration, dashboards, ordering or payments yet.

## Run

```bash
npm ci
cp .env.example .env      # then set DATABASE_URL and DIRECT_URL
npm run db:deploy
npm run db:seed
npm run dev               # health check: /api/health
```

`npm test` writes temporary rows, so point it at a development database only.

## Decisions

- Tenant-owned relations use composite `(id, restaurantId)` foreign keys. Row-Level Security is not yet enabled.
- QR tokens will be derived by HMAC from `QR_TOKEN_SECRET`, so codes can be reprinted while only hashes are stored.
- Starter gets a view-only QR menu; ordering starts at Standard.
