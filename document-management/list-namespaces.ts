import { charcoal } from "./client.js";

const res = await charcoal("/v1/namespaces");
const namespaces = await res.json();
console.log("Namespaces:");
console.log(JSON.stringify(namespaces, null, 2));
