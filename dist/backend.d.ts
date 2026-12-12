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
export interface AsrBackend {
    discover(params: DiscoverParams): Promise<unknown>;
    routeTask(params: RouteTaskParams): Promise<unknown>;
    reportOutcome(params: ReportOutcomeParams): Promise<unknown>;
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
export declare function createHttpBackend(opts: HttpBackendOptions): AsrBackend;
export declare function defaultPublicBaseUrl(): string;
//# sourceMappingURL=backend.d.ts.map