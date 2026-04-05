# Medipoint

Pharmacy/inventory management API with real-time data sync across devices.

## Stack
- **API**: Express 5 + TypeScript (deployed as Vercel serverless functions)
- **Database**: PostgreSQL via Neon (serverless)
- **Real-time**: Pusher Channels (WebSocket broadcast)
- **ORM**: Drizzle + drizzle-zod
- **Monorepo**: pnpm workspaces

## Structure
```
├── artifacts/api-server/     Express API (→ Vercel serverless)
│   ├── api/index.ts          Vercel entry point
│   └── src/
│       ├── app.ts            Express app setup
│       ├── lib/pusher.ts     Pusher broadcaster
│       ├── middleware/       Error handler
│       └── routes/           products, sales, stock-updates, transactions, activity-log, auth
├── lib/db/                   Drizzle ORM + Neon driver
│   └── src/schema/           Table definitions (6 tables)
└── lib/api-client-react/     React hook for real-time sync
    └── src/hooks/
        └── useRealtimeSync.ts
```

## Setup

### 1. Install dependencies
```bash
pnpm install
```

### 2. Environment variables
Copy `.env.example` to `.env` and fill in:
- `DATABASE_URL` from [neon.tech](https://neon.tech)
- `PUSHER_*` keys from [pusher.com](https://pusher.com)

### 3. Push schema to database
```bash
pnpm db:push
```

### 4. Run locally
```bash
pnpm dev
```

### 5. Deploy to Vercel
- Connect this repo on [vercel.com](https://vercel.com)
- Add all env vars from `.env.example` in Vercel dashboard
- Push to `main` — auto-deploys

## Real-time sync usage (frontend)
```tsx
import { useRealtimeSync } from "@workspace/api-client-react";

function ProductsPage() {
  useRealtimeSync(["products", "sales"]); // auto-refetches on any device change
  const { data } = useGetProducts();
  return <ProductList products={data} />;
}
```
