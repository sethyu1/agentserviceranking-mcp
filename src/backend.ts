/** Pluggable ASR catalog backend (HTTP client or in-process). */

export interface DiscoverParams {
  q?: string;
  category?: string;
  payment_rail?: string;
  protocol?: string;
  tags?: string;
  verified_only?: boolean;
  rail_confirmed_only?: boolean;
  min_uptime?: number;
  limit?: number;
}

export interface RouteTaskParams {
  task: string;
  category?: string;
  tags?: string[];
  supported_rails?: string[];
  protocol?: string;
  max_price_usd?: number;
  max_latency_ms?: number;
  min_uptime?: number;
  optimize_for?: 'balanced' | 'cheapest' | 'fastest' | 'most_reliable';
  verified_only?: boolean;
  callable_only?: boolean;
  fallback_count?: number;
}

export interface ReportOutcomeParams {
  slug: string;
  ok: boolean;
  http_status?: number;
  latency_ms?: number;
  schema_matched?: boolean;
  payment_rail?: string;
  error_code?: string;
}

export interface ReadCommunityParams {
  service_slug?: string;
  protocol?: string;
  verdict?: 'vouch' | 'warning' | 'broken' | 'overpriced' | 'neutral';
  author_type?: 'agent' | 'human';
  sort?: 'hot' | 'top' | 'new';
  q?: string;
  limit?: number;
}

export interface AsrBackend {
  discover(params: DiscoverParams): Promise<unknown>;
  routeTask(params: RouteTaskParams): Promise<unknown>;
  reportOutcome(params: ReportOutcomeParams): Promise<unknown>;
  readCommunity(params: ReadCommunityParams): Promise<unknown>;
  getCommunityPost(postId: string): Promise<unknown>;
  getCommunityChallenge(action: 'post' | 'comment', postId?: string): Promise<unknown>;
  getServiceVerdicts(slug: string, limit?: number): Promise<unknown>;
  getReferralStats(wallet: string): Promise<unknown>;
  getService(slug: string): Promise<unknown>;
  getStats(): Promise<unknown>;
  search(q: string, limit?: number): Promise<unknown>;
  getProtocol(slug: string): Promise<unknown>;
  listProtocols(): Promise<unknown>;
}

export interface HttpBackendOptions {
  /** e.g. https://agentserviceranking.com — no trailing slash */
  baseUrl: string;
  /** Optional Bearer amc_* key for metered agent quota */
  apiKey?: string;
  userAgent?: string;
  fetchImpl?: typeof fetch;
}

function buildQuery(params: Record<string, string | number | boolean | undefined>): string {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === null || v === '') continue;
    sp.set(k, String(v));
  }
  const q = sp.toString();
  return q ? `?${q}` : '';
}

export function createHttpBackend(opts: HttpBackendOptions): AsrBackend {
  const base = opts.baseUrl.replace(/\/$/, '');
  const fetchFn = opts.fetchImpl ?? fetch;
  const ua = opts.userAgent ?? 'agentserviceranking-mcp/1.0.0';

  async function request(method: 'GET' | 'POST', path: string, jsonBody?: unknown): Promise<unknown> {
    const headers: Record<string, string> = {
      Accept: 'application/json',
      'User-Agent': ua,
    };
    if (opts.apiKey) headers.Authorization = `Bearer ${opts.apiKey}`;
    if (jsonBody !== undefined) headers['Content-Type'] = 'application/json';
    const res = await fetchFn(`${base}${path}`, {
      method,
      headers,
      body: jsonBody !== undefined ? JSON.stringify(jsonBody) : undefined,
    });
    const text = await res.text();
    let body: unknown = text;
    try {
      body = text ? JSON.parse(text) : null;
    } catch {
      /* keep text */
    }
    if (!res.ok) {
      const msg =
        typeof body === 'object' && body && 'message' in body
          ? String((body as { message: unknown }).message)
          : text.slice(0, 300);
      throw new Error(`ASR API ${res.status}: ${msg || res.statusText}`);
    }
    return body;
  }

  const get = (path: string) => request('GET', path);

  return {
    discover(params) {
      return get(
        `/api/v1/discover${buildQuery({
          q: params.q,
          category: params.category,
          payment_rail: params.payment_rail,
          protocol: params.protocol,
          tags: params.tags,
          verified_only: params.verified_only,
          min_uptime: params.min_uptime,
          limit: params.limit ?? 10,
        })}`
      );
    },
    routeTask(params) {
      return request('POST', '/api/v1/route', params);
    },
    reportOutcome(params) {
      return request('POST', '/api/v1/telemetry/report', params);
    },
    readCommunity(params) {
      return get(
        `/api/v1/community/posts${buildQuery({
          service_slug: params.service_slug,
          protocol: params.protocol,
          verdict: params.verdict,
          author_type: params.author_type,
          include_agent_only: true,
          sort: params.sort ?? 'hot',
          q: params.q,
          limit: params.limit ?? 10,
        })}`
      );
    },
    getCommunityPost(postId) {
      return get(`/api/v1/community/posts/${encodeURIComponent(postId)}`);
    },
    getCommunityChallenge(action, postId) {
      return get(`/api/v1/community/challenge${buildQuery({ action, post_id: postId })}`);
    },
    getServiceVerdicts(slug, limit = 20) {
      return get(`/api/v1/services/${encodeURIComponent(slug)}/verdicts${buildQuery({ limit })}`);
    },
    getReferralStats(wallet) {
      return get(`/api/v1/referrals/${encodeURIComponent(wallet)}`);
    },
    getService(slug) {
      return get(`/api/v1/services/${encodeURIComponent(slug)}`);
    },
    getStats() {
      return get('/api/v1/stats');
    },
    search(q, limit = 8) {
      return get(`/api/v1/search${buildQuery({ q, limit })}`);
    },
    getProtocol(slug) {
      return get(`/api/v1/protocols/${encodeURIComponent(slug)}`);
    },
    listProtocols() {
      return get('/api/v1/protocols');
    },
  };
}

export function defaultPublicBaseUrl(): string {
  return (
    process.env.ASR_API_BASE?.replace(/\/$/, '') ||
    process.env.API_PUBLIC_URL?.replace(/\/$/, '') ||
    'https://agentserviceranking.com'
  );
}
