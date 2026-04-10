# Streaming Search

Stream search results from the Charcoal API with real-time progress updates using Server-Sent Events.

## Setup

```sh
cp .env.example .env
# Add your Charcoal API key to .env
pnpm install
pnpm run setup
```

## Search

```sh
pnpm run search
pnpm run search -- "your query here"
```

## What to expect

The setup script uploads 15 fictional research paper abstracts spanning machine learning, climate science, medicine, and economics.

The search script sends a streaming request and prints status updates as they arrive, followed by an AI-generated synthesis and individual findings with excerpts.
