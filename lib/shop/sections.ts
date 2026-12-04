// Shop page sections: pure grouping of every listed shelf (usable now + enquire) into named sections. No imports with aliases, so Node can run it in tests.
import type { GradedShelf } from "./types";

export type ShopSection = { id: string; title: string; lead: string; shelves: GradedShelf[] };

const OFFER_GROUPS: [string, string, string][] = [
  ["tradies", "Tradies and trade businesses", "Tools for trade businesses that want their time back."],
  ["selfserve", "Self-serve tools", "Do it yourself, with a check built in."],
  ["specialist", "Specialist services", "Focused jobs done by one accountable person."],
  ["multipliers", "Partners and multipliers", "For advisers, agencies and IT providers who serve many clients."],
  ["enterprise", "Enterprise and boards", "Reports and monitoring for boards, funds and larger organisations."],
  ["government", "Government work", "Material for public sector buyers and suppliers."],
  ["sales", "Sales and growth", "Help to win and keep customers."],
];
export const SECTION_TAGS = OFFER_GROUPS.map((g) => g[0]);

// Order inside a section: what you can use now first, then the rest by name.
const rank = (s: GradedShelf) => (s.availability === "BUYABLE" ? 0 : s.availability === "FREE_STEP" ? 1 : s.availability === "QUOTE" ? 2 : 3);
const sortShelves = (l: GradedShelf[]) => [...l].sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));

export function buildSections(all: GradedShelf[]): ShopSection[] {
  const used = new Set<string>();
  const take = (pred: (s: GradedShelf) => boolean) => { const l = all.filter((s) => !used.has(s.id) && pred(s)); l.forEach((s) => used.add(s.id)); return sortShelves(l); };
  const out: ShopSection[] = [];
  const digital = take((s) => s.kind === "product");
  const courses = take((s) => s.kind === "course");
  const generator = take((s) => s.kind === "generator");
  for (const [tag, title, lead] of OFFER_GROUPS) out.push({ id: "sec-" + tag, title, lead, shelves: take((s) => s.kind === "offer" && s.tags.includes(tag)) });
  out.push({ id: "sec-digital", title: "Digital products", lead: "Guides, checklists and template packs you download and use.", shelves: digital });
  out.push({ id: "sec-courses", title: "Courses", lead: "Learn it once, do it yourself.", shelves: courses });
  out.push({ id: "sec-sector", title: "Built for your sector", lead: "Pick the job, the sector and the country. You get a fixed quote first.", shelves: generator });
  const rest = take(() => true); // any shelf with a tag we have not named still shows: nothing is dropped
  if (rest.length) out.push({ id: "sec-more", title: "More", lead: "Everything else on the shelves.", shelves: rest });
  return out.filter((s) => s.shelves.length > 0);
}
