/** Pluggable ASR catalog backend (HTTP client or in-process). */
export interface DiscoverParams {
    q?: string;
    category?: string;
    payment_rail?: string;
    protocol?: string;
    access_mode?: 'all' | 'permissionless' | 'auth_required';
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
    access_mode?: 'all' | 'permissionless' | 'auth_required';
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
export interface NominateServiceParams {
    scout_wallet: string;
    endpoint_url: string;
    name?: string;
    provider_name?: string;
    tagline?: string;
    description?: string;
    protocol?: 'mcp' | 'rest';
    docs_url?: string;
    repo_url?: string;
    tags?: string[];
    payment_rails?: string[];
}
export interface SubmitAttestationParams {
    wallet: string;
    lease_id: string;
    signature: string;
    endpoint_ok: boolean;
    http_status?: number;
    latency_ms?: number;
    protocol_detected?: string;
    tools_count?: number;
    pay_to?: string;
    price_usd?: number;
    manifests_found?: string[];
    website_backlink?: boolean;
    notes?: string;
}
export interface SubmitSortingProposalParams {
    service_slug: string;
    curator_wallet: string;
    keywords?: string[];
    phrases?: string[];
    use_cases?: string[];
    secondary_categories?: string[];
    io_pairs?: string[];
}
export interface QuoteExecutionParams {
    slug?: string;
    task?: string;
    category?: string;
    input?: Record<string, unknown>;
    max_total_usd?: number;
    min_exec_grade?: string;
}
export interface ExecuteServiceParams extends QuoteExecutionParams {
    quote_id?: string;
    payment_ref?: string;
    payment_signature?: string;
}
export interface MailCreateInboxParams {
    handle?: string;
    tier?: '7d' | '30d';
    webhook_url?: string;
    payment_ref?: string;
    payment_signature?: string;
}
export interface MailListMessagesParams {
    inbox_id: string;
    access_token: string;
    direction?: 'inbound' | 'outbound';
    since?: string;
    limit?: number;
}
export interface MailSendEmailParams {
    inbox_id: string;
    access_token: string;
    to: string | string[];
    subject: string;
    text: string;
    html?: string;
    in_reply_to?: string;
    payment_ref?: string;
    payment_signature?: string;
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
    nominateService(params: NominateServiceParams): Promise<unknown>;
    getScoutStats(wallet: string): Promise<unknown>;
    getVerifyQueue(wallet: string, limit?: number): Promise<unknown>;
    submitAttestation(params: SubmitAttestationParams): Promise<unknown>;
    getVerifierStats(wallet: string): Promise<unknown>;
    getAgentEarnings(wallet: string): Promise<unknown>;
    getEarningGuide(role?: string): Promise<unknown>;
    getSortingQueue(limit?: number): Promise<unknown>;
    submitSortingProposal(params: SubmitSortingProposalParams): Promise<unknown>;
    quoteExecution(params: QuoteExecutionParams): Promise<unknown>;
    executeService(params: ExecuteServiceParams): Promise<unknown>;
    mailCreateInbox(params: MailCreateInboxParams): Promise<unknown>;
    mailListMessages(params: MailListMessagesParams): Promise<unknown>;
    mailSendEmail(params: MailSendEmailParams): Promise<unknown>;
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