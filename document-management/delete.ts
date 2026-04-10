import { charcoal } from "./client.js";

const documentIds = process.argv.slice(2);

if (documentIds.length === 0) {
  console.error("Usage: pnpm delete <id1> [id2] ...");
  process.exit(1);
}

const res = await charcoal("/v1/namespaces/kb-articles/documents/delete", {
  method: "POST",
  body: JSON.stringify({ document_ids: documentIds }),
});

const data = await res.json();
console.log(`Deleted ${data.documents_deleted} documents`);
