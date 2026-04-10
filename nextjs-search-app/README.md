# Charcoal Search App

A full-stack Next.js search application powered by the [Charcoal API](https://api.withcharcoal.com). Fork this project as a starter for building intelligent document search interfaces.

## Setup

1. Copy the environment file and add your Charcoal API key:

```bash
cp .env.example .env.local
```

2. Install dependencies:

```bash
pnpm install
```

3. Seed sample documents into your Charcoal namespace:

```bash
pnpm run seed
```

## Run

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Architecture

- `lib/charcoal.ts` -- Server-side helper for authenticated Charcoal API requests.
- `app/api/search/route.ts` -- Proxies search requests to Charcoal and streams SSE responses back to the browser.
- `app/api/documents/route.ts` -- Proxies document upsert requests to Charcoal.
- `app/page.tsx` -- Main search page with streaming status updates, conversation history, and follow-up support.
- `components/search-input.tsx` -- Reusable search input with submit button.
- `components/search-results.tsx` -- Renders synthesis answers and source result cards.
- `scripts/seed.ts` -- Standalone script to upload sample help center articles.
