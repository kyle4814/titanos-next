import * as manifest from "@/lib/seo2/essential-eight-controls/_manifest";
import { collect } from "@/lib/seo2/collect";

/** Every entry in this family, sorted by slug. Add pages through _manifest.ts, never here. */
export const ENTRIES = collect(manifest);
