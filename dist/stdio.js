#!/usr/bin/env node
/**
 * Local / npx MCP entry (stdio). Thin client — calls the public ASR HTTP API only.
 * Does not include ranking, discovery workers, or database code.
 */
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { createDefaultHttpServerFactory } from './create-server.js';
try {
    serveStdio(createDefaultHttpServerFactory());
}
catch (err) {
    console.error('[agentserviceranking-mcp]', err);
    process.exit(1);
}
//# sourceMappingURL=stdio.js.map