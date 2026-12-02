// Browser client for the partner and MSP multi-client view (portal-api/src/clients.ts). Read from stored scan state; no scan, no model call.
import { call, type Api } from "@/lib/portal";

export interface ClientDomainRow { domainId: string; domain: string; level: number | null; levelName: string | null; openQuests: number; faultsReturned: number; lastScanAt: number | null }
export interface ClientRollup { domains: number; unscanned: number; worstLevel: number | null; worstLevelName: string | null; openQuests: number; faultsReturned: number }
export interface ClientGroup { name: string; unlabelled: boolean; domains: ClientDomainRow[]; rollup: ClientRollup }
export interface ClientsView { clients: ClientGroup[]; totalDomains: number; nameMax: number; note: string }

export const listClients = (api: Api): Promise<ClientsView> => call(api, "GET", "/app/clients");
// An empty name (or null) removes the label.
export const setClientName = (api: Api, domainId: string, name: string | null): Promise<{ domainId: string; domain: string; name: string | null }> =>
  call(api, "PUT", `/app/clients/${encodeURIComponent(domainId)}`, { name });

export const CLIENT_ERRORS: Record<string, string> = {
  client_name_too_long: "Keep the client name to 60 characters or fewer.",
  invalid_client_name: "That name has a character we cannot store. Use letters, numbers and normal punctuation.",
  domain_not_verified: "Verify the domain first, then you can group it under a client.",
  not_found: "We could not find that domain on your account.",
  clients_unavailable: "Client grouping is not open yet. Your domains are all still listed on the Domains page.",
  owner_seat_unavailable: "The owner dashboard is not open yet. Email us and we will run it by hand.",
};
