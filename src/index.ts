import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const API_BASE = "https://api.svgl.app";

const server = new McpServer({
  name: "svgl",
  version: "1.0.0",
});

async function apiFetch(path: string): Promise<unknown> {
  const res = await fetch(`${API_BASE}${path}`);
  if (!res.ok) {
    throw new Error(`SVGL API error: ${res.status} ${res.statusText}`);
  }
  const contentType = res.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    return res.json();
  }
  return res.text();
}

// 1. Search SVGs
server.tool(
  "search_svgs",
  "Search for SVG logos by name or keyword",
  { query: z.string().describe("Search query (e.g. 'react', 'github')") },
  async ({ query }) => {
    const data = await apiFetch(`?search=${encodeURIComponent(query)}`);
    return {
      content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
    };
  }
);

// 2. Get all SVGs
server.tool(
  "get_all_svgs",
  "Get all available SVG logos, optionally limited",
  { limit: z.number().optional().describe("Max number of SVGs to return") },
  async ({ limit }) => {
    const path = limit ? `?limit=${limit}` : "";
    const data = await apiFetch(path);
    return {
      content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
    };
  }
);

// 3. Get SVGs by category
server.tool(
  "get_svgs_by_category",
  "Get all SVG logos in a specific category",
  { category: z.string().describe("Category name (e.g. 'Framework', 'Library')") },
  async ({ category }) => {
    const data = await apiFetch(`/category/${encodeURIComponent(category)}`);
    return {
      content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
    };
  }
);

// 4. List categories
server.tool(
  "list_categories",
  "List all available SVG categories with counts",
  {},
  async () => {
    const data = await apiFetch("/categories");
    return {
      content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
    };
  }
);

// 5. Get SVG code
server.tool(
  "get_svg_code",
  "Get the raw SVG code for a specific logo",
  {
    path: z.string().describe("SVG filename (e.g. 'adobe.svg')"),
    optimized: z.boolean().default(true).describe("Return optimized SVG (default: true)"),
  },
  async ({ path, optimized }) => {
    const query = optimized ? "" : "?no-optimize";
    const data = await apiFetch(`/svg/${encodeURIComponent(path)}${query}`);
    const text = typeof data === "string" ? data : JSON.stringify(data, null, 2);
    return {
      content: [{ type: "text", text }],
    };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("SVGL MCP server running on stdio");
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
