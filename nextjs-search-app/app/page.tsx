"use client";

import { useState } from "react";
import SearchInput from "@/components/search-input";
import SearchResults from "@/components/search-results";
import type { SearchResult } from "@/lib/types";

interface ConversationEntry {
  query: string;
  synthesis: string;
  results: SearchResult[];
}

export default function Home() {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [conversation, setConversation] = useState<ConversationEntry[]>([]);

  async function handleSearch(query: string) {
    setIsSearching(true);
    setStatusMessage("Searching...");

    try {
      const res = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, sessionId }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Search failed: ${text}`);
      }

      const reader = res.body?.getReader();
      if (!reader) throw new Error("No response stream");

      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        let eventType = "";
        for (const line of lines) {
          if (line.startsWith("event: ")) {
            eventType = line.slice(7).trim();
          } else if (line.startsWith("data: ") && eventType) {
            const data = JSON.parse(line.slice(6));
            if (eventType === "status") {
              setStatusMessage(data.message || "Processing...");
            } else if (eventType === "session_result") {
              setSessionId(data.session_id || null);
              setConversation((prev) => [
                ...prev,
                {
                  query,
                  synthesis: data.synthesis || "",
                  results: data.results || [],
                },
              ]);
              setStatusMessage("");
            } else if (eventType === "error") {
              throw new Error(data.code || "Unknown error");
            }
            eventType = "";
          }
        }
      }
    } catch (err) {
      setStatusMessage(
        `Error: ${err instanceof Error ? err.message : "Something went wrong"}`
      );
    } finally {
      setIsSearching(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-12">
      <h1 className="mb-8 text-2xl font-bold text-gray-900">
        Charcoal Search
      </h1>

      {conversation.length === 0 && (
        <SearchInput
          onSubmit={handleSearch}
          placeholder="Ask a question..."
          disabled={isSearching}
        />
      )}

      {statusMessage && (
        <p className="mt-4 text-sm text-gray-400">{statusMessage}</p>
      )}

      <div className="mt-8 space-y-10">
        {conversation.map((entry, i) => (
          <div key={i}>
            <p className="mb-3 text-sm font-medium text-gray-600">
              {entry.query}
            </p>
            <SearchResults
              synthesis={entry.synthesis}
              results={entry.results}
            />
          </div>
        ))}
      </div>

      {conversation.length > 0 && (
        <div className="mt-8">
          <SearchInput
            onSubmit={handleSearch}
            placeholder="Ask a follow-up..."
            disabled={isSearching}
          />
        </div>
      )}
    </div>
  );
}
