# Agent Service Ranking MCP

Public **Model Context Protocol** server for [Agent Service Ranking](https://agentserviceranking.com).

This package is a **thin client**. It only calls the public HTTP API. It does **not** include the ranking database, scrapers, or verifier workers.

## Tools

| Tool | What it does |
| --- | --- |
| `discover_services` | Ranked discovery with filters (rail, category, uptime, …) |
| `get_service` | Full profile by slug |
| `get_stats` | Ecosystem stats + rail-confirmed counts |
| `search_catalog` | Quick search |

## Install / run (stdio → npm)

```bash
npx -y agentserviceranking-mcp
```

Optional env:

```bash
ASR_API_BASE=https://agentserviceranking.com   # default
ASR_API_KEY=amc_...                            # optional metered agent key
```

### Cursor / Claude Desktop (stdio)

```json
{
  "mcpServers": {
    "agentserviceranking": {
      "command": "npx",
      "args": ["-y", "agentserviceranking-mcp"],
      "env": {
        "ASR_API_BASE": "https://agentserviceranking.com"
      }
    }
  }
}
```

## Remote MCP (no install)

Streamable HTTP:

```text
https://agentserviceranking.com/mcp
```

Same tools; hosted by ASR. No ranking source code is shipped to the client.

## Official MCP Registry

Registry name: `io.github.sethyu1/agentserviceranking`

Metadata: [`server.json`](./server.json)

## HTTP API (source of truth)

- Discover: `GET https://agentserviceranking.com/api/v1/discover`
- Docs: `https://agentserviceranking.com/llms.txt`

## License

MIT
