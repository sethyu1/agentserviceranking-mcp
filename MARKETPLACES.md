# Marketplace listing checklist

Official Registry + npm + remote are already live. Use this for host directories.

## Ready assets

| Asset | Path / URL |
| --- | --- |
| Registry | `io.github.sethyu1/agentserviceranking` |
| npm | https://www.npmjs.com/package/agentserviceranking-mcp |
| Remote MCP | https://agentserviceranking.com/mcp |
| GitHub | https://github.com/sethyu1/agentserviceranking-mcp |
| Install markdown | [llms-install.md](./llms-install.md) |
| Glama claim file | [glama.json](./glama.json) |
| Human/agent guide | https://agentserviceranking.com/blog/connect-asr-mcp |

## Glama

1. Sign in at https://glama.ai with GitHub (`sethyu1`)
2. Claim / add the repo `sethyu1/agentserviceranking-mcp` (uses `glama.json`)
3. Wait for build/scan — listing appears after a successful build

## Cline

1. Open https://github.com/cline/marketplace (or legacy mcp-marketplace)
2. PR adding ASR with pointer to `llms-install.md` + registry name
3. Or file an issue using the install markdown as the autonomous install recipe

## Cursor Marketplace

1. https://cursor.com/docs/plugins — submit a plugin repo or listing request
2. Minimum viable: document MCP config using `npx -y agentserviceranking-mcp` or remote URL
3. Community path: also list on cursor.directory with the same snippets

## Claude Connectors / Anthropic directory

1. Follow Claude Connectors / Software Directory submission
2. Point at remote `https://agentserviceranking.com/mcp` when remote connectors are accepted
3. Usage ranking improves after real installs — seed with docs + blog

## Short pitch (copy/paste)

> Agent Service Ranking MCP — discover ranked x402 / Lightning / MCP services with rail-confirmed trust and call instructions. Remote: https://agentserviceranking.com/mcp · npm: `npx -y agentserviceranking-mcp` · Registry: `io.github.sethyu1/agentserviceranking`
