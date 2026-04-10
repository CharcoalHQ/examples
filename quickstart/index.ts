export {};

const CHARCOAL_API_URL = "https://api.withcharcoal.com";
const CHARCOAL_API_KEY = process.env.CHARCOAL_API_KEY;

if (!CHARCOAL_API_KEY) {
  console.error("Missing CHARCOAL_API_KEY environment variable");
  process.exit(1);
}

async function charcoal(path: string, options: RequestInit = {}) {
  const res = await fetch(`${CHARCOAL_API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${CHARCOAL_API_KEY}`,
      ...options.headers,
    },
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Charcoal API error ${res.status}: ${body}`);
  }
  return res;
}

await charcoal("/v1/namespaces/quickstart-docs/documents", {
  method: "POST",
  body: JSON.stringify({
    documents: [
      { id: "doc-1", title: "Overview", content: "Charcoal provides intelligent document search powered by AI. It understands natural language queries and returns precise answers." },
      { id: "doc-2", title: "Features", content: "Key features include semantic search, document synthesis, and real-time indexing. Results include relevant excerpts and AI-generated summaries." },
      { id: "doc-3", title: "Getting Started", content: "Upload your documents via the API, then search using natural language objectives. Charcoal handles chunking, embedding, and retrieval automatically." },
    ],
    schema: {
      title: { type: "string", searchable: true },
      content: { type: "string", searchable: true },
    },
  }),
});
console.log("Documents upserted.");

const res = await charcoal("/v1/namespaces/quickstart-docs/search", {
  method: "POST",
  body: JSON.stringify({
    objective: "What are the main features?",
    context: "Looking for key features and capabilities described in the documents",
  }),
});

const data = await res.json();
console.log("\nSynthesis:", data.synthesis);
console.log("\nResults:");
for (const result of data.results) {
  console.log(`\n- ${result.finding}`);
  for (const excerpt of result.excerpts) {
    console.log(`  > ${excerpt}`);
  }
}
