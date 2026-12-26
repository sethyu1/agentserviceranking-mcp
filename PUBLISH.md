# Publish checklist (four layers)

## Status

| Layer | Status |
| --- | --- |
| GitHub public thin client | Ready for `1.4.0` (`27` tools) — https://github.com/sethyu1/agentserviceranking-mcp |
| Remote Streamable HTTP | Live (`1.4.0`, `27` tools) — https://agentserviceranking.com/mcp |
| Official MCP Registry | Listed — `io.github.sethyu1/agentserviceranking` (run `mcp-publisher publish` after npm `1.4.0`) |
| GitHub npx (stdio, no npmjs) | Available — `npx -y github:sethyu1/agentserviceranking-mcp` |
| npmjs.org package | Publish `1.4.0` via `npm publish` — https://www.npmjs.com/package/agentserviceranking-mcp |

Backend ranking code, execution hot wallets, and verifiers are **not** in the public MCP repo — only the thin API client (`27` tools including Official ASR Agent Mail `mail_create_inbox` / `mail_list_messages` / `mail_send_email`, Managed Execution Relay `quote_execution` / `execute_service`, Semantic Sorting, Scout/Verifier workflows, and `get_earning_guide`).

## 1. GitHub

https://github.com/sethyu1/agentserviceranking-mcp

## 2. npm (`1.4.0` update)

```bash
cd packages/mcp
pnpm run build
npm login
npm publish --access public
```

`mcpName` must stay `io.github.sethyu1/agentserviceranking`.

Then re-publish registry so `server.json` (`1.4.0`) + `packages` metadata stay in sync:

```bash
mcp-publisher login github -token <PAT>
mcp-publisher publish   # uses full server.json with packages + remotes
```

## 3. Remote URL

```text
https://agentserviceranking.com/mcp
```

```bash
curl -sS -X POST https://agentserviceranking.com/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"smoke","version":"0.0.1"}}}'
```

## 4. Official MCP Registry

Already listed: https://registry.modelcontextprotocol.io  
Name: `io.github.sethyu1/agentserviceranking`
