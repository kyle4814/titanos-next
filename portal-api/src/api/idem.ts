// Idempotency-Key for REST writes. Reuses the store's atomic memo (held_facts on D1): insert-if-absent is ONE statement, the swap is a
// compare-and-set, so two concurrent requests with the same key run the action once. Same key and same request replays the first answer;
// same key with a different request is 422 idempotency_key_reuse (the agent door's behaviour). Only a 2xx answer is kept; a failed call
// releases the key so the client can retry. Entries older than 24 h are treated as absent.
import type { Deps } from "../service.ts";
import { HttpError, sha256Hex } from "../util.ts";

export const IDEM_TTL_MS = 24 * 3_600_000, IDEM_PENDING_MS = 30_000, IDEM_MAX_BODY = 32 * 1024;
export const IDEM_RE = /^[\w.-]{1,64}$/;
type Fact = { st: "pending" | "done"; h: string; at: number; status?: number; body?: string; ct?: string };

export async function withIdempotency(d: Deps, who: string, header: string | null, fingerprint: string, run: () => Promise<{ status: number; body: string; ct: string }>): Promise<{ status: number; body: string; ct: string; replayed: boolean }> {
  if (header === null) return { ...(await run()), replayed: false };
  if (!IDEM_RE.test(header)) throw new HttpError(400, "invalid_idempotency_key");
  const key = `v1idem:${who}:${header}`, h = await sha256Hex(fingerprint);
  for (let attempt = 0; attempt < 3; attempt++) {
    const prev = (await d.store.memoPeek(key)) as Fact | undefined;
    if (prev && d.now() - prev.at > (prev.st === "pending" ? IDEM_PENDING_MS : IDEM_TTL_MS)) { await d.store.memoSwap(key, prev, null); continue; }   // expired or a crashed owner
    if (prev) {
      if (prev.h !== h) throw new HttpError(422, "idempotency_key_reuse");
      if (prev.st === "pending") throw new HttpError(409, "idempotency_in_progress");
      if (prev.body === undefined) throw new HttpError(409, "idempotency_result_not_kept");   // a large answer was not stored: repeat the call with a new key
      return { status: prev.status!, body: prev.body, ct: prev.ct!, replayed: true };
    }
    const mine: Fact = { st: "pending", h, at: d.now() };
    if (!(await d.store.memoInsert(key, mine))) continue;   // lost the race: look again
    let out;
    try { out = await run(); } catch (e) { await d.store.memoSwap(key, mine, null); throw e; }
    if (out.status >= 200 && out.status < 300) await d.store.memoSwap(key, mine, { st: "done", h, at: d.now(), status: out.status, ...(out.body.length <= IDEM_MAX_BODY ? { body: out.body, ct: out.ct } : {}) });
    else await d.store.memoSwap(key, mine, null);
    return { ...out, replayed: false };
  }
  throw new HttpError(409, "idempotency_in_progress");
}
