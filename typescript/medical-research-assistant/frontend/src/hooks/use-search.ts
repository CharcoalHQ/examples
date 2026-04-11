import { useEffect, useRef, useState } from "react";
import type { SearchFilters, SearchResult } from "../types";

export function useSearch(query: string, filters: SearchFilters) {
  const [statusMessages, setStatusMessages] = useState<string[]>([]);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [synthesis, setSynthesis] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [sessionId, setSessionId] = useState("");
  const [error, setError] = useState("");
  const eventSourceRef = useRef<EventSource | null>(null);

  useEffect(() => {
    if (!query.trim()) return;

    // Clean up previous connection
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
    }

    setStatusMessages([]);
    setResults([]);
    setSynthesis("");
    setError("");
    setIsSearching(true);

    const params = new URLSearchParams({ q: query });
    if (filters.category) params.set("category", filters.category);
    if (filters.route) params.set("route", filters.route);

    const es = new EventSource(`/api/search?${params.toString()}`);
    eventSourceRef.current = es;

    es.addEventListener("status", (e) => {
      try {
        const data = JSON.parse(e.data);
        setStatusMessages((prev) => [...prev, data.message]);
      } catch {
        // ignore parse errors
      }
    });

    es.addEventListener("session_result", (e) => {
      try {
        const data = JSON.parse(e.data);
        setResults(data.results ?? []);
        setSynthesis(data.synthesis ?? "");
        setSessionId(data.session_id ?? "");
        setIsSearching(false);
      } catch {
        // ignore parse errors
      }
    });

    es.addEventListener("error", (e) => {
      if (e instanceof MessageEvent) {
        try {
          const data = JSON.parse(e.data);
          setError(data.code || "Unknown error");
        } catch {
          setError("Connection error");
        }
      } else {
        setError("Connection error");
      }
      setIsSearching(false);
      es.close();
    });

    return () => {
      es.close();
      eventSourceRef.current = null;
    };
  }, [query, filters.category, filters.route]);

  return { statusMessages, results, synthesis, isSearching, sessionId, error };
}
