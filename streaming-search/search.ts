export {};

const CHARCOAL_API_URL = "https://api.withcharcoal.com";
const CHARCOAL_API_KEY = process.env.CHARCOAL_API_KEY;

if (!CHARCOAL_API_KEY) {
  console.error("Missing CHARCOAL_API_KEY environment variable");
  process.exit(1);
}

const query = process.argv[2] || "What are recent advances in machine learning?";
console.log(`Searching: ${query}\n`);

const res = await fetch(`${CHARCOAL_API_URL}/v1/namespaces/research-papers/search`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${CHARCOAL_API_KEY}`,
  },
  body: JSON.stringify({
    objective: query,
    context: `Searching research papers for: ${query}`,
    stream: true,
  }),
});

if (!res.ok) {
  const body = await res.text();
  throw new Error(`Charcoal API error ${res.status}: ${body}`);
}

const reader = res.body!.getReader();
const decoder = new TextDecoder();
let buffer = "";

while (true) {
  const { done, value } = await reader.read();
  if (done) break;
  buffer += decoder.decode(value, { stream: true });

  const parts = buffer.split("\n\n");
  buffer = parts.pop() || "";

  for (const part of parts) {
    const lines = part.split("\n");
    let eventType = "";
    let data = "";
    for (const line of lines) {
      if (line.startsWith("event: ")) eventType = line.slice(7);
      if (line.startsWith("data: ")) data = line.slice(6);
    }
    if (!eventType || !data) continue;

    if (eventType === "status") {
      const parsed = JSON.parse(data);
      console.log(`[status] ${parsed.message}`);
    } else if (eventType === "session_result") {
      const result = JSON.parse(data);
      console.log(`\nSynthesis:\n${result.synthesis}\n`);
      if (result.results) {
        console.log("Results:");
        for (const r of result.results) {
          console.log(`\n- ${r.finding}`);
          if (r.excerpts) {
            for (const excerpt of r.excerpts) {
              console.log(`  > ${excerpt}`);
            }
          }
        }
      }
    } else if (eventType === "error") {
      const parsed = JSON.parse(data);
      console.error(`[error] ${parsed.code}`);
      process.exit(1);
    }
  }
}
