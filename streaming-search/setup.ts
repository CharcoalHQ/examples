import { readFileSync } from "fs";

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

const papers = JSON.parse(
  readFileSync(new URL("./data/research-papers.json", import.meta.url), "utf-8")
);

await charcoal("/v1/namespaces/research-papers/documents", {
  method: "POST",
  body: JSON.stringify({
    documents: papers,
    schema: {
      title: { type: "string", searchable: true, filterable: false },
      abstract: { type: "string", searchable: true, filterable: false },
      authors: { type: "string", searchable: true, filterable: false },
      year: { type: "int", searchable: false, filterable: true },
      field: { type: "string", searchable: false, filterable: true },
    },
  }),
});

console.log(`Upserted ${papers.length} research papers to namespace "research-papers".`);
