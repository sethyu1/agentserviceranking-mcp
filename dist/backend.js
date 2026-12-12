/** Pluggable ASR catalog backend (HTTP client or in-process). */
function buildQuery(params) {
    const sp = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) {
        if (v === undefined || v === null || v === '')
            continue;
        sp.set(k, String(v));
    }
    const q = sp.toString();
    return q ? `?${q}` : '';
}
export function createHttpBackend(opts) {
    const base = opts.baseUrl.replace(/\/$/, '');
    const fetchFn = opts.fetchImpl ?? fetch;
    const ua = opts.userAgent ?? 'agentserviceranking-mcp/1.0.0';
    async function request(method, path, jsonBody) {
        const headers = {
            Accept: 'application/json',
            'User-Agent': ua,
        };
        if (opts.apiKey)
            headers.Authorization = `Bearer ${opts.apiKey}`;
        if (jsonBody !== undefined)
            headers['Content-Type'] = 'application/json';
        const res = await fetchFn(`${base}${path}`, {
            method,
            headers,
            body: jsonBody !== undefined ? JSON.stringify(jsonBody) : undefined,
        });
        const text = await res.text();
        let body = text;
        try {
            body = text ? JSON.parse(text) : null;
        }
        catch {
            /* keep text */
        }
        if (!res.ok) {
            const msg = typeof body === 'object' && body && 'message' in body
                ? String(body.message)
                : text.slice(0, 300);
            throw new Error(`ASR API ${res.status}: ${msg || res.statusText}`);
        }
        return body;
    }
    const get = (path) => request('GET', path);
    return {
        discover(params) {
            return get(`/api/v1/discover${buildQuery({
                q: params.q,
                category: params.category,
                payment_rail: params.payment_rail,
                protocol: params.protocol,
                tags: params.tags,
                verified_only: params.verified_only,
                min_uptime: params.min_uptime,
                limit: params.limit ?? 10,
            })}`);
        },
        routeTask(params) {
            return request('POST', '/api/v1/route', params);
        },
        reportOutcome(params) {
            return request('POST', '/api/v1/telemetry/report', params);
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
export function defaultPublicBaseUrl() {
    return (process.env.ASR_API_BASE?.replace(/\/$/, '') ||
        process.env.API_PUBLIC_URL?.replace(/\/$/, '') ||
        'https://agentserviceranking.com');
}
//# sourceMappingURL=backend.js.map