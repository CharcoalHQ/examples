import { createInterface } from "readline/promises";
import { charcoal } from "./charcoal.js";

interface SearchResult {
  finding: string;
  id: string;
  excerpts: string[];
}

interface SearchResponse {
  session_id: string;
  status: "completed" | "clarification_needed" | "failed";
  synthesis?: string;
  results?: SearchResult[];
  clarification_needed?: {
    question: string;
    options: string[];
  };
}

function displayResults(data: SearchResponse) {
  console.log();

  if (data.status === "completed") {
    if (data.synthesis) {
      console.log("--- Synthesis ---");
      console.log(data.synthesis);
      console.log();
    }
    if (data.results && data.results.length > 0) {
      console.log(`--- Results (${data.results.length}) ---`);
      for (const result of data.results) {
        console.log(`\n[${result.id}] ${result.finding}`);
        for (const excerpt of result.excerpts) {
          console.log(`  > ${excerpt}`);
        }
      }
    }
    console.log();
  } else if (data.status === "clarification_needed") {
    if (data.clarification_needed) {
      console.log("Clarification needed:");
      console.log(data.clarification_needed.question);
      console.log();
      data.clarification_needed.options.forEach((option, i) => {
        console.log(`  ${i + 1}. ${option}`);
      });
      console.log();
    }
  } else {
    console.log("Search failed. Please try again with a different query.");
    console.log();
  }
}

async function handleClarification(
  rl: ReturnType<typeof createInterface>,
  data: SearchResponse,
  sessionId: string
): Promise<{ data: SearchResponse; sessionId: string }> {
  if (data.status !== "clarification_needed") {
    return { data, sessionId };
  }
  const answer = await rl.question("Your response: ");
  const res = await charcoal("/v1/namespaces/earnings-calls/search", {
    method: "POST",
    body: JSON.stringify({ session_id: sessionId, message: answer }),
  });
  const updated: SearchResponse = await res.json();
  displayResults(updated);
  return { data: updated, sessionId: updated.session_id };
}

const rl = createInterface({ input: process.stdin, output: process.stdout });

console.log("Charcoal Multi-Turn Research");
console.log("============================");
console.log(
  "Search through earnings call transcripts with follow-up questions."
);
console.log('Type "exit" or "quit" to end the session.\n');

const objective = await rl.question("Enter your research objective: ");

if (!objective.trim()) {
  console.log("No objective provided. Exiting.");
  rl.close();
  process.exit(0);
}

const initialRes = await charcoal("/v1/namespaces/earnings-calls/search", {
  method: "POST",
  body: JSON.stringify({ objective, context: objective }),
});

let data: SearchResponse = await initialRes.json();
let sessionId = data.session_id;

displayResults(data);
({ data, sessionId } = await handleClarification(rl, data, sessionId));

while (true) {
  const input = await rl.question("Follow-up question (or 'exit' to quit): ");
  const trimmed = input.trim();

  if (trimmed.toLowerCase() === "exit" || trimmed.toLowerCase() === "quit") {
    console.log("Ending research session.");
    break;
  }

  if (!trimmed) {
    continue;
  }

  const res = await charcoal("/v1/namespaces/earnings-calls/search", {
    method: "POST",
    body: JSON.stringify({ session_id: sessionId, message: trimmed }),
  });

  data = await res.json();
  sessionId = data.session_id;

  displayResults(data);
  ({ data, sessionId } = await handleClarification(rl, data, sessionId));
}

rl.close();
