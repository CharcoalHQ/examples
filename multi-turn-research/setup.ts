import { readFileSync } from "fs";
import { charcoal } from "./charcoal.js";

const documents = JSON.parse(
  readFileSync(new URL("./data/earnings-calls.json", import.meta.url), "utf-8")
);

console.log(`Upserting ${documents.length} earnings call transcripts...`);

await charcoal("/v1/namespaces/earnings-calls/documents", {
  method: "POST",
  body: JSON.stringify({
    documents,
    schema: {
      company: { type: "string", searchable: true, filterable: true },
      quarter: { type: "string", searchable: false, filterable: true },
      date: { type: "string", searchable: false, filterable: true },
      content: { type: "string", searchable: true, filterable: false },
      speaker: { type: "string", searchable: false, filterable: true },
    },
  }),
});

console.log(
  `Successfully upserted ${documents.length} documents to namespace "earnings-calls".`
);
