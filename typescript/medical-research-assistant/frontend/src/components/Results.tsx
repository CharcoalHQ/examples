import type { SearchResult } from "../types";

interface ResultsProps {
  statusMessages: string[];
  results: SearchResult[];
  synthesis: string;
  isSearching: boolean;
  error: string;
}

export function Results({ statusMessages, results, synthesis, isSearching, error }: ResultsProps) {
  if (error) {
    return <div className="error-message">Error: {error}</div>;
  }

  if (!isSearching && results.length === 0 && !synthesis && statusMessages.length === 0) {
    return (
      <div className="empty-state">
        Enter a search query to find information across FDA drug labels.
      </div>
    );
  }

  return (
    <div>
      {statusMessages.length > 0 && (
        <div className="status-messages">
          {statusMessages.map((msg, i) => (
            <div key={i} className="status-message">
              {msg}
            </div>
          ))}
        </div>
      )}

      {synthesis && (
        <div className="synthesis">
          <h2>Summary</h2>
          <p>{synthesis}</p>
        </div>
      )}

      {results.length > 0 && (
        <div className="results-list">
          {results.map((result, i) => (
            <ResultCard key={result.id || i} result={result} />
          ))}
        </div>
      )}
    </div>
  );
}

function ResultCard({ result }: { result: SearchResult }) {
  const attrs = result.attributes ?? {};
  const brandName = attrs.brand_name as string | undefined;
  const genericName = attrs.generic_name as string | undefined;
  const category = attrs.category as string | undefined;
  const route = attrs.route as string | undefined;
  const manufacturer = attrs.manufacturer as string | undefined;

  const categoryClass = category
    ? `category-${category.toLowerCase()}`
    : "";

  return (
    <div className="result-card">
      <h3>{result.finding}</h3>

      <div className="result-meta">
        {brandName && <span className="meta-tag">{brandName}</span>}
        {genericName && <span className="meta-tag">{genericName}</span>}
        {category && <span className={`meta-tag ${categoryClass}`}>{category}</span>}
        {route && <span className="meta-tag">{route}</span>}
        {manufacturer && <span className="meta-tag">{manufacturer}</span>}
      </div>

      {result.excerpts.length > 0 && (
        <div className="result-excerpts">
          {result.excerpts.map((excerpt, i) => (
            <blockquote key={i}>{excerpt}</blockquote>
          ))}
        </div>
      )}
    </div>
  );
}
