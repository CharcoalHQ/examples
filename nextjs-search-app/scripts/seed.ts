const CHARCOAL_API_URL = "https://api.withcharcoal.com";
const NAMESPACE = "search-app-docs";

const documents = [
  {
    id: "getting-started",
    title: "Getting Started",
    content:
      "Welcome to our platform. To get started, create an account at our signup page, verify your email, and log in to the dashboard. From there you can create your first project and invite team members.",
    category: "onboarding",
  },
  {
    id: "api-authentication",
    title: "API Authentication",
    content:
      "All API requests require a Bearer token in the Authorization header. You can generate API keys from the Settings page in your dashboard. Keys can be scoped to specific projects or granted full account access.",
    category: "api",
  },
  {
    id: "billing-plans",
    title: "Billing and Plans",
    content:
      "We offer Free, Pro, and Enterprise plans. The Free plan includes 1,000 requests per month. Pro includes 100,000 requests and priority support. Enterprise plans are custom and include SLA guarantees and dedicated infrastructure.",
    category: "billing",
  },
  {
    id: "data-import",
    title: "Importing Data",
    content:
      "You can import data via CSV upload, our REST API, or direct database connection. CSV files should use UTF-8 encoding with headers in the first row. The maximum file size for CSV uploads is 50MB.",
    category: "data",
  },
  {
    id: "search-overview",
    title: "Search Overview",
    content:
      "Our search engine uses semantic understanding to find relevant results. You can search across all documents in a namespace using natural language queries. Results include relevance scores, matched excerpts, and source document references.",
    category: "features",
  },
  {
    id: "team-management",
    title: "Team Management",
    content:
      "Invite team members by email from the Team settings page. Roles include Admin, Editor, and Viewer. Admins can manage billing and team members. Editors can create and modify projects. Viewers have read-only access.",
    category: "account",
  },
  {
    id: "webhooks",
    title: "Webhooks",
    content:
      "Set up webhooks to receive real-time notifications when events occur. Supported events include document.created, document.updated, search.completed, and export.ready. Webhook payloads are signed with HMAC-SHA256 for verification.",
    category: "api",
  },
  {
    id: "rate-limits",
    title: "Rate Limits",
    content:
      "API rate limits depend on your plan. Free plans allow 10 requests per second. Pro plans allow 100 requests per second. Rate limit headers (X-RateLimit-Limit, X-RateLimit-Remaining) are included in every response.",
    category: "api",
  },
  {
    id: "data-export",
    title: "Exporting Data",
    content:
      "Export your data in JSON, CSV, or Parquet format from the dashboard or via the export API endpoint. Large exports are processed asynchronously and you will receive a webhook notification when the file is ready to download.",
    category: "data",
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting Common Issues",
    content:
      "If you receive a 401 error, check that your API key is valid and correctly formatted. For 429 errors, you have exceeded your rate limit -- wait and retry. For 500 errors, check our status page or contact support.",
    category: "support",
  },
];

const schema = {
  id: { type: "string", description: "Unique document identifier" },
  title: { type: "string", description: "Article title" },
  content: { type: "string", description: "Article body text" },
  category: { type: "string", description: "Article category" },
};

async function seed() {
  const apiKey = process.env.CHARCOAL_API_KEY;
  if (!apiKey) {
    console.error("CHARCOAL_API_KEY environment variable is required");
    process.exit(1);
  }

  console.log(`Uploading ${documents.length} documents to namespace "${NAMESPACE}"...`);

  const res = await fetch(
    `${CHARCOAL_API_URL}/v1/namespaces/${NAMESPACE}/documents`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ documents, schema }),
    }
  );

  if (!res.ok) {
    const body = await res.text();
    console.error(`Failed to upload documents: ${res.status} ${body}`);
    process.exit(1);
  }

  const result = await res.json();
  console.log("Upload complete:", JSON.stringify(result, null, 2));
}

seed();
