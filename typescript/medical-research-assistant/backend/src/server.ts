import { config } from "dotenv";
config({ path: "../../.env" });

import Fastify from "fastify";
import cors from "@fastify/cors";
import fstatic from "@fastify/static";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createClient, type Filter } from "./charcoal.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const PORT = Number(process.env.PORT) || 3001;
const apiKey = process.env.CHARCOAL_API_KEY ?? "";
const baseUrl = process.env.CHARCOAL_BASE_URL || "https://api.withcharcoal.com";

const client = createClient(apiKey, baseUrl);
const NAMESPACE = "fda-drug-labels";

const app = Fastify({ logger: true });

await app.register(cors, { origin: true });

// --- Search route ---

app.get<{
  Querystring: {
    q?: string;
    category?: string;
    route?: string;
    session_id?: string;
    message?: string;
  };
}>("/api/search", async (request, reply) => {
  const { q, category, route, session_id, message } = request.query;

  if (!q && !session_id) {
    return reply.status(400).send({ error: "q or session_id is required" });
  }

  if (!apiKey) {
    return reply.status(500).send({ error: "CHARCOAL_API_KEY is not configured" });
  }

  // Build filters
  const conditions: Filter[] = [];
  if (category) conditions.push({ category: { $eq: category } });
  if (route) conditions.push({ route: { $eq: route } });
  const filters: Filter | undefined =
    conditions.length > 1
      ? { $and: conditions }
      : conditions.length === 1
        ? conditions[0]
        : undefined;

  try {
    let stream: ReadableStream<Uint8Array>;

    if (session_id && message) {
      stream = await client.searchStream(NAMESPACE, {
        session_id,
        message,
        stream: true,
        include_attributes: true,
        filters,
      });
    } else {
      stream = await client.searchStream(NAMESPACE, {
        objective: q!,
        context: "Search FDA drug label database",
        stream: true,
        include_attributes: true,
        filters,
      });
    }

    reply.raw.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    });

    const reader = stream.getReader();
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        reply.raw.write(value);
      }
    } finally {
      reader.releaseLock();
    }

    reply.raw.end();
  } catch (err) {
    const errMessage = err instanceof Error ? err.message : "Unknown error";
    request.log.error({ err }, "Search failed");

    if (!reply.raw.headersSent) {
      return reply.status(502).send({ error: errMessage });
    }
    reply.raw.end();
  }
});

// --- Static file serving (production) ---

const frontendDist = path.join(__dirname, "../../frontend/dist");
try {
  await app.register(fstatic, {
    root: frontendDist,
    wildcard: false,
  });

  app.setNotFoundHandler((_request, reply) => {
    return reply.sendFile("index.html");
  });
} catch {
  app.log.info("Frontend dist not found — skipping static file serving");
}

// --- Start ---

app.listen({ port: PORT, host: "0.0.0.0" }, (err) => {
  if (err) {
    app.log.error(err);
    process.exit(1);
  }
  console.log(`Server listening on http://localhost:${PORT}`);
});
