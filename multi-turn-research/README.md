# Multi-Turn Research

Interactive multi-turn conversational search over earnings call transcripts using the Charcoal API. Demonstrates session-based search where follow-up questions build on previous context, and the API can request clarification when needed.

## Setup

```bash
cp .env.example .env
# Add your Charcoal API key to .env

pnpm install
pnpm run setup
```

## Run

```bash
pnpm run research
```

## Example Interaction

```
Enter your research objective: Which companies reported the strongest revenue growth?

--- Synthesis ---
Several companies reported strong year-over-year revenue growth...

--- Results (3) ---
[ec-007] Stratosphere AI reported 89% ARR growth...
[ec-001] Lumivox Technologies grew revenue 34% YoY...

Follow-up question (or 'exit' to quit): How do their margins compare?

--- Synthesis ---
Comparing gross and operating margins across the top growers...

Follow-up question (or 'exit' to quit): What guidance did they give for 2025?

--- Synthesis ---
Looking at forward guidance from these companies...

Follow-up question (or 'exit' to quit): exit
Ending research session.
```
