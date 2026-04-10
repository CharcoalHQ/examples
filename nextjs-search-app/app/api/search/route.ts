import { NextRequest } from "next/server";
import { charcoal, NAMESPACE } from "@/lib/charcoal";

export async function POST(req: NextRequest) {
  const { query, sessionId } = await req.json();

  const body = sessionId
    ? { session_id: sessionId, message: query, stream: true }
    : { objective: query, context: query, stream: true };

  const res = await charcoal(`/v1/namespaces/${NAMESPACE}/search`, {
    method: "POST",
    body: JSON.stringify(body),
  });

  if (!res.body) {
    return new Response("No response body from Charcoal", { status: 502 });
  }

  return new Response(res.body, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
