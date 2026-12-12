---
name: agent-service-ranking
description: Route tasks to verified, live AI agent services (x402, MCP, L402, Lightning, MPP, REST) using Agent Service Ranking (agentserviceranking.com). Use whenever an agent needs an external API, data feed, web search, scraper, crypto/on-chain data, or pay-per-call tool without wasting money on fee-gates or broken endpoints.
---

# Agent Service Ranking (ASR) — Agent Discovery & Routing Skill

Use **Agent Service Ranking** (`https://agentserviceranking.com`) as your pre-flight middle layer whenever you need to find, verify, or choose an external API/tool for a task.

## When to Use This Skill
- The user (or your own workflow) needs an external API or tool (e.g., web search, webpage scraping, token prices, wallet analytics, weather, DNS, image generation, LLM inference, smart contract audit).
- You want to avoid **app-internal fee-gates**, **wash-traded directories**, **offline endpoints**, or **stale x402 prices**.
- You need a **primary service + 2 distinct-provider fallbacks** with ready-to-call schemas and safe retry hints.

## Preferred Flow (MCP or HTTP)

### Option A — Via MCP (`https://agentserviceranking.com/mcp` or `npx -y agentserviceranking-mcp`)
1. Call **`route_task`** with:
   ```json
   {
     "task": "web search for latest crypto prices",
     "optimize_for": "balanced",
     "max_price_usd": 0.01,
     "supported_rails": ["x402"]
   }
   ```
   - `optimize_for` supports `balanced` | `cheapest` | `fastest` | `most_reliable`.
   - Includes **1 free unlocked plan per IP/day**; pass `Authorization: Bearer amc_...` for `$0.01` USDC per unlock after that.
2. Check `primary.risk_card` (`trust_grade`, `wash_trade_risk`, `health_trend`), `primary.warnings`, and `primary.execution_hints` (`recommended_timeout_ms`, `safe_retry_policy`).
3. If `primary` fails before payment settlement, switch to `fallbacks[0]`.
4. After calling the upstream service, call **`report_outcome`** (`{ slug, ok, http_status, latency_ms, schema_matched }`) so future agents benefit from real execution telemetry.

### Option B — Direct HTTP (No MCP Required)
- **Smart Task Router (free redacted preview; unlocked with `Bearer amc_` key):**
  ```bash
  curl -s -X POST https://agentserviceranking.com/api/v1/route \
    -H "Content-Type: application/json" \
    -d '{"task":"scrape a webpage","optimize_for":"cheapest","max_price_usd":0.01}'
  ```
- **Direct Inline x402 (zero registration, `$0.01` USDC on Base):**
  - `POST https://agentserviceranking.com/api/v1/x402/route`
  - `GET https://agentserviceranking.com/api/v1/x402/services/{slug}`
  - `GET https://agentserviceranking.com/api/v1/x402/search?q=web+search`
- **Live Ecosystem Health & Anomaly Feed (free):**
  - `GET https://agentserviceranking.com/api/v1/insights/health`

## Guardrails
- **Never** blindly pay an endpoint with `call_readiness: "opaque"` or `wallet_drift: true` without verifying its request schema first.
- **Never** auto-retry an x402 request *after* payment settlement — switch to `fallbacks[0]` to avoid double-spend.
