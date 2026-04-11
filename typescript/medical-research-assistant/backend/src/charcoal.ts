// --- Types ---

export interface SearchResult {
  finding: string;
  id: string;
  excerpts: string[];
  attributes?: Record<string, unknown>;
}

export interface SearchResponse {
  session_id: string;
  status: string;
  synthesis: string;
  results: SearchResult[];
  clarification_needed?: {
    question: string;
    options: string[];
  };
}

export interface UpsertResponse {
  documents_upserted: number;
}

export interface SchemaAttribute {
  type: string;
  is_searchable?: boolean;
  is_filterable?: boolean;
}

export type FilterOperator =
  | { $eq: string }
  | { $neq: string }
  | { $in: string[] }
  | { $not_in: string[] }
  | { $contains: string }
  | { $contains_any: string[] }
  | { $glob: string }
  | { $iglob: string }
  | { $gt: number }
  | { $gte: number }
  | { $lt: number }
  | { $lte: number };

export type Filter =
  | { $and: Filter[] }
  | { $or: Filter[] }
  | Record<string, FilterOperator>;

export interface SearchParams {
  objective?: string;
  context?: string;
  session_id?: string;
  message?: string;
  filters?: Filter;
  stream?: boolean;
  include_attributes?: boolean;
}

// --- Client ---

export function createClient(apiKey: string, baseUrl = "https://api.withcharcoal.com") {
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${apiKey}`,
  };

  async function upsertDocuments(
    namespace: string,
    documents: Record<string, unknown>[],
    schema?: Record<string, SchemaAttribute>
  ): Promise<UpsertResponse> {
    const res = await fetch(`${baseUrl}/v1/namespaces/${namespace}/documents`, {
      method: "POST",
      headers,
      body: JSON.stringify({ documents, schema }),
    });
    if (!res.ok) {
      const body = await res.text();
      throw new Error(`Charcoal upsert failed (${res.status}): ${body}`);
    }
    return res.json() as Promise<UpsertResponse>;
  }

  async function search(namespace: string, params: SearchParams): Promise<SearchResponse> {
    const res = await fetch(`${baseUrl}/v1/namespaces/${namespace}/search`, {
      method: "POST",
      headers,
      body: JSON.stringify(params),
    });
    if (!res.ok) {
      const body = await res.text();
      throw new Error(`Charcoal search failed (${res.status}): ${body}`);
    }
    return res.json() as Promise<SearchResponse>;
  }

  async function searchStream(
    namespace: string,
    params: SearchParams
  ): Promise<ReadableStream<Uint8Array>> {
    const res = await fetch(`${baseUrl}/v1/namespaces/${namespace}/search`, {
      method: "POST",
      headers,
      body: JSON.stringify({ ...params, stream: true }),
    });
    if (!res.ok) {
      const body = await res.text();
      throw new Error(`Charcoal search stream failed (${res.status}): ${body}`);
    }
    if (!res.body) {
      throw new Error("No response body from Charcoal stream");
    }
    return res.body;
  }

  return { upsertDocuments, search, searchStream };
}
