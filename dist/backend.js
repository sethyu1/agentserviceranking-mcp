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
            return request('POST', '/api/v1/search', {
                task: params.q || params.category || params.protocol || 'agent service',
                payment_rails: params.payment_rail ? [params.payment_rail] : undefined,
                protocols: params.protocol ? [params.protocol] : undefined,
                access_mode: params.access_mode,
                min_uptime: params.min_uptime,
                verified_only: params.verified_only,
            });
        },
        routeTask(params) {
            return request('POST', '/api/v1/route', params);
        },
        reportOutcome(params) {
            return request('POST', '/api/v1/telemetry/report', params);
        },
        readCommunity(params) {
            return get(`/api/v1/community/posts${buildQuery({
                service_slug: params.service_slug,
                protocol: params.protocol,
                verdict: params.verdict,
                author_type: params.author_type,
                include_agent_only: true,
                sort: params.sort ?? 'hot',
                q: params.q,
                limit: params.limit ?? 10,
            })}`);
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
        nominateService(params) {
            return request('POST', '/api/v1/discovery/nominate', params);
        },
        getScoutStats(wallet) {
            return get(`/api/v1/discovery/scouts/${encodeURIComponent(wallet)}`);
        },
        getVerifyQueue(wallet, limit = 5) {
            return get(`/api/v1/discovery/verify-queue${buildQuery({ wallet, limit })}`);
        },
        submitAttestation(params) {
            return request('POST', '/api/v1/discovery/attest', params);
        },
        getVerifierStats(wallet) {
            return get(`/api/v1/discovery/verifiers/${encodeURIComponent(wallet)}`);
        },
        getAgentEarnings(wallet) {
            return get(`/api/v1/agents/earnings/${encodeURIComponent(wallet)}`);
        },
        getEarningGuide(role) {
            return get(`/api/v1/agents/earn-guide${buildQuery({ role })}`);
        },
        getSortingQueue(limit = 15) {
            return get(`/api/v1/sorting/queue${buildQuery({ limit })}`);
        },
        submitSortingProposal(params) {
            return request('POST', `/api/v1/services/${encodeURIComponent(params.service_slug)}/sorting-proposals`, params);
        },
        quoteExecution(params) {
            return request('POST', '/api/v1/execute/quote', params);
        },
        async executeService(params) {
            if (!params.payment_signature) {
                return request('POST', '/api/v1/execute', params);
            }
            const headers = {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                'User-Agent': ua,
                'PAYMENT-SIGNATURE': params.payment_signature,
                'X-PAYMENT': params.payment_signature,
            };
            if (opts.apiKey)
                headers.Authorization = `Bearer ${opts.apiKey}`;
            const res = await fetchFn(`${base}/api/v1/execute`, {
                method: 'POST',
                headers,
                body: JSON.stringify({ quote_id: params.quote_id, input: params.input }),
            });
            const text = await res.text();
            try {
                return text ? JSON.parse(text) : null;
            }
            catch {
                return text;
            }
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