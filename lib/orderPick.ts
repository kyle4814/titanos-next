// Which product an /order/* page should preselect. The site links with ?tier=growth, ?tier=starter, ?plan=annual and so on;
// a value matches a catalogue id exactly (ai_ops) or by its suffix (ops). Anything unknown falls back to the first product.
export function pickProduct(ids: readonly string[], search: string): string {
  const q = new URLSearchParams(search);
  for (const key of ["product", "tier", "plan"]) {
    const v = (q.get(key) ?? "").trim().toLowerCase();
    if (!v) continue;
    const hit = ids.find((id) => id === v) ?? ids.find((id) => id.endsWith("_" + v));
    if (hit) return hit;
  }
  return ids[0];
}
