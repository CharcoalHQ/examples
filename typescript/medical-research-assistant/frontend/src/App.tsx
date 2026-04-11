import { useState } from "react";
import { SearchBar } from "./components/SearchBar";
import { Results } from "./components/Results";
import { useSearch } from "./hooks/use-search";
import type { SearchFilters } from "./types";

export default function App() {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<SearchFilters>({ category: "", route: "" });

  const search = useSearch(query, filters);

  function handleSearch(q: string, f: SearchFilters) {
    setFilters(f);
    setQuery(q);
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Drug Label Search</h1>
        <p className="subtitle">
          Search FDA drug labels powered by{" "}
          <a href="https://withcharcoal.com" target="_blank" rel="noreferrer">
            Charcoal
          </a>
        </p>
      </header>

      <SearchBar onSearch={handleSearch} />
      <Results
        statusMessages={search.statusMessages}
        results={search.results}
        synthesis={search.synthesis}
        isSearching={search.isSearching}
        error={search.error}
      />
    </div>
  );
}
