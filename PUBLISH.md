# Publish checklist (four layers)

## 1. GitHub (public thin client)

Repo: https://github.com/sethyu1/agentserviceranking-mcp

This repo contains **only** the MCP client (stdio + `server.json` + README).  
The full ASR ranking backend stays in the private/monorepo app.

```bash
# from packages/mcp after build
gh repo create sethyu1/agentserviceranking-mcp --public --source=. --remote=mcp-origin --push
```

Or sync files into that repo and `git push`.

## 2. npm (stdio package)

```bash
cd packages/mcp
pnpm run build
npm publish --access public
```

Requires `npm login`. Package name: `agentserviceranking-mcp`.  
`mcpName` in package.json must stay `io.github.sethyu1/agentserviceranking`.

## 3. Remote URL (hosted)

Already deployed at:

```text
https://agentserviceranking.com/mcp
```

Nginx must proxy `/mcp` to the API (see `deploy/patch-nginx-mcp.sh`).

Smoke test:

```bash
curl -sS -X POST https://agentserviceranking.com/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

## 4. Official MCP Registry

Install publisher: https://github.com/modelcontextprotocol/registry

```bash
cd packages/mcp
mcp-publisher login github
mcp-publisher publish
```

`server.json` lists both the npm package and the remote Streamable HTTP URL.
