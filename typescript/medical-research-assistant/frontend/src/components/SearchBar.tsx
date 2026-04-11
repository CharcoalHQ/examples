import { useState } from "react";
import type { SearchFilters } from "../types";

interface SearchBarProps {
  onSearch: (query: string, filters: SearchFilters) => void;
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [route, setRoute] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    onSearch(query.trim(), { category, route });
  }

  return (
    <div className="search-bar">
      <form onSubmit={handleSubmit}>
        <div className="search-input-group">
          <label htmlFor="search-query">Search</label>
          <input
            id="search-query"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. drugs for high blood pressure with kidney warnings"
          />
        </div>

        <div className="filter-group">
          <label htmlFor="filter-category">Category</label>
          <select
            id="filter-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All</option>
            <option value="OTC">OTC</option>
            <option value="Prescription">Prescription</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="filter-route">Route</label>
          <select id="filter-route" value={route} onChange={(e) => setRoute(e.target.value)}>
            <option value="">All</option>
            <option value="oral">Oral</option>
            <option value="topical">Topical</option>
            <option value="injection">Injection</option>
            <option value="inhalation">Inhalation</option>
            <option value="ophthalmic">Ophthalmic</option>
            <option value="nasal">Nasal</option>
          </select>
        </div>

        <button type="submit">Search</button>
      </form>
    </div>
  );
}
