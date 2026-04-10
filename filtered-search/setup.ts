import { readFileSync } from "node:fs";
import { charcoal, NAMESPACE } from "./charcoal.js";

const products = JSON.parse(
  readFileSync(new URL("./data/products.json", import.meta.url), "utf-8")
);

console.log(`Upserting ${products.length} products to namespace "${NAMESPACE}"...`);

await charcoal(`/v1/namespaces/${NAMESPACE}/documents`, {
  method: "POST",
  body: JSON.stringify({
    documents: products,
    schema: {
      name: { type: "string", is_searchable: true, is_filterable: false },
      description: { type: "string", is_searchable: true, is_filterable: false },
      category: { type: "string", is_searchable: false, is_filterable: true },
      price: { type: "float", is_searchable: false, is_filterable: true },
      rating: { type: "float", is_searchable: false, is_filterable: true },
      in_stock: { type: "bool", is_searchable: false, is_filterable: true },
    },
  }),
});

console.log("Done. Products uploaded with schema.");
