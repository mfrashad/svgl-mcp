# svgl-mcp

An MCP (Model Context Protocol) server that provides tools for searching and retrieving SVG logos from the [svgl](https://svgl.app) API — a collection of high-quality SVG logos for popular brands, frameworks, and tools.

## Tools

| Tool | Description |
|------|-------------|
| `search_svgs` | Search for SVG logos by name or keyword (e.g. "react", "github") |
| `get_all_svgs` | Get all available SVG logos, with an optional limit |
| `get_svgs_by_category` | Get all SVG logos in a specific category (e.g. "Framework", "Library") |
| `list_categories` | List all available SVG categories with counts |
| `get_svg_code` | Get the raw SVG code for a specific logo, with optional optimization |

## Setup

### Prerequisites

- [Node.js](https://nodejs.org) >= 18
- An MCP-compatible client (e.g. [Claude Code](https://docs.anthropic.com/en/docs/claude-code), [Claude Desktop](https://claude.ai/download))

### Installation

```bash
git clone https://github.com/mfrashad/svgl-mcp.git
cd svgl-mcp
npm install
```

### Configuration

Add the server to your MCP client config.

#### Claude Desktop

Add to `~/Library/Application Support/Claude/claude_desktop_config.json` (macOS) or `%APPDATA%\Claude\claude_desktop_config.json` (Windows):

```json
{
  "mcpServers": {
    "svgl": {
      "command": "npx",
      "args": ["tsx", "src/index.ts"],
      "cwd": "/path/to/svgl-mcp"
    }
  }
}
```

#### Claude Code

```bash
claude mcp add svgl -- npx tsx /path/to/svgl-mcp/src/index.ts
```

## Usage Examples

Once connected, you can ask your AI assistant things like:

- "Search for the React logo"
- "Show me all AI-related logos"
- "What SVG categories are available?"
- "Get the raw SVG code for the GitHub logo"

## Tech Stack

- [Model Context Protocol SDK](https://github.com/modelcontextprotocol/typescript-sdk)
- [Zod](https://zod.dev) for input validation
- [svgl API](https://api.svgl.app) as the data source

## License

MIT
