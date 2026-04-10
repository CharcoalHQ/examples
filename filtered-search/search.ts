import { charcoal, NAMESPACE } from "./charcoal.js";

interface SearchResult {
  finding: string;
  id: string;
  excerpts: string[];
}

interface SearchResponse {
  session_id: string;
  status: string;
  synthesis: string;
  results: SearchResult[];
}

async function searchWithFilter(
  title: string,
  objective: string,
  filters: Record<string, unknown>
) {
  console.log(`\n${"=".repeat(60)}`);
  console.log(title);
  console.log("=".repeat(60));
  console.log("Filter:", JSON.stringify(filters, null, 2));
  console.log();

  const res = await charcoal(`/v1/namespaces/${NAMESPACE}/search`, {
    method: "POST",
    body: JSON.stringify({ objective, filters }),
  });

  const data: SearchResponse = await res.json();

  console.log("Synthesis:", data.synthesis);
  console.log(`\nResults (${data.results.length}):`);
  for (const result of data.results) {
    console.log(`  - [${result.id}] ${result.finding}`);
  }
}

await searchWithFilter(
  "1. Simple Equality -- Electronics only",
  "best portable devices",
  { category: { $eq: "electronics" } }
);

await searchWithFilter(
  "2. Price Range -- Under $50",
  "affordable gifts",
  { price: { $lte: 50 } }
);

await searchWithFilter(
  "3. Combined ($and) -- Sports + high rating",
  "top rated equipment",
  {
    $and: [
      { category: { $eq: "sports" } },
      { rating: { $gte: 4.0 } },
    ],
  }
);

await searchWithFilter(
  "4. $in Operator -- Electronics or Home",
  "smart home products",
  { category: { $in: ["electronics", "home"] } }
);

await searchWithFilter(
  "5. $or Operator -- Cheap or highly rated",
  "best deals or highly rated items",
  {
    $or: [
      { price: { $lt: 20 } },
      { rating: { $gte: 4.5 } },
    ],
  }
);

console.log("\nAll searches complete.");
