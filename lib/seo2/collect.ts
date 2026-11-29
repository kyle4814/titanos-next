// Turns a family's _manifest.ts namespace (one `export { default as x } from ...` line per entry file) into a sorted list.
import type { Seo2Entry } from "@/lib/seo2/types";

export function collect(manifest: Record<string, Seo2Entry>): Seo2Entry[] {
  return Object.values(manifest).sort((a, b) => a.slug.localeCompare(b.slug));
}
