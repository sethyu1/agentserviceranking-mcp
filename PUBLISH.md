# Publish checklist (four layers)

## Status

| Layer | Status |
| --- | --- |
| GitHub public thin client | Done — https://github.com/sethyu1/agentserviceranking-mcp |
| Remote Streamable HTTP | Done — https://agentserviceranking.com/mcp |
| Official MCP Registry | Done (remote) — `io.github.sethyu1/agentserviceranking` |
| GitHub npx (stdio, no npmjs) | Done — `npx -y github:sethyu1/agentserviceranking-mcp` |
| npmjs.org package | Done — https://www.npmjs.com/package/agentserviceranking-mcp (`1.0.0`) |

Backend ranking code is **not** in the public MCP repo — only the thin API client.

## 1. GitHub

https://github.com/sethyu1/agentserviceranking-mcp

## 2. npm (remaining)

```bash
cd packages/mcp
pnpm run build
npm login
npm publish --access public
```

`mcpName` must stay `io.github.sethyu1/agentserviceranking`.

Then re-publish registry so the `packages` entry is attached:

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
