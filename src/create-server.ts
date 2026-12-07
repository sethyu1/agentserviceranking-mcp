import { McpServer } from '@modelcontextprotocol/server';
import { z } from 'zod/v4';
import {
  createHttpBackend,
  defaultPublicBaseUrl,
  type AsrBackend,
  type DiscoverParams,
} from './backend.js';

const SERVER_NAME = 'agentserviceranking';
const SERVER_VERSION = '1.0.0';

function asText(data: unknown): { content: Array<{ type: 'text'; text: string }> } {
  return {
    content: [
      {
        type: 'text',
        text: typeof data === 'string' ? data : JSON.stringify(data, null, 2),
      },
    ],
  };
}

export function registerAsrTools(server: McpServer, backend: AsrBackend): void {
  server.registerTool(
    'discover_services',
    {
      description:
        'Ranked discovery of AI agent services (x402, MPP, L402, Lightning, Nostr, MCP). Returns match reasons and call instructions.',
      inputSchema: z.object({
        q: z.string().optional().describe('Free-text query'),
        category: z.string().optional().describe('Category slug, e.g. research, payments-defi'),
        payment_rail: z
          .string()
          .optional()
          .describe('Comma-separated rails: x402,mpp,l402,lightning,nostr_zap,nostr_dvm'),
        protocol: z.string().optional().describe('mcp | rest | a2a | ...'),
        tags: z
          .string()
          .optional()
          .describe('Comma-separated tags ANDed, e.g. rail-x402,web-search,llm-chat'),
        verified_only: z.boolean().optional().describe('Only status=verified listings'),
        min_uptime: z.number().optional().describe('Minimum 24h uptime percent'),
        limit: z.number().int().min(1).max(50).optional().describe('Max results (default 10)'),
      }),
    },
    async (args) => {
      const params: DiscoverParams = {
        q: args.q,
        category: args.category,
        payment_rail: args.payment_rail,
        protocol: args.protocol,
        tags: args.tags,
        verified_only: args.verified_only,
        min_uptime: args.min_uptime,
        limit: args.limit,
      };
      return asText(await backend.discover(params));
    }
  );

  server.registerTool(
    'get_service',
    {
      description:
        'Full service profile by slug: endpoint, rails, auth, trust, agent_guide, tags, protocol_profiles (cheat sheets).',
      inputSchema: z.object({
        slug: z.string().min(1).describe('Service slug, e.g. x402-ax1-q-verdict'),
      }),
    },
    async ({ slug }) => asText(await backend.getService(slug))
  );

  server.registerTool(
    'get_protocol',
    {
      description:
        'Protocol/rail cheat sheet for agents: how payment works, needs, failure modes, capability_tags. Slugs: x402, mpp, l402, lightning, nostr_zap, nostr_dvm, mcp, pay_per_call_http.',
      inputSchema: z.object({
        slug: z
          .string()
          .min(1)
          .describe('Protocol profile slug, e.g. x402 or mcp'),
      }),
    },
    async ({ slug }) => asText(await backend.getProtocol(slug))
  );

  server.registerTool(
    'list_protocols',
    {
      description: 'List all ASR protocol profiles (payment rails + MCP) with multi-tags and cheat sheets.',
      inputSchema: z.object({}),
    },
    async () => asText(await backend.listProtocols())
  );

  server.registerTool(
    'get_stats',
    {
      description:
        'Ecosystem stats: permissionless counts, rail_confirmed vs listed, rail_counts, trending, newly added.',
      inputSchema: z.object({}),
    },
    async () => asText(await backend.getStats())
  );

  server.registerTool(
    'search_catalog',
    {
      description: 'Quick catalog search across names, tags, endpoints, and rails.',
      inputSchema: z.object({
        q: z.string().min(1).describe('Search query'),
        limit: z.number().int().min(1).max(20).optional().describe('Max hits (default 8)'),
      }),
    },
    async ({ q, limit }) => asText(await backend.search(q, limit))
  );
}

export function createAsrMcpServer(backend: AsrBackend): McpServer {
  const server = new McpServer({ name: SERVER_NAME, version: SERVER_VERSION });
  registerAsrTools(server, backend);
  return server;
}

/** Factory for Streamable HTTP (fresh instance per request). */
export function createAsrMcpServerFactory(backend: AsrBackend): () => McpServer {
  return () => createAsrMcpServer(backend);
}

/** Stdio / default HTTP-backed factory using ASR_API_BASE or production URL. */
export function createDefaultHttpServerFactory(overrides?: {
  baseUrl?: string;
  apiKey?: string;
}): () => McpServer {
  const backend = createHttpBackend({
    baseUrl: overrides?.baseUrl ?? defaultPublicBaseUrl(),
    apiKey: overrides?.apiKey ?? process.env.ASR_API_KEY,
  });
  return createAsrMcpServerFactory(backend);
}

export { createHttpBackend, defaultPublicBaseUrl };
export type { AsrBackend, DiscoverParams };
