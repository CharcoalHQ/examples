# Document Management

CRUD operations for the Charcoal API using the `kb-articles` namespace.

## Setup

```bash
cp .env.example .env
# Add your Charcoal API key to .env
pnpm install
```

## Scripts

Run in order:

1. **Upload documents** -- upserts 10 knowledge base articles with schema definitions.

   ```bash
   pnpm upload
   ```

2. **List namespaces** -- lists all namespaces in your account.

   ```bash
   pnpm list
   ```

3. **Retrieve a document** -- fetches a single document by ID (defaults to `getting-started`).

   ```bash
   pnpm retrieve
   pnpm retrieve authentication
   ```

4. **Delete documents** -- deletes one or more documents by ID.

   ```bash
   pnpm delete billing troubleshooting
   ```
