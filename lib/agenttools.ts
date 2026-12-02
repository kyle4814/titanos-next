// Client calls for the agent tool catalogue view. Public GET /agent/tools needs no sign in; GET /agent/credits does.
import { call, signedIn, type Api } from "@/lib/portal";

export interface ApiTool { name: string; title: string; description: string; scope: string; credits: number; modelBacked: boolean; proven?: boolean }
export interface ApiPack { id: string; credits: number; amountCents: number }
export interface ToolsResponse { tools: ApiTool[]; creditPacks: ApiPack[]; creditRate: string }
export interface CreditsResponse { balance: number; entries: { delta: number; reason: string; at: number }[] }

export const fetchTools = (api: Api): Promise<ToolsResponse> => call(api, "GET", "/agent/tools", undefined, false);
export async function fetchCredits(api: Api): Promise<CreditsResponse | null> {
  if (!signedIn(api)) return null;
  return call(api, "GET", "/agent/credits");
}
