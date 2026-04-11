# Medical Research Assistant

A browser-based search interface for FDA drug labels, powered by the [Charcoal](https://withcharcoal.com) agentic search API. Loads ~100 drug labels into a Charcoal namespace and provides streaming search with filters.

## What This Does

- Uploads ~100 realistic FDA drug labels (OTC and prescription) to a Charcoal document collection
- Provides a React frontend with search input, category/route filters, and streaming results
- Fastify backend proxies SSE search streams from the Charcoal API to the browser

## Prerequisites

- Node.js 18+
- [pnpm](https://pnpm.io/)
- A [Charcoal API key](https://withcharcoal.com)

## Setup

```bash
# Install backend dependencies
cd backend && pnpm install

# Install frontend dependencies
cd ../frontend && pnpm install
```

Create a `.env` file in the project root:

```
CHARCOAL_API_KEY=your-api-key-here
CHARCOAL_BASE_URL=https://api.withcharcoal.com
PORT=3001
```

Upload drug labels to Charcoal:

```bash
pnpm upload
```

## Running in Development

Start the backend (port 3001):

```bash
pnpm dev
```

In a second terminal, start the frontend dev server (port 5173, proxies API to 3001):

```bash
pnpm dev:frontend
```

Open http://localhost:5173.

## Building for Production

```bash
pnpm build:frontend
pnpm start
```

The Fastify server serves the built frontend and the API on port 3001.

## Usage

1. Type a natural language query like "drugs that interact with blood thinners"
2. Optionally filter by category (OTC / Prescription) or route (oral, topical, etc.)
3. Click Search to see streaming status updates followed by results

## API Features Demonstrated

- **Streaming search** (`stream: true`) with SSE pass-through
- **Filters** (`$eq`, `$and`) on category and route attributes
- **include_attributes** to return document metadata with results
- **Upsert with schema** defining searchable and filterable fields

## Project Structure

```
├── backend/
│   ├── src/
│   │   ├── charcoal.ts     ← fetch wrapper + SSE stream pass-through
│   │   ├── upload.ts       ← upload drugs.json to Charcoal
│   │   ├── server.ts       ← Fastify: /api/search proxy + static serve
│   │   └── data/drugs.json ← ~100 FDA drug labels
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── main.tsx
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── hooks/use-search.ts
│   │   └── components/
│   │       ├── SearchBar.tsx
│   │       └── Results.tsx
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── package.json
├── .env.example
└── README.md
```
