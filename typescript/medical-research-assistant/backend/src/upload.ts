import { config } from "dotenv";
config({ path: "../../.env" });

import { createClient } from "./charcoal.js";
import drugs from "./data/drugs.json" with { type: "json" };

const apiKey = process.env.CHARCOAL_API_KEY;
if (!apiKey) {
  console.error("CHARCOAL_API_KEY is required. Create a .env file in the project root.");
  process.exit(1);
}

const baseUrl = process.env.CHARCOAL_BASE_URL || "https://api.withcharcoal.com";
const client = createClient(apiKey, baseUrl);

const NAMESPACE = "fda-drug-labels";

const schema = {
  brand_name: { type: "string", is_searchable: true },
  generic_name: { type: "string", is_searchable: true },
  manufacturer: { type: "string", is_filterable: true },
  category: { type: "string", is_filterable: true },
  route: { type: "string", is_filterable: true },
  indications: { type: "string", is_searchable: true },
  warnings: { type: "string", is_searchable: true },
  dosage: { type: "string", is_searchable: true },
  active_ingredients: { type: "string", is_searchable: true },
} as const;

async function main() {
  console.log(`Uploading ${drugs.length} drug labels to namespace "${NAMESPACE}"...`);

  const result = await client.upsertDocuments(NAMESPACE, drugs, schema);

  console.log(`Done. ${result.documents_upserted} documents upserted.`);
}

main().catch((err) => {
  console.error("Upload failed:", err);
  process.exit(1);
});
