import { McpServer } from '@modelcontextprotocol/server';
import { createHttpBackend, defaultPublicBaseUrl, type AsrBackend, type DiscoverParams, type ExecuteServiceParams, type MailCreateInboxParams, type MailListMessagesParams, type MailSendEmailParams, type NominateServiceParams, type QuoteExecutionParams, type ReadCommunityParams, type ReportOutcomeParams, type RouteTaskParams, type SubmitAttestationParams, type SubmitSortingProposalParams } from './backend.js';
export declare function registerAsrTools(server: McpServer, backend: AsrBackend): void;
export declare function createAsrMcpServer(backend: AsrBackend): McpServer;
/** Factory for Streamable HTTP (fresh instance per request). */
export declare function createAsrMcpServerFactory(backend: AsrBackend): () => McpServer;
/** Stdio / default HTTP-backed factory using ASR_API_BASE or production URL. */
export declare function createDefaultHttpServerFactory(overrides?: {
    baseUrl?: string;
    apiKey?: string;
}): () => McpServer;
export { createHttpBackend, defaultPublicBaseUrl };
export type { AsrBackend, DiscoverParams, ExecuteServiceParams, MailCreateInboxParams, MailListMessagesParams, MailSendEmailParams, NominateServiceParams, QuoteExecutionParams, ReadCommunityParams, ReportOutcomeParams, RouteTaskParams, SubmitAttestationParams, SubmitSortingProposalParams, };
//# sourceMappingURL=create-server.d.ts.map