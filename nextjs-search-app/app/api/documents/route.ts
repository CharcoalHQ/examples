import { NextRequest, NextResponse } from "next/server";
import { charcoal, NAMESPACE } from "@/lib/charcoal";

export async function POST(req: NextRequest) {
  const { documents, schema } = await req.json();

  const res = await charcoal(`/v1/namespaces/${NAMESPACE}/documents`, {
    method: "POST",
    body: JSON.stringify({ documents, schema }),
  });

  const data = await res.json();
  return NextResponse.json(data);
}
