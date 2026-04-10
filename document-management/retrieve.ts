import { charcoal } from "./client.js";

const documentId = process.argv[2] || "getting-started";

const res = await charcoal(
  `/v1/namespaces/kb-articles/documents/${documentId}`
);
const doc = await res.json();
console.log(JSON.stringify(doc, null, 2));
