export interface SearchResult {
  finding: string;
  id: string;
  excerpts: string[];
  attributes?: Record<string, unknown>;
}

export interface SearchFilters {
  category: string;
  route: string;
}
