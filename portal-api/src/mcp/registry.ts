// The one list of tools the MCP door serves: the legacy seven (src/agent/tools.ts, unchanged) then the v1 tools (tools_v1.ts).
// tools/list, tools/call, /agent/tools and the agent card all read this list, so they cannot disagree.
import { TOOLS, type ToolDef } from "../agent/tools.ts";
import { V1_TOOLS } from "./tools_v1.ts";

export const ALL_TOOLS: ToolDef[] = [...TOOLS, ...V1_TOOLS];
export const toolByNameAll = (n: string) => ALL_TOOLS.find((t) => t.name === n);
export const DEFAULT_ANNOTATIONS = { readOnlyHint: true, openWorldHint: false } as const;
