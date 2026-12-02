# Dashboard design spec (customer app, /app/*)

Branch w51/saas-plan, based on w51/base. Applies to every page under `app/app/*` and the shell in `components/app/*`. Implementable with plain CSS modules and the tokens already in the repo. No new UI library. The one icon set already in use is `lucide-react`.

Sources read: `app/site-system.css` (the `--pe-*` tokens the app already uses), `app/app/portal.css` (shell and `.pp-*` page classes), `app/app/dashboard.module.css` (overview card, pill, level bar), `app/design-system.css` (the `--ds-*` and `--phi-*` marketing tokens, used here only for the golden-ratio spacing idea), `components/app/dash/*`, `components/app/shellModel.ts`, and the business plan section "## 3. Owner dashboard" and chapter 8 (copy standard).

Where this spec and a lane brief disagree, this spec wins on look and the brief wins on scope.

## 0. Principles

1. Phone first. 390px is the design width, 1440px is the check width. Nothing scrolls sideways except a table inside its own scroll box.
2. The top of the overview is the Business Level (L1 to L10) and the hours given back. Everything else is below it.
3. State is never worded as fixed unless a re-scan proved it. The only word for proof is "Proven fixed by re-scan".
4. Honest by default. Where a value is not known, show "Unknown" or "Not recorded yet". Never zero for unknown, never a made-up sample row. Label every modelled figure (MODELLED, EXAMPLE) beside it.
5. One job per screen: one h1, one primary button, secondary actions quiet.
6. Calm voice: Australian English, plain words, no em or en dashes, no hype words, no urgency, no fear. Use "to" for ranges.
7. Colour is never the only signal: every state has a text label and an icon or shape.

## 1. Tokens

Existing tokens to reuse as they are (defined in `app/site-system.css`, available on every app page):

| Role | Variable | Value |
| --- | --- | --- |
| Page background | `--pe-bg` | #060708 |
| Raised background | `--pe-bg2` | #0a0b0d |
| Card | `--pe-card`, `--pe-card2` | #0e1013, #121418 |
| Hairline | `--pe-line`, `--pe-line-strong`, `--pe-line-gold` | white 10%, white 20%, gold 34% |
| Gold | `--pe-gold`, `--pe-gold-hi`, `--pe-gold-lo` | #d4af37, #f3d98c, #b8892e |
| Text | `--pe-text`, `--pe-mute`, `--pe-faint` | #f4f2ec, #b4b2ad, #8f8d88 |
| Good, bad | `--pe-ok`, `--pe-warn` | #4ade80, #f87171 |
| Spacing | `--pe-sp-1` to `--pe-sp-7` | 4, 8, 12, 16, 24, 32, 48 px |
| Radius | `--pe-r-sm`, `--pe-r-md`, `--pe-r-card`, `--pe-r-pill` | 6, 8, 12, 999 px |
| Shadow | `--pe-shadow-card`, `--pe-shadow-pop` | as defined |
| Motion | `--pe-ease`, `--pe-dur` | cubic-bezier(0.2, 0.7, 0.2, 1), 0.18s |
| Gutter | `--pe-gutter` | 32px (the app overrides to 16px on phone, see section 2) |
| Fonts | `--font-body`, `--font-mono` | already loaded in the root layout |

New app tokens (lane saas-01 creates `components/app/ui/tokens.css`, imported once from `components/app/ui/index.ts`). They only alias or extend existing tokens, so a theme change is one file. Prefix `--db-` (dashboard).

```css
:root {
  /* surfaces */
  --db-page:        var(--pe-bg);
  --db-card:        var(--pe-card2);
  --db-card-quiet:  var(--pe-card);
  --db-line:        var(--pe-line);
  --db-line-gold:   var(--pe-line-gold);
  --db-focus:       var(--pe-gold-hi);          /* 2px outline, 2px offset */
  /* text */
  --db-ink:         var(--pe-text);             /* 15.9:1 on --db-card */
  --db-ink-2:       var(--pe-mute);             /* 8.5:1 on --db-card */
  --db-ink-3:       var(--pe-faint);            /* 5.3:1 on --db-card, captions only */
  --db-ink-strong:  #ffffff;                    /* h1 and big numbers */
  --db-accent:      var(--pe-gold);
  --db-accent-ink:  #0a0b0d;                    /* text on a gold button */
  /* state colours (text and border; fill is the same colour at 10%) */
  --db-st-proven:   #4ade80;                    /* proven fixed */
  --db-st-returned: #f87171;                    /* fault returned */
  --db-st-watch:    var(--pe-gold);             /* monitoring */
  --db-st-open:     #fbbf24;                    /* open, not fixed yet */
  --db-st-unknown:  var(--pe-mute);             /* could not be read */
  /* layout */
  --db-gutter:      16px;
  --db-gap:         12px;                       /* between cards */
  --db-pad:         16px;                       /* inside a card */
  --db-measure:     960px;                      /* page column, same as .pp-main */
  --db-radius:      var(--pe-r-card);
  --db-tap:         44px;                       /* minimum touch target */
}
@media (min-width: 900px) { :root { --db-gutter: 32px; --db-gap: 16px; --db-pad: 20px; } }
:root[data-app-theme="light"] {                 /* optional light theme, saas-09 owns the toggle */
  --db-page: #f6f4ee; --db-card: #ffffff; --db-card-quiet: #fbfaf6;
  --db-line: rgba(10, 11, 13, 0.14); --db-line-gold: rgba(138, 109, 31, 0.5);
  --db-ink: #15161a; --db-ink-2: #44464d; --db-ink-3: #5c5f68; --db-ink-strong: #000000;
  --db-accent: #8a6d1f; --db-accent-ink: #ffffff; --db-focus: #5b4510;
  --db-st-proven: #14702f; --db-st-returned: #b42323; --db-st-watch: #7a5c10; --db-st-open: #8a5a00; --db-st-unknown: #44464d;
}
```

Rules: a CSS module never writes a hex colour for text, a border or a surface, it uses a `--db-*` or `--pe-*` variable. The exceptions are the three state colours above (named variables) and the gold gradient on a primary button (`--pe-gold-grad`). Existing hard-coded hex in pages is replaced as each lane touches that page. Every body-text pairing must reach 4.5:1 and every large-text or border pairing 3:1 (the test in saas-09 checks the token table).

## 2. Layout grid

Phone, 390px:
- One column. Side gutter `--db-gutter` (16px). Content width 358px.
- Card gap 12px, card padding 16px, section gap 24px.
- Top bar 56px (`--ap-top`), sticky. Bottom tab bar 64px plus safe area (`--ap-tabs`), five tabs: Home, Domains, Shop, Connect, Account. Page bottom padding clears the bar (the shell already adds `calc(var(--ap-tabs) + env(safe-area-inset-bottom) + 84px)`).
- Stat tiles sit two across (grid `repeat(2, minmax(0, 1fr))`). A tile that needs more room spans both.
- Buttons are full width inside a card and stacked, 44px tall at least.

Desktop, 1440px:
- Side nav 232px (`--ap-side`) fixed left from 900px up, top bar full width. Content column max 960px (`--db-measure`), centred in the space right of the side nav. Pages that are tables or grids (estate, findings, scans) may use `--db-measure-wide: 1120px`.
- 12 column grid inside the column, gap 16px. Overview: Business Level card spans 7 columns, hours card 5. Quests and findings sit below as a 2 column grid (6 and 6). Plan card full width.
- Stat tiles four across at 1120px, two across at 760px.

Breakpoints (only these three): 560px (buttons go inline), 760px (two column grids), 900px (side nav replaces tab bar). Use `min-width` queries only.

## 3. Navigation model

Source of truth: `components/app/shellModel.ts` (`TABS`, `MORE_LINKS`, `activeTab`, `activeMore`). Pure functions, tested by `scripts/test_app_shell.mjs`.

- Five primary tabs: Home (`/app`), Domains (`/app/estate`), Shop (`/app/shop`), Connect (`/app/connect`), Account (`/app/account`). The tab bar has five items on a phone. No sixth tab, ever.
- Everything else is a "More" link. `MORE_LINKS` has a `group`. Groups: `plan` (Findings, Quests, Reports, Auto-fix, Scans, Hire), `account` (Billing, API keys, Partner), and the new `tools` and `insight` groups added by the saas lanes. The phone reaches More links through the Account hub page, the desktop shows them in the side nav under the group heading when `side: true`.
- A More link keeps the Account tab highlighted (`also` list), and the page shows a "Back to Account" text link above the h1 on phone.
- The active item has `data-active="true"`, a 2px gold top edge on the tab bar, a gold-tinted background on the side nav, and `aria-current="page"`.
- Every page has exactly one `h1`. The `TITANOS` eyebrow above the h1 is hidden inside the app (already done in `portal.css`).
- Page header pattern: eyebrow (page group, mono 12px), h1, one sentence of what the page is for, then the primary action if there is one.

## 4. Typography scale

Fonts: `--font-body` for text, `--font-mono` for eyebrows, labels and figures that must align. Sizes are `rem` or `clamp`, never fixed px for body text.

| Style | Size and weight | Use |
| --- | --- | --- |
| Display number | `clamp(1.9rem, 9vw, 2.6rem)`, 800, line 1 | Business Level, hours (existing `.big`) |
| h1 | `clamp(1.5rem, 6vw, 2.2rem)`, 800, line 1.1, tracking -0.02em | One per page |
| h2 | 1.2rem (`--pe-fs-h3`), 700, line 1.2 | Section heading |
| h3 | 1.05rem, 700, line 1.25 | Card title (quest, finding) |
| Body | 1rem (`--pe-fs-body`), 400, line 1.5 | Default; inputs are always 16px to stop phone zoom |
| Small | 0.9375rem (`--pe-fs-sm`), line 1.45 | Card sub text (existing `.sub` is 14px, lift to 15px) |
| Label | 11px mono, 600, tracking 0.16em, uppercase | Stat tile label (existing `.label`) |
| Eyebrow | 12px mono, 600, tracking `--pe-track-eyebrow`, uppercase, gold | Page group |
| Caption | 13px, `--db-ink-3` | Timestamps, footnotes |

Line length is capped at 68 characters (`max-width: 68ch`) for any paragraph outside a card. Long domain names and IDs use `overflow-wrap: anywhere`.

## 5. Components

Every component is a small React component plus a CSS module in `components/app/ui/` (saas-01). Other lanes import them and do not restyle them. Class names below are the CSS module keys.

### 5.1 Card (`Card`, `.card`, `.cardQuiet`)
Surface `--db-card`, 1px `--db-line-gold` border, radius `--db-radius`, padding `--db-pad`, flex column with gap 10px, `min-width: 0`. A clickable card is an `<a>` or has a real button inside, never an `onClick` on a div. Hover raises the border to `--pe-gold`. Quiet variant uses `--db-card-quiet` and `--db-line` for secondary information. Optional header slot: label left, one pill or action right.

### 5.2 Stat tile (`StatTile`, `.tile`)
A card with: label (11px mono caps), value (display number, `--db-accent`), one line of sub text, and an optional pill. Value shows "Unknown" in `--db-ink-2` when the source is missing, never 0. A modelled value carries a "MODELLED" caption. Tiles in a row share a height (grid `align-items: stretch`). Business Level tile also carries the 10 segment bar (`.segs`, each segment 12px high, filled up to the level) with `role="img"` and an `aria-label` "Level 4 of 10". The hours tile reads "N hours" with the line "Time saved versus doing the fixes by hand (MODELLED)".

### 5.3 State pill (`StatePill`, `.pill`)
One component, five states, same map the findings use (`ProofState` in `lib/owner.ts`). Never invent a sixth.

| State | Label (text in the pill) | Long label (aria and detail) | Colour | Icon |
| --- | --- | --- | --- | --- |
| `PROVEN_FIXED` | PROVEN FIXED | Proven fixed by re-scan | `--db-st-proven` | check circle |
| `REGRESSED` | FAULT RETURNED | Fault returned | `--db-st-returned` | rotate arrow |
| `MONITORING` | MONITORING | Passing, watched | `--db-st-watch` | eye |
| `OPEN` | NOT FIXED YET | Not fixed yet | `--db-st-open` | circle |
| `UNKNOWN` | COULD NOT BE READ | Could not be read | `--db-st-unknown` | question mark |

Shape: inline-flex, min-height 28px, padding 0 12px, 1px border in the state colour, background the same colour at 10%, 12px, weight 600, tracking 0.04em, radius `--pe-r-pill`, `white-space: nowrap`. Icon 14px, `aria-hidden`. The word "fixed" appears only in PROVEN FIXED and NOT FIXED YET. A pill beside a proven fix shows the proof date in the caption below, "Re-scan passed 12 Nov 2026".

### 5.4 Buttons
Reuse the existing `pe-btn` classes (`pe-btn--gold` primary, `pe-btn--dark` secondary, `pe-btn--sm` 44px high, `pe-btn--danger` in `portal.css`). One primary per card. Disabled shows 50% opacity and `cursor: not-allowed`. A working action shows the busy verb ("Scanning...") and stays disabled until the request ends.

### 5.5 Empty state (`EmptyState`, `.empty`)
Centred card, dashed `--db-line` border. Icon 28px in `--db-ink-3`, h3 (what is missing, in plain words), one sentence of why and what to do, and at most one button. Examples: "No findings yet" / "Run a scan on a verified domain and the results land here." Never a decorative illustration, never fake sample rows. If the backend for the view does not exist yet, the empty state says so: "This view is not built yet."

### 5.6 Loading skeleton (`Skeleton`, `.skel`)
Same size and radius as the card it stands in for (so the page does not jump): `--db-card` fill, `--db-line` border, one shimmer bar of `--db-line` at 40% moving 1.4s linear infinite. `role="status"` on the wrapper with a visually hidden "Loading". Under `prefers-reduced-motion: reduce` the shimmer is off and the block is static. A list loads as 3 skeleton cards. Skeletons never show for more than the request: on error they are replaced at once.

### 5.7 Error state (`ErrorState`, `.err`)
Card with a 3px left border `--db-st-returned`, h3 "We could not load this", the plain reason from `OWNER_ERRORS` or `PORTAL_ERRORS` (never a raw code or stack), and a "Try again" button that reruns the call. Offline reads "You look offline. Check the connection and try again." A 401 sends the person to `/app/login` with the return path. Region has `role="alert"`. Partial failure: the cards that loaded stay, only the failed card shows the error state.

### 5.8 Forms
Label above input, always visible. Input min-height 44px, font 16px, 1px `--pe-line-strong` border, gold focus ring. Help text 13px under the field, error text in `--db-st-returned` with an icon and `aria-describedby`. Destructive actions (delete, revoke) use `pe-btn--danger` and a confirm step that names the thing being removed. Toggles are native checkboxes (`accent-color: var(--pe-gold)`, 18px) with a label at least 44px high.

### 5.9 Toast and status line
Short result of an action goes in a `role="status"` line under the button that caused it (existing `.status`), not a floating toast. Errors use `role="alert"`.

## 6. Table rules

Tables are for comparing rows by column (scans, invoices, estate domains, team, audit log). A list of things with actions is cards, not a table.
- Phone: tables with more than three columns become a stack of cards, one per row, with the column name as a small label before each value (`data-label` attribute plus CSS `::before`). Tables of three columns or fewer may stay a table.
- Desktop: real `<table>` with `<caption>` (visually hidden if redundant), `<th scope="col">`, sticky header only if the table scrolls inside its box, row height 48px, zebra off, hairline `--db-line` between rows.
- Numbers align right and use `font-variant-numeric: tabular-nums`. Dates use the same format everywhere: `12 Nov 2026`, with time `12 Nov 2026, 2:05 pm` (Australian time, `Australia/Brisbane` unless the account says otherwise).
- Sorting: only when more than 10 rows. A sort button inside the `th` with `aria-sort`.
- Never paginate under 50 rows. Over 50: "Show more" button that adds 50. Always say how many rows are shown of how many.
- Empty table uses the empty state, not an empty grid.
- Wrap in `.tablewrap { overflow-x: auto }` and give the wrapper `tabindex="0"` and an `aria-label` so it scrolls with a keyboard.

## 7. Chart rules

Charts are rare: Business Level history, hours ledger, scan grade over time. No chart library, inline SVG only.
- One chart per card with a title that states the finding ("Your grade went from D to B in 6 weeks"), not just the metric.
- Line or step line for a score over time, bars for counts per period. No pie, no donut, no 3D, no gradient fill.
- Colours: line `--db-accent`, grid `--db-line`, axis text `--db-ink-3` at 12px. Where a series needs a second colour use `--db-st-proven`. Never rely on colour alone, label the ends of a line directly.
- Axis starts at zero for bars. Level history is a step line from L1 to L10 with the 10 levels as the y axis ticks.
- Every chart has a text twin: an `aria-label` summary and a "Show the numbers" `<details>` containing the table of the same data.
- Few points: under 3 data points show the numbers, not a chart, and say "History starts on 12 Nov 2026".
- Modelled series are drawn dashed and captioned MODELLED.
- Tooltips are not required. Show the latest value as text beside the line end.

## 8. Owner dashboard hierarchy (business plan section 3)

The overview (`/app`, `app/app/client.tsx` with `components/app/dash/*`) reads top to bottom in this order. Order does not change between phone and desktop, only the grid.

1. Header: eyebrow "Your business", h1 the domain (or "Your domains" with the picker when there is more than one), the domain picker, status line.
2. First-run onboarding and notices strip (`Onboarding`, `Notices`), only when there is something to say. Collapsed when empty.
3. Top row, always present: **Business Level** tile (L1 to L10, level name, 10 segment bar, points bar, what the next level needs, badge line) and **Hours given back** tile (hours, MODELLED caption, last re-scan pill, RE-SCAN NOW primary, SHOW MY REPORT secondary).
4. **Quests**: "Fix these next". One-tap fixes, a DIY guide or a hire. Each quest card: title, evidence, kind pill (one tap, guided), points, minutes by hand versus with the plan (MODELLED), buttons FIX IT (UNDOABLE), OPEN GUIDE, HIRE A PRO. Open quests first, done quests behind a "Done" details.
5. **Findings with state**: every finding as a card with its state pill (proven fixed, fault returned, monitoring, open, could not be read), worst first (fault returned, open, could not be read, monitoring, proven fixed), the detail and the proof line. A fault that returned is never hidden behind a filter by default. Counts row above the list: N open, N fault returned, N proven.
6. **Plan and billing**: plan tier, monitor on or off, link to billing. Recent activity inside a `details`.
7. Foot line: "We read public DNS records only and touch nothing on your servers."

Rules: the Business Level and hours never leave the top. A page that is not the overview repeats a one line "L4 of 10, 6 hours given back" strip only if the lane brief asks for it.

## 9. Page recipes (what each existing page becomes)

- Estate (`/app/estate`): header, stat tiles (domains, verified, open quests), then one card per domain with Level segment bar, state counts and a link into the overview. Add domain is a card at the end, not a modal.
- Findings and quests: the card in 5.1 with the state pill, filter chips (All, Open, Fault returned, Proven) as a toggle group with `aria-pressed`.
- Billing: current plan card, invoices table (phone: cards), payment details link out to the portal, cancel is a quiet danger button with a confirm.
- Account: hub of links grouped by `MORE_LINKS.group`, then identity (email), password change, export my data, delete account (danger, confirm).
- Keys: key list as cards (scopes, caps, created, last used), create form, revoke with confirm. The secret is shown once, in a mono `pre` with a copy button.
- Auth pages (login, signup, forgot, reset) keep the centred `ap-auth` layout and gain the same field and error rules.

## 10. Motion, focus, accessibility

- Transitions 180ms (`--pe-dur`, `--pe-ease`) on colour, border and transform only. All motion off under `prefers-reduced-motion: reduce`.
- Focus: every interactive element shows a 2px `--db-focus` outline with 2px offset, never `outline: none` without a replacement.
- Targets 44px minimum, 8px apart.
- Landmarks: one `main` per page, `nav` with an `aria-label` for the tab bar, a skip link first in the tab order that jumps to `#main`.
- Every icon-only button has an `aria-label`. Decorative icons are `aria-hidden`.
- Live regions: `role="status"` for results, `role="alert"` for errors, never both at once.
- Text can be zoomed to 200% without loss. No text in images.

## 11. Honesty and copy checklist (every lane)

1. No sample or placeholder data shown as real. No numbers without a source named in the lane test.
2. If the backend for a view does not exist, the page says "This view is not built yet" and offers no dead buttons.
3. A feature that records a setting but does not yet act on it says so beside the setting ("Saved. Emails for this are not sent yet.").
4. Australian English (organisation, colour, licence), AU$ prices, dates `12 Nov 2026`.
5. Zero em or en dashes, none of: leverage, robust, seamless, cutting-edge, unlock, delve, holistic, streamline, ecosystem.
6. No fear, no countdowns, no scarcity, no hidden tracking. A no is welcome.
7. No model call billed to us. Anything that would call a model says so and is off by default.

## 12. File and test conventions for lanes

- New page: `app/app/<name>/page.tsx` (server wrapper with metadata, `robots: noindex`), `client.tsx`, `<name>.module.css`, `model.ts` (pure functions, unit-testable without React).
- New backend: `portal-api/src/<name>.ts` plus one route registration line in `portal-api/src/index.ts` inside the signed-in block, scoped to `a.id`.
- Migrations number from 0031 (highest on w51/base is 0030_hire_requests). Each migration lane has its own number, additive only, `CREATE TABLE IF NOT EXISTS`.
- Client calls go through `lib/owner.ts` or a new `lib/<name>.ts` using `call(api, ...)` from `lib/portal.ts`.
- Tests: `scripts/test_<name>.mjs` for model and static structure, `portal-api/test/<name>.test.ts` for backend. Payment code is never touched. Add one line to `scripts/test_manifest.txt`.
- Checks run on the cloud runner only: `scripts/cloud_check.sh $(git rev-parse HEAD) tsc <tests>`.
