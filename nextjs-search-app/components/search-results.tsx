"use client";

import type { SearchResult } from "@/lib/types";

interface SearchResultsProps {
  synthesis: string;
  results: SearchResult[];
}

export default function SearchResults({
  synthesis,
  results,
}: SearchResultsProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
          Answer
        </h2>
        <p className="text-base leading-7 text-gray-800">{synthesis}</p>
      </div>

      {results.length > 0 && (
        <div>
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
            Sources
          </h2>
          <div className="space-y-3">
            {results.map((result, i) => (
              <div
                key={result.id || i}
                className="rounded-lg border border-gray-200 p-4 shadow-sm"
              >
                <p className="text-sm font-semibold text-gray-900">
                  {result.finding}
                </p>
                {result.excerpts.map((excerpt, j) => (
                  <p key={j} className="mt-2 text-sm leading-6 text-gray-500">
                    {excerpt}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
