// Read only loader for /app/pro-board. GET /pro/board, /pro/rank and /pro/payouts via lib/pro.ts. No claim, no payment call.
import { ApiError, signedIn, type Api } from "@/lib/portal";
import { getBoard, getRank, getPayouts } from "@/lib/pro";
import { mapBoard, mapPayouts, mapRank, type PageState } from "@/app/app/pro-board/model";

export async function loadProBoard(api: Api): Promise<PageState> {
  if (!signedIn(api)) return { kind: "signed_out" };
  const [b, r, p] = await Promise.allSettled([getBoard(api), getRank(api), getPayouts(api)]);
  const codeOf = (x: PromiseRejectedResult) => (x.reason instanceof ApiError ? x.reason.code : "network");
  if ([b, r, p].some((x) => x.status === "rejected" && x.reason instanceof ApiError && (x.reason.code === "pro_seat_required" || x.reason.status === 403))) return { kind: "not_pro" };
  if ([b, r, p].some((x) => x.status === "rejected" && x.reason instanceof ApiError && x.reason.status === 401)) return { kind: "signed_out" };
  if (b.status === "rejected") return { kind: "error", code: codeOf(b) };
  const partial: string[] = [];
  if (r.status === "rejected") partial.push("rank");
  if (p.status === "rejected") partial.push("payouts");
  return { kind: "ready", board: mapBoard(b.value), rank: r.status === "fulfilled" ? mapRank(r.value) : null, payouts: p.status === "fulfilled" ? mapPayouts(p.value) : null, partial };
}
