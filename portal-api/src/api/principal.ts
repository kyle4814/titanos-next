// Who is calling /v1, and may they do this. authorize() is the ONLY scope check a v1 handler calls.
// A session (browser login) holds every REST scope on its own account but can never be a key. A key holds exactly the scopes it was minted with.
// Fail closed: a key with only agent-door scopes (catalogue:read, ...) reaches no REST route except the two account:read ones.
import { authenticate, type Deps } from "../service.ts";
import { HttpError } from "../util.ts";
import { ipAllowed } from "./ip.ts";
import type { Account, ApiKey } from "../store.ts";
import { authenticateKey } from "../agent/mcp.ts";
export { ipAllowed, validIpEntry } from "./ip.ts";
import { API_SCOPES } from "./scopes.ts";

export interface Principal {
  accountId: string; account: Account; via: "session" | "key"; keyId?: string; keyName?: string;
  scopes: ReadonlySet<string>; domainIds?: ReadonlySet<string>; expiresAt?: number;
}
export const KEY_TOUCH_GAP_MS = 10 * 60_000;

export const clientIpOf = (req: Request): string | undefined => req.headers.get("cf-connecting-ip")?.trim().slice(0, 64) || undefined;

export async function principalOf(d: Deps, req: Request): Promise<Principal> {
  const bearer = req.headers.get("authorization");
  if (/^Bearer tk_/.test(bearer ?? "")) {
    const auth = await authenticateKey(d, bearer, clientIpOf(req));   // revoked, expired, deleted account and IP allow-list are all refused here
    if (!auth) throw new HttpError(401, "unauthenticated");
    await d.store.touchKey(auth.key.id, d.now(), KEY_TOUCH_GAP_MS);
    return keyPrincipal(auth.key, auth.account);
  }
  const account = await authenticate(d, bearer);   // 401 unauthenticated for anything but a live ss_ session
  return { accountId: account.id, account, via: "session", scopes: new Set<string>([...API_SCOPES, "account:read"]) };
}
export const keyPrincipal = (key: ApiKey, account: Account): Principal => ({
  accountId: account.id, account, via: "key", keyId: key.id, keyName: key.name, scopes: new Set(key.scopes),
  ...(key.domainIds ? { domainIds: new Set(key.domainIds) } : {}), ...(key.expiresAt !== undefined ? { expiresAt: key.expiresAt } : {}),
});

export class ScopeError extends HttpError { needs: string; constructor(needs: string) { super(403, "insufficient_scope"); this.needs = needs; } }
export function authorize(p: Principal, scope: string, domainId?: string): void {
  if (!p.scopes.has(scope)) throw new ScopeError(scope);
  if (domainId !== undefined && p.domainIds && !p.domainIds.has(domainId)) throw new HttpError(403, "domain_not_allowed");
}
