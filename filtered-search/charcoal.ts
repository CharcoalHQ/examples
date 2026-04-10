const CHARCOAL_API_URL = "https://api.withcharcoal.com";
const CHARCOAL_API_KEY = process.env.CHARCOAL_API_KEY;

if (!CHARCOAL_API_KEY) {
  console.error("Missing CHARCOAL_API_KEY environment variable.");
  console.error("Copy .env.example to .env and fill in your key.");
  process.exit(1);
}

export const NAMESPACE = "product-catalog";

export async function charcoal(path: string, options: RequestInit = {}) {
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
