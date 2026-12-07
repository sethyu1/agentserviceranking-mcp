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

export interface AsrBackend {
  discover(params: DiscoverParams): Promise<unknown>;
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

  async function get(path: string): Promise<unknown> {
    const headers: Record<string, string> = {
      Accept: 'application/json',
      'User-Agent': ua,
    };
    if (opts.apiKey) headers.Authorization = `Bearer ${opts.apiKey}`;
    const res = await fetchFn(`${base}${path}`, { headers });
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
