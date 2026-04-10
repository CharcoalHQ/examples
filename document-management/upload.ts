import fs from "node:fs";
import { charcoal } from "./client.js";

const articles = JSON.parse(
  fs.readFileSync(new URL("./data/articles.json", import.meta.url), "utf-8")
);

const res = await charcoal("/v1/namespaces/kb-articles/documents", {
  method: "POST",
  body: JSON.stringify({
    documents: articles,
    schema: {
      title: { type: "string", is_searchable: true, is_filterable: false },
      content: { type: "string", is_searchable: true, is_filterable: false },
      category: { type: "string", is_searchable: false, is_filterable: true },
      author: { type: "string", is_searchable: false, is_filterable: true },
    },
  }),
});

const data = await res.json();
console.log(`Upserted ${data.documents_upserted} documents`);
