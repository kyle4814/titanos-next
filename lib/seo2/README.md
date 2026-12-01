# seo2 content: how to add a page

Thirteen route families, one folder each under `lib/seo2/`:

| Folder | Route | Param |
| --- | --- | --- |
| `privacy-act-for` | `/privacy-act/for/<slug>` (industry) | industry |
| `essential-eight-for` | `/essential-eight/for/<slug>` (industry) | industry |
| `privacy-law` | `/privacy-law/<slug>` (state or territory) | state |
| `templates` | `/templates/<slug>` | slug |
| `compare` | `/compare/<slug>` | slug |
| `questions` | `/questions/<slug>` | slug |
| `privacy-reform` | `/privacy-reform/<slug>` | slug |
| `email-senders` | `/email-security/senders/<slug>` | slug |
| `email-errors` | `/email-security/errors/<slug>` | slug |
| `spam-act` | `/spam-act/<slug>` | slug |
| `cyber-insurance` | `/cyber-insurance/<slug>` | slug |
| `breach-scenarios` | `/data-breach/<slug>` | slug |
| `essential-eight-controls` | `/essential-eight/controls/<slug>` | slug |

To add a page:

1. Create `lib/seo2/<folder>/<slug>.ts` that default-exports a `Seo2Entry` (type in `types.ts`). Copy the gold example already in the folder. `slug` must equal the file name.
2. Add ONE line to `lib/seo2/<folder>/_manifest.ts`, keeping the list sorted:
   `export { default as camelCaseSlug } from "@/lib/seo2/<folder>/<slug>";`
3. Run `node --no-warnings --import ./scripts/llms_loader.mjs --experimental-strip-types scripts/test_seo2.mjs`.

Nothing else changes: the route, hub card, sitemap, llms-full.txt entry, JSON-LD and og card come from the registry. Do not edit `families.ts`, `registry.ts`, the components or the app route files.

Bar enforced by the test: 700 to 1,200 words, title 60 characters or fewer, meta description 140 to 160, 3 to 7 sections, a 6 to 12 step checklist, 3 to 5 FAQs, 3 or more https sources with at least one .gov.au, 3 or more related routes that exist, no em or en dashes, none of the banned words, and no more than 25 percent of sentences shared with any other seo2 page. `related` may use `/free-audit` and `/book` before those pages land (see `pending.ts`).
