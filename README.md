# Charcoal API Examples

Example apps demonstrating the [Charcoal document search API](https://docs.withcharcoal.com/).

## Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [pnpm](https://pnpm.io/)
- A Charcoal API key ([get one here](https://docs.withcharcoal.com/))

## Examples

| Example | Description |
|---------|-------------|
| [quickstart](./quickstart) | Minimal example — upload documents and search |
| [document-management](./document-management) | Full document CRUD lifecycle |
| [streaming-search](./streaming-search) | Real-time streaming search results |
| [multi-turn-research](./multi-turn-research) | Interactive multi-turn conversational search |
| [filtered-search](./filtered-search) | Search with structured filters |
| [nextjs-search-app](./nextjs-search-app) | Full-stack Next.js search application |

## Getting Started

1. Pick an example and navigate into its directory:
   ```sh
   cd quickstart
   ```
2. Copy the environment template and add your API key:
   ```sh
   cp .env.example .env
   ```
3. Install dependencies and run:
   ```sh
   pnpm install
   pnpm start
   ```
