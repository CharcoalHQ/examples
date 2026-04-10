const CHARCOAL_API_URL = "https://api.withcharcoal.com";

export const NAMESPACE = "search-app-docs";

export async function charcoal(path: string, options: RequestInit = {}) {
  const apiKey = process.env.CHARCOAL_API_KEY;
  if (!apiKey) throw new Error("CHARCOAL_API_KEY is not set");
  const res = await fetch(`${CHARCOAL_API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      ...options.headers,
    },
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Charcoal API error ${res.status}: ${body}`);
  }
  return res;
}
