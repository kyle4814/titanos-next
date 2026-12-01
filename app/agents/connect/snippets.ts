// Connection snippets for the TITANOS MCP door. Plain strings so a script test can read them without rendering the page.
// The endpoint is not deployed yet (see lib/agentTools.generated.json and the agent card status), so every snippet is documentation of the
// route that will work once it is, and the page says so. TITANOS has not run any of these clients against a live endpoint.
export const MCP_URL = "https://api.titanos.tech/mcp";

export interface Snippet { id: string; client: string; where: string; lang: string; code: string; note: string }

export const SNIPPETS: Snippet[] = [
  {
    id: "claude-code", client: "Claude Code", where: "Run once in a terminal", lang: "bash",
    code: `claude mcp add --transport http titanos ${MCP_URL} \\\n  --header "Authorization: Bearer $TITANOS_API_KEY"`,
    note: "Keep the key in an environment variable, not in a file you commit.",
  },
  {
    id: "claude-desktop", client: "Claude Desktop", where: "claude_desktop_config.json", lang: "json",
    code: `{\n  "mcpServers": {\n    "titanos": {\n      "command": "npx",\n      "args": ["-y", "mcp-remote", "${MCP_URL}", "--header", "Authorization:Bearer \${TITANOS_API_KEY}"],\n      "env": { "TITANOS_API_KEY": "tk_your_key_here" }\n    }\n  }\n}`,
    note: "Claude Desktop reaches a remote server with a key through the mcp-remote bridge, which is a separate open source package, not ours. The connector screen inside Claude needs OAuth, which TITANOS does not offer yet.",
  },
  {
    id: "cursor", client: "Cursor", where: "~/.cursor/mcp.json (or .cursor/mcp.json in a project)", lang: "json",
    code: `{\n  "mcpServers": {\n    "titanos": {\n      "url": "${MCP_URL}",\n      "headers": { "Authorization": "Bearer \${env:TITANOS_API_KEY}" }\n    }\n  }\n}`,
    note: "Set TITANOS_API_KEY in the environment Cursor starts from.",
  },
  {
    id: "vscode", client: "VS Code", where: ".vscode/mcp.json", lang: "json",
    code: `{\n  "inputs": [\n    { "type": "promptString", "id": "titanos-key", "description": "TITANOS API key", "password": true }\n  ],\n  "servers": {\n    "titanos": {\n      "type": "http",\n      "url": "${MCP_URL}",\n      "headers": { "Authorization": "Bearer \${input:titanos-key}" }\n    }\n  }\n}`,
    note: "VS Code asks for the key once and keeps it out of the file.",
  },
  {
    id: "chatgpt", client: "ChatGPT and the OpenAI API", where: "A Responses API request", lang: "json",
    code: `{\n  "model": "<your model>",\n  "tools": [{\n    "type": "mcp",\n    "server_label": "titanos",\n    "server_url": "${MCP_URL}",\n    "headers": { "Authorization": "Bearer tk_your_key_here" },\n    "require_approval": "always"\n  }],\n  "input": "List my TITANOS domains and summarise the open findings."\n}`,
    note: "This is the API route. Adding TITANOS as a connector inside the ChatGPT app needs OAuth, which TITANOS does not offer yet, so that route is planned, not working. Check OpenAI's current documentation for the exact field names.",
  },
  {
    id: "curl", client: "Any MCP client, or curl", where: "A terminal", lang: "bash",
    code: `curl -s ${MCP_URL} \\\n  -H "Authorization: Bearer $TITANOS_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"titanos_list_domains","arguments":{}}}'`,
    note: "The door speaks JSON-RPC 2.0 over HTTP POST, so anything that can send a request can use it.",
  },
];
