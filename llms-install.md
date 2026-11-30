# Install Agent Service Ranking MCP (for Cline / autonomous installers)

Registry: `io.github.sethyu1/agentserviceranking`  
Website: https://agentserviceranking.com  
Docs: https://agentserviceranking.com/llms.txt · https://agentserviceranking.com/blog/connect-asr-mcp.md

## Preferred: remote Streamable HTTP

```text
https://agentserviceranking.com/mcp
```

## Local stdio (npm)

```bash
npx -y agentserviceranking-mcp
```

Cursor / Claude Desktop config:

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

## Tools

- `discover_services` — ranked discovery (rails, category, uptime)
- `get_service` — slug detail + `verification_level`
- `get_stats` — ecosystem / rail-confirmed counts
- `search_catalog` — quick search

## Trust

Prefer `verification_level=rail_confirmed` for permissionless payments. `status=verified` alone means endpoint-alive listing hygiene.
