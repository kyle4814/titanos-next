import data from "./shelves.json";
import type { GradedShelf } from "./types";

type ShopFile = { counts: { total: number; graded_pass: number; graded_fail: number; enquire: number; ungraded_shown: number }; shelves: GradedShelf[]; enquire: GradedShelf[] };
// shelves = graded, passing and usable now. enquire = real, graded copy whose only gap is that it is not buyable yet (listed as "Enquire", never as a buy button).
// Both are written by scripts/build_shop.mjs. Counts are read from the file itself.
export const SHOP: ShopFile = data as unknown as ShopFile;
