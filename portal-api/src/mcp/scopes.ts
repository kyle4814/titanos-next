// Scopes for the v1 MCP tools (lane mcp). A leaf file with no imports so service.ts (key creation) and the tool list can both read it
// without an import cycle. Kept apart from the legacy SCOPES on purpose: a key made before these existed, or with only the legacy scopes,
// keeps seeing exactly the legacy tools. Read scopes and the one write scope are separate so a read-only agent key cannot start a scan.
export type McpScope = "domains:read" | "findings:read" | "scans:run" | "reports:read";
export const MCP_SCOPES: readonly McpScope[] = ["domains:read", "findings:read", "scans:run", "reports:read"];
