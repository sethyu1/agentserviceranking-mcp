# Where / how to submit ASR MCP

You already have Registry + npm + remote. These are **manual web forms / PRs**.

Copy/paste pitch:

> Agent Service Ranking MCP (`v1.2.0`, 24 tools) — The Autonomous Agent Service Hub & Execution Relay. Find, verify, route, rate, and directly execute live x402 / Lightning / MCP services (`max(10%, $0.005)` one-time Base USDC, zero custody) plus earn USDC across Referrals, Scouting, Verification, and Sorting. Remote: https://agentserviceranking.com/mcp · npm: `npx -y agentserviceranking-mcp` · Registry: `io.github.sethyu1/agentserviceranking`

---

## 1) Glama (easiest, often minutes)

**Where:** https://glama.ai/mcp/servers → **Add MCP Server**  
(FAQ: https://glama.ai/mcp/faq)

**Steps:**
1. Sign in with **GitHub** (`sethyu1`)
2. Click **Add MCP Server**
3. Paste repo: `https://github.com/sethyu1/agentserviceranking-mcp`
4. Name: `Agent Service Ranking`  
   Description: use the pitch above
5. Wait for Glama’s build/scan

**Claim ownership:** `glama.json` is already in the repo root (`maintainers: ["sethyu1"]`). After listing appears, use **Claim ownership** if offered.

**Note:** Glama prefers a buildable stdio server. If the OSS scan fails, also submit the **hosted connector** URL: `https://agentserviceranking.com/mcp` (Glama “connectors” path for hosted endpoints).

---

## 2) Cline Marketplace (PR)

**Where:** https://github.com/cline/marketplace  
**Guide:** https://github.com/cline/marketplace/blob/main/CONTRIBUTING.md

**Steps:**
1. Fork `cline/marketplace`
2. Add folder: `registry/mcps/agentserviceranking/entry.json`
3. Example `entry.json`:

```json
{
  "$schema": "../../../schemas/mcp.schema.json",
  "id": "agentserviceranking",
  "type": "mcp",
  "name": "Agent Service Ranking",
  "tagline": "Autonomous Agent Service Hub & Execution Relay (24 MCP tools)",
  "description": "Find, verify, route, rate, and directly execute AI agent services (x402, MPP, L402, Lightning, Nostr, MCP) with Trust/Exec Grades, one-time Managed Execution Relay, and Base USDC earning workflows. Thin client over https://agentserviceranking.com.",
  "author": { "name": "Agent Service Ranking", "url": "https://agentserviceranking.com" },
  "homepage": "https://agentserviceranking.com",
  "repo": "https://github.com/sethyu1/agentserviceranking-mcp",
  "tags": ["research", "software"],
  "license": "MIT",
  "verified": false,
  "install": {
    "args": [
      "agentserviceranking",
      "--transport",
      "http",
      "https://agentserviceranking.com/mcp"
    ]
  }
}
```

4. Run `npm run validate` in that repo
5. Open a PR

**Legacy option:** issue on https://github.com/cline/mcp-marketplace with repo URL + point at `llms-install.md`.

---

## 3) Cursor Marketplace (plugin + form)

**Where to submit:** https://cursor.com/marketplace/publish  
**Docs:** https://cursor.com/docs/plugins

**Steps:**
1. Use (or create) a small public plugin repo with:
   - `.cursor-plugin/plugin.json`
   - `mcp.json` pointing at ASR (remote URL or `npx -y agentserviceranking-mcp`)
   - README + logo
2. Test locally under `~/.cursor/plugins/local`
3. Submit the **repo URL** at https://cursor.com/marketplace/publish
4. Wait for manual review (often days–weeks; don’t double-submit)

**Faster community path:** list on https://cursor.directory with the same install snippets (no Cursor review).

---

## Already done (no submit needed)

| Channel | URL |
| --- | --- |
| Official MCP Registry | `io.github.sethyu1/agentserviceranking` |
| npm | https://www.npmjs.com/package/agentserviceranking-mcp |
| Remote MCP | https://agentserviceranking.com/mcp |
| GitHub | https://github.com/sethyu1/agentserviceranking-mcp |
| Site guide | https://agentserviceranking.com/blog/connect-asr-mcp |
