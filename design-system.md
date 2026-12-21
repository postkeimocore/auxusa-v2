# AUX Global EC — design system

This document is the **source of truth for layout and typography in the V2 implementation**. The KINTO USA reference concerns photography and the visual mood only; it must not override the rules established for AUX in V1.

## Site-wide rules (summary, 2026-10-15)

These rules collect the intent behind the October brush-up. They apply to every page; any exception must be written down with its reason.

| # | Rule | Why |
|---|---|---|
| 1 | **Routes to another page are buttons**: `.btn-outline.has-arrow` (secondary) or `.btn-fill.has-arrow` (primary). Underlined text links are not used for page routes; in-page jumps may use a small text link with ↓. | A route is an action; a box reads as clickable and keeps one visual language. |
| 2 | **Product cards that lead to a PDP show image, product name and price only** — no description under the name. **Product card grids are always 4 columns on desktop** (lists, MOMENTS rows, related tools), even when the last row is not full; 4/5 photo ratio. The 2-up featured pair on collection pages and the PDP comparison carousel are the exceptions. | The card's job is recognition and click-through; one grid keeps every listing the same rhythm. |
| 3 | **Names of categories, moments and business sectors used as card titles or section headings are set in the serif heading role** (Cardo). Product names and UI (menus, indexes, filters, buttons) stay in the sans role (Inter). | Serif marks editorial / world-building names; sans marks shopping and controls. |
| 4 | **One arrow**: the harpoon arrow `.arw` (line + upper barb only), 24px; `.arw-long` 48px for category doorways; `.arw-down` for in-page jumps. Drawn as an SVG mask filled with `currentColor` (anti-aliased diagonal). No `→` glyphs in the UI. | One recognisable mark across buttons, rows and cards. |
| 5 | **Five colours only** (white, surface, line, muted, ink). Buttons inherit text colour — no browser-default (e.g. iOS blue) colours. | Removes meaningless grey variations; enforced by the checker. |
| 6 | **No full-width divider lines between sections**; whitespace separates sections. Lines only inside components. | Quieter pages, closer to the reference. |
| 7 | **Labels (eyebrows) only where they inform**: doorways to another page or a concept the heading does not name. **Numbers only for real sequences.** | Structure should encode information, not decorate. |
| 8 | **Section heading rhythm**: heading → intro 16px, intro → content 32px; intro measure up to 720px; `text-wrap: pretty`. | Groups heading and text, separates them from content. |
| 9 | **One display heading per content block**; secondary blocks use H3 size or the uppercase utility heading. | Keeps the photo and one statement as the loudest elements. |
| 10 | **Spacing, type and line-height tokens only** (8px spacing incl. 160/192/224 for editorial whitespace, 4px type steps, 8px line-heights, six tracking tokens). | Run `node scripts/check-design-grid.js`. |

## Original project sources
- `postkeimocore/auxusa/wf-design-foundation.css`: strict 8px space grid, 4px typography sub-grid and 8px vertical baseline
- `postkeimocore/auxusa/wf-layout-system.css`: 8px layout and proximity logic

## Size tokens

| Category | Tokens | Rule |
|---|---|---|
| Core spacing | 8, 16, 24, 32, 40, 48, 56, 64, 72, 80, 96, 112, 128px | 8px increments |
| Large editorial spacing | 160, 192, 224px (`--space-20/24/28`) | Only for large whitespace around editorial statements (e.g. THE AUX DIFFERENCE: 224 above, 192 below) |
| Micro spacing | 4px | Explicit small-control exception |
| Desktop page gutter | 80px | Reduced at breakpoints: 64, 48, 32, 24px |
| Typography metadata | 12px / 16px line-height | Short labels only (eyebrows, nav, filter / sort labels, counters, scale marks); never sentences, captions, names or specs (2026-12-22) |
| Body | 16px / 24px line-height | Customer-facing explanatory text minimum |
| Card heading | 16px / 24px line-height | Reusable card labels |
| Lead | 16px / 32px line-height | Introductory copy (same size as body, more open leading) |
| H3 | 24px / 32px line-height | Heading |
| H2 | 32px / 40px line-height | Section heading |
| H1 | 48px / 56px line-height | Page / product heading |
| Statement | 64px / 64px line-height | One brand statement per page only (e.g. `Knife. Fork. AUX.`) |
| Mobile (≤640px) | H1 32/40, H2 24/32, H3 20/32, Statement 40/48 | Reduced media query |

**Quiet type volume (2026-10-14 brush-up).** Headings were reduced so photography carries the page and type stays low, as on the KINTO reference. Section backgrounds no longer alternate white / mist; whitespace separates sections, and tonal fills remain only on panels (hero, business split, footer).

All actual site values must use these tokens or conform to the same grids. Typography sizes are 4px multiples; line heights are explicit 8px multiples. A 1px border or SVG stroke is a visual boundary, **not** spacing. Percent widths, image aspect ratios and flex ratios are layout proportions rather than spatial unit values.

## PDP alignment contract
- Gallery thumbnails, main photo, and right product-info content share one top reference.
- `--pdp-top-gutter:var(--space-8)` on desktop = **64px**.
- On narrower widths use `var(--space-6)` = **48px**; on mobile `var(--space-4)` = **32px**.
- Do not restore `67px`, `45px` or one-off paddings because they used to be present visually.
- Changing one column's gutter requires checking the other column and the full page hierarchy.

## Reusable layout and text contracts
- Site sections, footer and header use the same `--page-gutter`.
- The default body size is 16px with 24px line-height.
- Metadata can be 12px, but functional CTAs and explanatory content must remain readable.
- Favor token-driven classes over per-page overrides. Grouped layout changes must be validated across desktop/tablet/mobile.
- Do not add page-visible wireframe instructions, nonfunctional review counts or meaningless labels.

## Grid validation

```bash
node scripts/check-design-grid.js
```

The lint script rejects CSS spatial lengths that are not 8px multiples (except permitted 4px micro-spacing), font sizes not on the 4px scale, line-heights not on the 8px scale, and spacing expressed as arbitrary percentages. This prevents ad hoc dimensional patches from silently changing the design system.

## Letter spacing

V1 has six tracking tokens, defined in v2.css:

- Display: 0.035em
- Heading: 0.05em
- Body: 0.03em
- UI controls: 0.06em
- Eyebrow: 0.12em
- Index: 0.08em

Letter spacing uses em values rather than the 8px spatial grid. The CSS checker accepts only these tokens.

## Visual direction — Quiet Precision / desktop HOME (2026-10-14)

**Reference hierarchy.** KINTO USA is a reference for restraint, negative space, image-to-type balance and quiet interaction. It is not a source of ready-made layouts or additional site sections. AUX's unique signal is usefulness grounded in precise tool shapes and everyday dining, not luxury decoration. Retain the established V1 information architecture.

### Visual roles and invariants

| Role | Rule | Example |
|---|---|---|
| Heading type | Cardo **400**, Baskerville / Georgia fallback; Japanese serif fallback | H1/H2 and editorial H3 across HOME, collections, PDP, brand pages |
| Body/UI type | Inter **400/500/600**, Helvetica Neue / Arial / Japanese Gothic fallback | Paragraphs, menus, buttons, product-card names, category labels, support links |
| Letter spacing | `--tracking-display:.035em`, `--tracking-heading:.05em`, `--tracking-body:.03em`, `--tracking-ui:.06em` | Slightly wider than V1; apply via shared typography roles, not one-off selectors |
| Primary text | `--ink` / `--text` on white/paper | Purchase CTAs and descriptions |
| Backgrounds | White, original mist `#f5f5f3`, original hero panel `#f3f3f1`; no additional color theme | Section grouping |
| Photography | Use large image frames **within** the existing content hierarchy | Hero split, AUX DIFFERENCE collage, MOMENTS asymmetry |
| Section spacing | Use established `site-section`, `compact` and `--page-gutter`; no one-off discretionary blocks | Home and lower-page sections |
| Actions | `btn-fill` primary, `btn-line` secondary; identical component rules across backgrounds | Product and story routes |
| Carousel | Preserve **3** featured tools and the page counter; each 8px visual dot has a 40px touch target | HOME hero rail |
| Hero title | Intentionally H2 size (32/40) on the HOME h1 so the photograph leads | HOME hero caption |
| Scatter statement | Intentionally H2 size with a 48px line-height (mobile: token 32px) for an open, quiet setting | THE AUX DIFFERENCE |
| Navigation | `SHOP` first; `FOR BUSINESS` as a boxed button (`.nav-business`) at the right end | Global header |
| Footer | Original calm five-column footer; no giant image + duplicate wordmark | Site-wide |

### HOME hierarchy (no supplementary invented chapters)

1. Photo-led hero (2026-10-14): full-width photograph with an 80px rail (vertical product name + 3-slide pager). Product caption bottom-left on a dark scrim: label, product name, one-line copy, price / feature, `View product` button
2. THE AUX DIFFERENCE — centred statement (max 480px) with photographs scattered behind it as background; slight scroll drift on desktop, disabled for reduced motion
3. Featured products — four product cards
4. COOK / SERVE / TABLE — equal category entry cards
5. Knife. Fork. AUX. — single identifiable typographic brand statement
6. MOMENTS — four established themes; headings follow shared Cardo serif role
7. FOR BUSINESS — understated pale split (never a black advertisement band)
8. WHY AUX teaser — craftsmanship proof / footer

**Not in scope:** extra “Made for sharing” or “At home, at the table” photo chapters, Journal, Newsletter, modal PDP, oversized footer AUX overlay, one-off serif/sans font declarations that bypass shared typography roles. Any new content section requires a content role, not merely visual variety.

### Design acceptance gate

Before publishing style work: (1) check each existing section against this role table; (2) run `node scripts/check-design-grid.js`; (3) visually inspect the desktop homepage at the same viewport and compare with the previous screenshot; (4) confirm carousel page indicator and navigation; (5) verify one product page still renders. The grid test alone is necessary but never sufficient for visual quality.

## Typography revision — Figma Make × KINTO reference (2026-10-14)

The user-provided Figma Make CSS uses **Cardo / Inter**. Its serif headlines are set with airy letter spacing (often `.08em`), and body uses Inter with `.06em`. AUX adopts the **role split**, not the source's tiny 9–12px body sizing. To retain AUX's minimum 16px / 24px body contract and avoid overly open long paragraphs, AUX deliberately uses more moderate body tracking (`.03em`) and headline tracking (`.035em` / `.05em`).

Use shared font role selectors in `v2.css`: H1/H2/story H3 = serif, product/category/interface labels and prose = sans. Do not switch fonts by individual page or append section-specific font overrides. Keep the established 4px type scale, 8px line-height grid and 8px spacing grid unchanged.

## Colour system (2026-10-14)

The storefront uses **five colours**, each with a single role. Grey variations that carried no meaning (about 80 near-identical values) were folded into these tokens.

| Token | Value | Role |
|---|---|---|
| `--white` | `#fff` | Page background; text and buttons placed on photographs |
| `--surface` | `#f4f4f2` | Tonal panels: footer, business band, image placeholders, hover fills |
| `--line` | `#dddddb` | Hairlines, dividers, inactive pager dots |
| `--muted` | `#666` | Secondary text (descriptions, captions, labels, meta); borders of form controls (≥3:1) |
| `--ink` | `#232323` | Primary text, headings, primary buttons (incl. FOR BUSINESS), active states, focus rings, link underlines |

- Contrast: `--muted` is 5.7:1 on white and 5.2:1 on `--surface`; `--ink` passes everywhere. Light greys such as `#999` / `#aaa` for text are no longer used.
- Photo scrims are `--ink` at reduced opacity via `color-mix(in srgb,var(--ink) N%,transparent)`. Text on photographs is always `--white`.
- Literal colours are allowed only inside `:root` and in the review chrome (preview bar, page rail, stage). `node scripts/check-design-grid.js` fails on any other literal colour.

## Buttons (2026-10-14)

One component family: 48px min height, `0 24px` padding, 16/24 type, UI tracking.

| Class | Role |
|---|---|
| `.btn-fill` | Primary — ink fill, white text (ADD TO CART, FOR BUSINESS). Hover inverts. |
| `.btn-outline` | Secondary — 1px ink outline, ink text (e.g. `Why AUX` in THE AUX DIFFERENCE). Hover fills ink. |
| `.btn-outline.on-photo` | The same outline in white for buttons on photographs (HOME hero `View product`). |
| `.btn-line` | Tertiary — text link with an ink underline. |
| `.has-arrow` | Appends `→` to a fill / outline button. |

## Dividers (2026-10-14)

No full-width lines between sections (footer top, filter bar, MOMENTS product row were removed). **Exception (2026-10-15, user decision):** the header keeps a 1px `--line` rule at its bottom at all times; the dropdown bar therefore has only a bottom rule. Sections are separated by whitespace. Lines remain only inside components: lists, accordions, tables, indexes, the comparison grid, and the footer copyright rule.

## Intentional exceptions

- HOME hero pager: 32px pitch (user request); each dot's target is 40×32px, above the 24px minimum target size.

## Section heading rhythm (2026-10-15)

`.section-head`: heading → intro text **16px**, intro text → content **32px** (twice the first gap). Intro text measure up to 720px; all paragraphs use `text-wrap: pretty` to avoid one-word last lines. Applies site-wide.

## Navigation dropdowns (2026-10-15)

`SHOP ▾ | COOK | SERVE | TABLE | MOMENTS | WHY AUX | SUPPORT ▾ | [FOR BUSINESS]`. SHOP opens SHOP ALL / Leye TONGS / Leye TOOLS; SUPPORT opens FAQ / SHIPPING / RETURNS / CONTACT. On hover or keyboard focus a full-width bar opens under the header with centred 12px uppercase links separated by short `--line` rules (KINTO reference). Clicking SHOP goes to Shop All, SUPPORT to FAQ. On narrow screens the header is menu icon / centred logo / `CART (0)`, and sub-links are listed under their parent inside the menu.

## HOME specifics (2026-10-15)

- Route links on HOME are boxed buttons (`.btn-outline.has-arrow`); `Why AUX` in THE AUX DIFFERENCE is `.btn-fill`. The MOMENTS teaser has no button: each of the four moments is itself a link with an arrow.
- Category card names (COOK / SERVE / TABLE) use the serif heading role at H3 size (24/32).
- Knife. Fork. AUX.: intentional — the photo column (max 528px) and a content-sized text column are centred as one group, so this one section has wider, equal side margins.
- FOR BUSINESS band: the `--surface` panel has 96px top and bottom padding so it is taller than its photo.
- WHY AUX teaser: photo left, text right.
- Footer: logo block left; SHOP / DISCOVER (MOMENTS, WHY AUX, FOR BUSINESS) / SUPPORT grouped at the right edge.
- Phone hero keeps the desktop composition with a 56px rail; the page counter is hidden at that size.

## Header behaviour (2026-10-15)

- The header is sticky at the top of the viewport (`z-index:40`); anchored sections use `scroll-margin-top` equal to the header height (80px, 72px on narrow screens).
- While a dropdown is open, the bar has thin `--line` rules top and bottom, and the page below is dimmed with an ink scrim at 16% (`color-mix`).
- **Language switch (2026-11-18).** `English ⌄` / `日本語 ⌄` sits first in the utility group, in the same 12px utility text and caret as the menu. Its list (English, 日本語, each written in its own language; the current one underlined) drops from the switch itself, right-aligned, white with a `--line` border, 128px wide, items 8 / 16 padding. Deliberate exception to the full-width dropdown bar: two items do not need a bar or the scrim. On phones the switch leaves the header (no room beside the logo and cart) and becomes the last row of the menu; the open menu scrolls inside itself (`max-height: 100dvh − 72px`) so that row and FOR BUSINESS stay reachable. The choice sets `?lang=`; in the XProof export, moving to another page keeps `?lang=ja`.

## Shop All (2026-10-15, V1 structure)

No image hero. Short intro (H1 `All Products` + one line) → COOK / SERVE / TABLE category doorways (shared component with HOME and WHY AUX) → listing toolbar → product grid → MOMENTS exit.

## Listing toolbar (2026-10-15, V1 composition)

Used on every product listing (Shop All, COOK / SERVE / TABLE, Leye TONGS / Leye Tools). Parts follow the V1 wireframe; values follow the V2 system.

- A 64px bar between two `--line` hairlines (component lines), 40px above the grid.
- Left: `FILTER` label (12px, index tracking, muted) + chips (40px high, `0 16px`, 1px `--muted` border; active = ink fill, white text).
- Right: `SORT` label + select (Featured / Name A–Z / Name Z–A), same 40px control style with a small caret.
- Filters use the dimension the page does not already fix: Shop All and family pages filter by COOK / SERVE / TABLE; collection pages filter by Leye TONGS / Leye TOOLS. Only options that exist in the list are shown. Filter and sort reset when the page changes.
- Family pages keep their image hero (it carries the appeal before the list); the `PRODUCT FAMILY / N ITEMS` label is removed.

## PDP comparison carousel (2026-10-15)

`Which tool fits your task?` compares **all thirteen tools**, the current product first (tagged VIEWING, `--surface` fill). It reads as one table: cards share `--line` separators and the Best for / Length / Moment rows line up. Desktop shows 4 cards (3 ≤1168px, 2 ≤880px, 80% peek ≤552px); scroll-snap per card; 40px prev / next buttons step one page; a `1–4 / 13` counter; buttons turn `--line` when an end is reached. The previous arrow is the harpoon arrow mirrored. The buy-box jump link reads `Compare all AUX tools ↓`.

## PDP customer reviews (2026-10-15)

After the comparison carousel. V1 composition: rating overview on the left (score `— / 5` in the serif at H1 size, stars, `[Number of reviews]`, `Write a review` outline button), review list on the right (meta column 160px: stars / `[Verified buyer]` / `[Date]`; content: `[Review title]` + `[Customer review text]`), rows separated by component hairlines. Placeholders stay bracketed until real review data exists.

## HOME updates (2026-10-15, later)

- Hero pager: three vertical bars (2px line, 32px tall, 40px targets). The active bar fills with ink over **3s** and the hero advances when it is full; it keeps running while hovered. Slides are stacked and **cross-dissolve (1.2s)**; the active photo **zooms 100% → 106%** over the interval; caption and vertical name dissolve with it. Reduced motion: no auto-advance, active bar shown full. Only the hero is re-rendered on a slide change.
- THE AUX DIFFERENCE photos: start 64px below the hero. On scroll each photo fades in as it enters from the bottom of the viewport and fades out as it passes towards the top (full opacity in the middle half), with a small drift on desktop (max 40px). Reduced motion: static, fully visible.
- Featured products: `Shop all products` button centred.
- Category doorway cards: 16px right inset after the arrow so it does not crowd the next card.
- FOR BUSINESS band: no label; `For Business` is `.btn-fill`.
- MOMENTS teaser: label, heading and intro centred.

## Motion and brand-page openings (2026-10-15)

- **Scroll reveal (site-wide, KINTO-like):** content parts (section heads, cards, split columns, chapters, toolbars, reviews, etc.) fade in and rise 24px over 0.8s when they enter the viewport, once; siblings stagger by 80ms (up to 4). Applied by script only; off for reduced motion. The HOME hero and THE AUX DIFFERENCE photos keep their own effects.
- **THE AUX DIFFERENCE spacing:** photos sit in a box inset 64px from the top and 112px from the bottom of the section, so the gap from the last photo to the next heading is 112 + 72 = 184px — the same rhythm as between Featured products and Cook. Serve. Table.
- **MOMENTS / WHY AUX opening:** full-width photo (440–720px high) with a white fade over the lower 56%; the page title (H1) is centred over the fade, 48px from the bottom; the lead is centred below. MOMENTS rows show no product count.
- **Opening title on tablets and phones (≤880px; MOMENTS, WHY AUX, FOR BUSINESS; 2026-12-21, user request):** same look as desktop (white fade, ink title), but the photo is only 440px high there, so a title placed inside it sat on the busy middle of the photo. The title (with the FOR BUSINESS label) moves into the flow and straddles the photo's lower edge: its first 80px overlap the strongest part of the fade and the rest sits on the page. The fade is drawn over the 440px photo only (clear for the top 44%, as on desktop). Ink text against the darkest 5% of pixels behind it: 7.2:1 or more (was 2.5:1 at worst).

## Later additions (2026-10-15)

- Header utilities: search, **account** (person icon; member page to come — preview toast for now), cart. On narrow screens only `CART (0)` shows.
- Collection pages: `Start with these tools.` has no intro text.
- MOMENTS jump boxes keep their layout but carry each moment's photo under an ink scrim (40%, 56% on hover) with white text.
- Down arrows for in-page jumps are the harpoon arrow rotated 90° (`.arw-down`); no `↓` glyphs.
- MOMENTS product rows: `TOOLS FOR THIS MOMENT` label and cards centred; cards keep the 4-column card width.

## More refinements (2026-10-15)

- Header (desktop): three columns — logo left, menu centred, utility icons right. Menu items show the 4px ink underline on hover as well as for the current page (dropdown parents keep it while their bar is open).
- HOME hero titles: product name only (no "Meet").
- Knife. Fork. AUX.: parallax close-up (see below). THE AUX DIFFERENCE copy (heading, text, button) uses the site-wide scroll reveal.
- A button that follows a grid of cards is centred (`.btn-row.is-centred`): HOME featured products, PDP related tools, WHY AUX explore.
- MOMENTS jump boxes are 16:9. Product rows alternate alignment for rhythm: centre (Everyday) / left (Together) / centre (Hosting) / right (Special occasions).
- Leye TONGS / Leye Tools: hero, then directly the listing toolbar and grid (no intermediate heading).

## Parallax close-up for full-width photos (2026-10-15)

Every full-width photo (MOMENTS / WHY AUX openings, wide chapters such as THE THIRD UTENSIL) and the Knife. Fork. AUX. photo scale from 100% to **150%** while the frame scrolls through the viewport, and the image lags downwards (parallax) by at most 60% of the scaled overflow so edges never show. Progress starts when the frame enters the viewport (or at page top for frames visible on load). Reduced motion: static. The HOME hero keeps its own slow zoom.

## Other refinements (2026-10-15)

- MOMENTS jump boxes: titles in the serif role at H3 size; the down arrow sits bottom-right; the title is trimmed to its cap height (`text-box: trim-both cap alphabetic`) so its visible inset top-left mirrors the arrow's inset bottom-right (16 / 16 since 2026-10-15, see below).
- Down arrow `.arw-down` is drawn vertically (16×24, barb on the right) instead of a rotated right arrow.
- WHY AUX: `Discover Fingertip Tongs` is `.btn-fill`; Design & Engineering item names use the serif role at H3 size; the text column is vertically centred against the photo.
- MOMENTS rows aligned left / right (desktop ≥881px): the `TOOLS FOR THIS MOMENT` label sits in the free fourth column — right of the products (Together at the table), left of them and right-aligned (Special occasions). Below 881px it returns above the products.

## PDP refinements (2026-10-15, later)

- Buy box: no Key feature / Use rows; no `Compare all AUX tools` jump.
- `SHIPPING → RETURNS → DUTIES & TAXES →` in one row between hairlines (wraps only below 1169px).
- Quantity: one framed control `− 1 +` (1px muted border, 48px cells).
- Accordion content: 16px / 24px muted (the 12px exception was dropped on 2026-12-22: too small to read).
- Gallery: six photos; photo frame 4:3; prev / next are 32px harpoon arrows centred vertically on the photo, white with `mix-blend-mode: difference` so they invert against any image; slide indicators are 32px bars (2px line, same tone as the HOME hero pager) 16px below the photo. Thumbnails follow the photo height; extra thumbnails scroll and the lower edge fades while more remain.
- MOMENTS jump box titles: serif 16 / 24.

## PDP product copy and specifications (2026-11-17)

- **Text and photo are one unit (2026-11-17, user rule).** Every text block that sits next to a photo names that photo in the data and describes what the photo shows (PDP main use, use cases, details; collection trios; WHY AUX lists). A use that no photo shows is left out rather than paired with an unrelated photo.
- **Uses come from US life, not from the Japanese product pages (2026-11-17, user rule).** The Japanese site sells the same tools as easy everyday helpers (miso, bento, small shrimp prep, quick housework). The global site does not translate those uses: it picks the scenes the US shoot shows (salads, steak and roast beef, pasta, tea, olives, hosting) and explains the shape and its precision, then the making. No miso anywhere; no storage, time-saving or "takes little space" appeals. The Japanese product pages remain the source for facts (sizes, materials, mechanisms), not for uses or tone. Following the strategy: the Garnish Tongs lead with tea bags, the Fine Tip Tongs with sliced steak at the table, and the Leye line on the Brands page reads "Precision tongs and kitchen tools, engineered in Japan."
- **Copy conventions (2026-11-17).** US spelling (`inquiry`, not `enquiry`). Tongs are plural (`a pair of tongs`). Shared detail headings: `Patented spring design`, `Tips stay off the table` (`… the counter` for kitchen tools). Describe what a shape helps with (`helping keep … intact`, `less likely to …`) rather than promising a result. Japanese: `盛り付け`, `端` (not `フチ`), `一体成形`, `軽い力`, and describe the structure (`先端がテーブルに触れない構造`) instead of `汚しません`.
- Every product has its own copy in `AUX_DATA.pdp` (v2-data.js): lead, optional proof line (sales or award), main use, three use cases, details lead and three detail points, specifications, care and use. Facts come from the current AUX product pages and the product spec sheet; nothing is shared between products any more.
- Buy box accordions are `Specifications` and `Care and use`, both open on load so the text can be read (and reviewed in XProof) without clicking. Specifications are label / value rows (`.pdp-specs`, 12 / 24 like other accordion content): length, width or max. diameter when the product has one, height, weight when known, material, made in. English adds inches and ounces.
- Proof line (`.pdp-proof`): meta size, muted, 16px under the lead. Not used at present: the Fingertip `1.7 million sold` was removed (2026-11-18, user) and Japanese awards are left out (2026-11-17).
- **Claims follow the AUX product pages and the spec sheet (checked 2026-11-18).** Patents: soft spring on Mini, Serving, Fry, Long, Noodle, Bread and Basting (`Patented spring design`); a patented bending process on Fingertip (`Patented bending process`); tips that stay aligned on Fine Tip. Garnish, Scoop, the whisk and the grating spoon carry no patent claim. Tsubame-Sanjo appears only where AUX says it: Serving tips (craftspeople), the grating spoon blades (craftspeople), the whisk (made in Tsubame-Sanjo). Grating spoon blades: 60°. Whisk: heads fixed with an inner plug and sealed, stated as structure only (no hygiene or waterproof claims). Fingertip Tongs is AUX's registered trademark name for TM1361 (listed as トリワケトング in the spec sheet).
- **Size check in the comparison (2026-11-17, consultant request).** The card photo is replaced by the tool itself, standing tips-up at one scale for all thirteen: 10px per cm on a baseline 16px above the stage bottom (stage 296px). Heights therefore compare across the whole carousel, like the SIZE CHECK on the Japanese buffet-tools LP, but built in HTML so it reads in English. Guide lines every 2 in (English) / 5 cm (Japanese), dashed `--line`; only the first card (the product being viewed) labels them. The tool heights are real lengths, not 8px steps (intentional: the scale is the point). Cutouts `size-<id>.webp` (20px per cm for 2x screens): eleven tongs from the LP's transparent product images, the Mini Whisk and Grating Spoon cut from the white-background product photos (12.jpg / 13.jpg). Provisional until AUX supplies the original cutouts.
- Comparison rows are `Best for / Length / Moment`; the length is the real one from the specifications (the 2026-10-15 request for a size-ordered overview).
- **Japanese view is a full translation (2026-11-18, client text check).** Everything except brand names, units, reviewer names and the copyright line is Japanese: menus and footer (商品 / 調理 / 取り分け / 食卓 / 食卓のシーン / AUXについて / ブランド / サポート / 法人・事業者向け; footer group DISCOVER = AUXを知る), eyebrows (第3の食卓道具, 設計と技術, 燕三条), MOMENTS titles and straplines, FOR BUSINESS sectors, aria-labels. Product names are `Leye` + the AUX Japanese product name (`pname()`), never a translation of the English name. The English view is unchanged; MOMENTS and FOR BUSINESS keep their English names there.
- **Japanese headings wrap at phrase boundaries.** A `|` in Japanese heading text (product names, MOMENTS and FOR BUSINESS names, long display headings) becomes `<wbr>` inside `.jp-phrase` (`word-break: keep-all`, `overflow-wrap: anywhere` as the fallback), so a heading never breaks inside a word at 1440 or 390. Body copy is not marked and keeps flowing to the line end. Add marks to any new Japanese heading that breaks inside a word.

## PDP / support (2026-10-15, later)

- Shipping / Returns / Duties & taxes row has no rules above or below.
- The first editorial section starts 32px under the buy box (buy box bottom padding 32px).
- `Made for the movement.` primary-use block has no label.
- Sub-section intro text (`.sub-head`) uses the 720px measure.
- New page **Privacy Policy** (`/pages/privacy-policy`, provisional content) in the SUPPORT dropdown, footer SUPPORT group and review page index; same template as Shipping / Returns.

## WHY AUX doorway band (2026-10-15)

One shared component (`whyBand()`) at the foot of HOME, COOK / SERVE / TABLE and the PDP (each keeps its own statement): a content-width section (640px min height) with a photo background under a 64% ink scrim, four photos scattered over it (kept clear of the centred copy, slight drift on scroll, hidden below 881px), and centred white copy — `WHY AUX` label, H1-size serif statement, one line of text, `Why AUX` on-photo outline button. Copy uses the scroll reveal.

## FOR BUSINESS (2026-10-15)

- The sector index (`Made for your place.`) uses the MOMENTS jump-box component, five across: 16:9 photo boxes under an ink scrim, serif title top-left, down arrow bottom-right on the same diagonal insets.
- Sector sections keep the alternating layout (photo left / right). The reverse rule applies only to the section's own photo (`.business-detail.reverse>.photo`), so the Suggested tools rows look the same on both sides.
- MOMENTS ends with the WHY AUX doorway band (replacing `From the moment to the tool.`). FOR BUSINESS no longer does (2026-12-21, see below).

## Galleries and comparison (2026-10-15, later)

- FOR BUSINESS sector photos are small galleries (4 provisional photos each): prev / next harpoon arrows on the photo (same component as the PDP gallery — centred, white, difference blend) and one 32px bar per photo 16px below. Switching swaps the image in place (no page re-render).
- PDP comparison: no `View product` line or rule (the whole card links to the product). Four and a half cards show (3.5 ≤1168px, 2.5 ≤880px, 80% ≤552px); the half card fades out until the end of the list; prev / next move by whole visible cards.

## Brands and Leye naming (2026-10-15)

- `BRAND` sits after WHY AUX in the header with a dropdown of the ten AUX Co., Ltd. brands (tighter 16px item padding so they fit one line); each jumps to its row on the new **Brands** page (`/pages/brand`, sample after aux-ltd.co.jp/brand). Rows: photo left (16:9); brand mark (Leye) or serif name, one line and a `More` outline button centred on the right. Brand sub-pages are not built yet. The footer DISCOVER group lists Brands.
- **Product names use the Leye brand on every URL (2026-10-15, client decision):** `Leye Fingertip Tongs` etc. in `v2-data.js` and the HOME hero slides. The hero rail shows the name without the brand prefix. The logo variants (`?logo=leye`, `?logo=leye-type`) only swap the header logo and are not maintained further.

- Product family names and the PDP category label use Leye as well (2026-10-15): `Leye TONGS`, `Leye Tools`, `Leye / TONGS`.
- The word **Leye** keeps its casing inside uppercase labels, chips and menus (`.brand-word{text-transform:none}`; the BRAND dropdown lists `Leye` as written).

- HOME copy (2026-10-15, client decision): category heading reads `COOK. SERVE. TABLE.`; the statement reads `Knife. Fork. Tongs.` (the TABLE page label follows: `KNIFE. FORK. TONGS.`).

## MOMENTS numerals and gallery autoplay (2026-10-15)

- Jump boxes (MOMENTS ×4, FOR BUSINESS ×5): 16px inset on every side, so title (top-left) and arrow (bottom-right) sit 16 / 16 from the edges.
- MOMENTS chapters carry a serif numeral `01/`–`04/` at H1 size (48 / 56, display tracking) in `--line` (#dddddb), used as ornament rather than running text; no new colour added. Wide chapters (Everyday table, Hosting): numeral 8px below the heading. Offset chapters (Together at the table, Special occasions): numeral 8px above the heading, on the heading's left edge.
- MOMENTS jump boxes repeat the numeral (serif 16 / 24, white) bottom-left, opposite the arrow, on the same 16px inset. FOR BUSINESS boxes have no numerals.
- Photo galleries (PDP, FOR BUSINESS sectors) advance every 3 seconds and loop. They pause while hovered, wait one interval after a manual click, only run while on screen, and stay still under `prefers-reduced-motion`. Switching happens in place (no page re-render).

## Hover, business columns, contact (2026-10-15)

- Clickable photo cards and boxes (HOME category cards, product cards, HOME moments, MOMENTS / FOR BUSINESS jump boxes): on hover the photo zooms slowly to 108% (1.6s) and the card lifts 8px (0.4s). Keyboard focus does the same; reduced motion turns both off. Intentional exceptions (zoom only, no lift): PDP comparison cards, because they form one ruled table inside a scroller; MOMENTS / FOR BUSINESS jump boxes, because they tile edge to edge and a lifted box leaves a gap below it.
- Jump-box arrows and numerals stay white.
- FOR BUSINESS sectors: the copy column is as wide as its text (592px max, 45% on narrower screens) and the photo takes the rest, so copy and photo are 56px apart whichever side the photo is on; photos keep to the page edges.
- Contact: the form spans the support content width (same as the policy tables). A required privacy-policy checkbox (16px, ink) sits above SEND MESSAGE; `Privacy Policy` links to the policy page.
- Product items: see **Hover rules** (2026-12-22): large cards that lift have no underline; small rows that stay in place underline the name.
- Arrow hover: every clickable element with an arrow (buttons with arrows, line links, cards, jump boxes, gallery and comparison arrows, PDP shipping rows) wipes its arrow out and back in, in the arrow's own direction: right arrows left → right, down arrows top → bottom, mirrored previous arrows right → left (0.8s, once per hover; also on keyboard focus; off under reduced motion).
- WHY AUX › THE THIRD UTENSIL heading reads `Knife. Fork. Tongs.` on one line.
- WHY AUX band (HOME, COOK / SERVE / TABLE, PDP): the four scattered photos fade in from the bottom of the viewport and out towards the top while scrolling, the same as HOME `Different forms`. Hovering the band closes up its background photo slowly (108%, 1.6s; off under reduced motion).

## Design fixes (2026-11-18, user review)

- **Product boxes carry the arrow.** Every box that opens a product page (product cards in grids, strips, MOMENTS and featured pairs; the comparison cards except the current product) has the 24px arrow at the right of the name line; the arrow wipes on hover like other links. FOR BUSINESS rows already had it.
- **Category doorways keep the photo's own shape:** 3:2 at the column width (was a fixed 440px square-ish crop).
- **PDP gallery frame is 3:2**, the shape of the photos, so the main photo's top edge lines up with the thumbnails and the buy column (the 4:3 frame letterboxed it).
- **PDP photo trios share one shape:** "Made for the movement" and "A closer look at the details" are both 3:2 (the shape of the shoot) at every width (user, 2026-11-18).
- **Product photos are cropped for what they show (2026-12-21, photographer's request via the user).** PDP gallery: the single on linen and the white cut-out are shown as closer 3:2 crops (`-single-close` / `-form-close`, the product fills about three quarters of the frame) instead of the full shot, where small tools sat tiny; the HOME featured pair's hover photo uses the same close single. "A closer look at the details": each item has its own 3:2 crop (`<id>-detail1..3`) that shows the feature named in its text — tips, spring, scoop side, holes, joint, blade — mostly from the high-resolution white cut-outs; "tips stay off the table" uses the cut-out's raised tips with their shadows below (mini and fingertip: a frame seen from the side). The close-up in "Made for the movement" (`<id>-contact`) comes from a different frame than the other use photos, so the trio never shows one frame twice. Crops are defined in `xproof/photos.py` (`FORM_BOX`, `DETAILS`, `KATOU`).
- **Stacked cards are 40px apart** (photo + text in one column: category doorways, detail cards, MOMENTS products, HOME MOMENTS, use cases), the same as the product grid rows, so text never touches the next photo.
- **WHY AUX band on tablets and phones** keeps its four photos: two above and two below the copy (copy padding 224 / 208px on tablets, 184 / 176px on phones), no drift.
- **Phone / tablet menu (≤880px)** is a drawer from the left under the header, leaving a 64px strip on the right with the page under a 32% ink scrim (tap to close). SHOP / BRAND / SUPPORT open as accordions with the caret; top-level rows 56px with a rule, sub rows 48px indented 16px; FOR BUSINESS 32px below the list, language row 24px below that. Choosing any item closes the menu; the page behind does not scroll while it is open; the menu icon turns into a close icon.
- **Reveal is a little quicker:** fade 960ms, rise 1280ms (was 1200 / 1600). A box that draws its own frame (the quantity stepper) is revealed as one piece, so the frame no longer shows before everything else.

## Design fixes, second round (2026-11-18, user review)

- **Japanese wrap span inherits everything** (`#site-app .jp-phrase{all:unset}` + keep-all): generic `span` rules (e.g. `.moment-jumps button span` 12px muted) had turned Japanese MOMENTS / FOR BUSINESS titles grey and small. Checked: every text element now has the same colour, opacity and size in English and Japanese (all pages, 1440 and 390).
- **Dropdown hover intent:** the bar opens at once and stays 300ms after the pointer leaves (visibility / opacity transition), so moving down to it — even across another menu item — no longer closes it. Item hit areas are 16px taller (bar padding 8px, items 16 / 32px padding; one-row bar still 64px).
- **Current-page line** under the menu item is a 2px stroke (was a 4px bar), also on hover. Product pages mark **SHOP** as current.
- **PDP shipping / returns / duties links** use a 16px arrow (`.arw-short`) to suit the 12px labels.
- **Sort** (listing toolbar): Featured, Most popular, Price low → high, Price high → low, Name A–Z, Name Z–A. "Most popular" is page views in production; until those exist it follows AUX's 3-year unit sales (`AUX_DATA.popular`; Scoop Tongs is not in that sheet and comes last). One price today, so the price orders keep the featured order.
- **Phone hero rail** is 40px (was 56px), so the photo is wider.
- **Photo carousels** (PDP gallery, FOR BUSINESS sectors): prev / next arrows sit in the bar row under the photo at the same 16px left / right inset, not over the photo.
- **Jump boxes with photos** (MOMENTS, FOR BUSINESS): no frame lines (they appeared before the photos faded in); boxes are separated by an 8px gap, rows share one height, and on narrow screens the fifth FOR BUSINESS box spans both columns at the same height.

## Design fixes, third round (2026-11-18, user review)

- **Dropdown bars are one height** (64px + rules) for SHOP, BRAND and SUPPORT; BRAND items use 16px padding all round. Dividers between items are 16px tall, level with the text (`button+button:before`), not the full 48px item box.
- ~~Scroll strips for the floating photos re-measure~~ — replaced in the fourth round (the strips are gone).
- **HOME scatter photos on phones and tablets** line up by row: row 1 (tall left, shorter right) shares the bottom edge, row 2 (landscape left, portrait right) shares the top edge.
- **Wide chapters** (WHY AUX "Knife. Fork. Tongs.", MOMENTS 01 / 03): heading and text are one group centred on the page, 144px apart (heading column fit-content up to 480px, text up to 592px). Phones: 16px between heading and text.
- **Japanese copy** follows the 2026-11-18 review: body text in です・ます, headings as noun phrases, no decorative commas, concrete wording. The shared PDP line "食材や動作に合わせて、つかみやすさを考えた形状。" is for tongs; the whisk and the grating spoon read "食材や手の動きに合わせて考えた形状。". The 63 lines first entered differently from the review were settled by the client on 2026-11-18 (fourth round): the client's wording is in, whether or not it follows the English word for word.

## Design fixes, fourth round (2026-11-18, user review)

- **Floating photos (HOME scatter, WHY AUX band on every page that has it) are read straight from their own position.** On each scroll frame `bindFloat` takes each photo's `getBoundingClientRect()`, sets its opacity (fade in just after entering, out near the top) and, on desktop, its drift (`translate`, ±40px), eased for a soft lag; the loop stops once settled and restarts on scroll, resize, layout change (ResizeObserver on `#site-app`) and `load`. Nothing is added to the page, so the page ends at the footer. The old IntersectionObserver strips (absolute elements appended to `body`) are removed: when the layout moved after they were laid out they sat below the footer (blank space) and the photos stayed at opacity 0. Checked on 16 pages × 4 widths × EN/JA, after resize and SPA navigation: page height = footer bottom, every photo in the middle of the viewport at full opacity.
- **PDP gallery thumbnails:** the one on show has a `--line` frame (was `--ink`) and is at full strength; the others are dimmed to 40% (72% on hover). No other page has a thumbnail list (the hero and FOR BUSINESS use bars / dots).
- **PDP comparison:** no vertical scroll inside the track (`overflow-y:hidden`); the prev / next controls stay on the right when the head stacks (≤552px); the description has no 720px cap, so on desktop it is one line; with a mouse the track scrolls by press-and-drag (`cursor:grab`, snap off while dragging, settles on the nearest card, a drag does not open a card).
- **PDP reviews ≤880px:** "Write a review" sits to the right of the score, stars and count (centred on that block, 24px column gap) instead of below them.
- **Language switch:** the underline of the current language is 2px (`text-decoration-thickness`), the same as the global nav's active line.
- **CONTACT** page: the eyebrow stays "CONTACT" in both languages (client request); the Japanese heading is "お問い合わせ".
- **3:2 photos (client request).** COOK / SERVE / TABLE "Different tools for different movements." trio (phones too, was 16:9) and the "Start with these tools." pair (were 4:3); the split heroes of TONGS / TOOLS / COOK / SERVE / TABLE and FOR BUSINESS (photo 3:2, copy centred beside it; the hero no longer has a fixed min-height); the offset chapter photos — MOMENTS 02 / 04 and WHY AUX Tsubame-Sanjo, one component (were 4:3); the photo jump boxes under the MOMENTS and FOR BUSINESS heroes (were 16:9; on phones the fifth FOR BUSINESS box still spans the row at the row height). Full-width heroes (HOME slider, MOMENTS, WHY AUX) are unchanged: at 3:2 they would be taller than the screen.
- **Split heroes on tablets and phones (≤880px)** stack, photo first at 3:2 (before: side by side down to 553px, where the 3:2 photo would float in a taller text column). From 881 to 1168px the copy column starts at the page gutter (was a fixed 96px) so the headings fit without breaking inside a word.
- **FOR BUSINESS Japanese heading** "飲食店や宿泊施設にも / Leyeのトングを。" breaks after にも and otherwise only between 飲食店や｜宿泊施設にも and Leyeの｜トングを。

## Design fixes, fifth round (2026-11-18, user review)

- **MOMENTS product rows on tablets and phones (≤880px)** fill from the left like the product grid; the odd last card no longer sits in the centre (01, 03) or on the right (04).
- **Stacked split heroes (≤880px):** the copy under the photo sits on the page gutter (40px above, 48px below), like the MOMENTS chapter text; body text keeps its 592px measure.
- **"Start with these tools." on phones (≤552px):** the two cards are ordinary product cards — 4:5 photo, 16px apart.
- **Contact form:** name, email and the inquiry select are one height (48px, 16px side padding); the select is drawn without the browser arrow and uses the listing sort control's chevron, 16px from the right edge. Send is centred at its own width (min 240px) from 553px up, full width on phones.
- **Buttons to CONTACT and FOR BUSINESS are centred on tablets and phones (≤880px)** (`.btn-row.cta-centre`): FOR BUSINESS hero and the five sector buttons, FAQ, shipping / returns / privacy, the HOME business banner and the PDP "Buying for a business?". Desktop keeps them on the text's left edge. The sector button's Japanese label wraps only between 法人・卸取引について｜問い合わせる.
- **FOR BUSINESS hero:** "Business inquiries" is a filled (ink) button, the page's main action; the sector buttons below stay outlined (client request).

## Client text and design fixes (2026-11-30)

- **English copy** follows the client's sheet comments up to 2026-11-26 (106 comments; the four WHY AUX comments of 2026-11-30 are not in yet). Buttons are in Title Case (View Product, Read More, View More, Contact Us, Send Message, Business & Wholesale Inquiries). The same button on other pages follows the comment: "View All Products" on HOME, PDP and WHY AUX; the five sector buttons on FOR BUSINESS read "Business & Wholesale Inquiries" (one code path). The footer and the Leye Tongs page heading read "Leye Tongs"; the global nav keeps its uppercase labels. COOK / SERVE / TABLE featured pairs are "Cooking / Serving / Table Essentials"; HOME's is "Signature Products". Japanese: the fourth moment is "特別な日".
- **PDP on tablets and phones (≤880px):** the gallery stacks above the buy box. The main photo runs the full page width at 3:2 (KINTO's phone layout); the bar row (48px) and the thumbnail row follow directly, so the space photo → bar equals bar → thumbnails. 32px to the label, 8px label → product name (photos one group, label + name + lead the next). The bar's 32px dashes may shrink so a seven-photo gallery never widens the page (it pushed the page 34px wider at 390px).
- **Gallery gestures:** a sideways swipe on the photo (touch, pen or mouse) changes it, on the PDP and FOR BUSINESS galleries; a tap or click on the PDP photo opens it full screen (white, photo contained, arrows, count, swipe, Esc / arrow keys, ✕).
- **PDP buy box:** quantity buttons 40px (box 42px with its border); SHIPPING / RETURNS / DUTIES AND TAXES 24px apart, 16px between rows (≤1168px; 40px was too wide). Specifications and Use & Care stay open.
- **Photo + heading + text groups** (PDP use trio and details, COOK / SERVE / TABLE trio, WHY AUX forms — `.form-collage`) on tablets and phones: 64px between groups, heading 20px / 32px (body 16px).
- **WHY AUX band** on tablets and phones: no side gutter — the photo background runs the full page width.
- **Footer** on tablets and phones: logo and line centred on the page, the line at full width (no 232px measure); the link columns are unchanged.
- **Group headings 18px / 24px at every width** (client, 2026-11-30): `--fs-group-title` / `--lh-group-title`, a named exception to the 4px type steps — 16px read the same as the text, 20px stood out too much on phones. Applies to the PDP use trio and details, COOK / SERVE / TABLE trio and WHY AUX forms.
- **PDP first "how to use" photo, stacked (≤600px):** photo → heading 16px, heading → text 8px, like the groups below it.
- **Product card:** the name runs the full width of the photo; the arrow moved down to the price row, opposite the price. In Japanese names the ® keeps to the letter before it.
- **Reveal and frames:** a box that draws a frame (border on any side, or a background of its own) fades in with its contents (`framed()` in the reveal script; fade only, its parts still rise one by one). Before, the frame showed first and the contents followed on scroll — HOME business banner, footer, listing toolbar, WHY AUX spec list, FOR BUSINESS product lists, comparison track, reviews, PDP accordion.
- **Body text wrapping:** no `text-wrap: pretty` on paragraphs (it wrapped Japanese early and left blank space on the right). Stacked heroes and the PDP buy box (≤880px) drop the 592px measure so the text runs the full column.
- **Phone menu:** any page change closes it — the logo, cart and other header buttons too, and a page restored with back / forward.
- **Product cards in a row:** the card stretches to the row and the price row sits at the bottom, so one-line and two-line names share one price line.
- **WHY AUX band, tablets and phones:** the four photos are a third to almost half the screen wide (phones 32–48%, tablets 20–32%), the outer ones running 16px off the screen edge, after Material Kitchen's "Reading Material." block. They sit close to the copy — a little overlap is fine — so the band stays compact (phones 232 / 224px copy padding — about 24px between photos and text — band ≈ 736px; tablets 232 / 224px, ≈ 768px). Desktop unchanged.
- **WHY AUX DESIGN & ENGINEERING** square photos 144px (was 96px; phones 104px, was 72px). **FOR BUSINESS suggested tools** thumbnails 88px (was 56px). The first +15% step read as no change, so both went up about 1.5×.
- **Phone menu motion:** the drawer slides in from the left over a scrim that fades in, and slides back out the same way (0.48s, ease-out curve shared with the reveal). `.mobile-open` puts the drawer on the page, `.menu-shown` moves it in; on close `.menu-shown` goes first and `.mobile-open` follows after the slide. No motion with reduced motion.
- **Accordions move like the menu:** PDP specifications / use & care, FAQ and the phone-menu groups open and close over 0.48s on the same ease-out curve — the height slides, the contents fade, and the +/− sign or caret flips at the start (`toggleDetails`, `toggleNavGroup`, `slideBox`). No motion with reduced motion.
- **Listing filter on phones (≤640px):** chips 32px high with 8px sides; the FILTER / SORT labels sit on their own line above, so the chips stay on one line (all pages at 360px and up; only COOK in Japanese wraps at 320px). The sort select fills its group and its chevron is centred on the select.
- **Comparison scale numbers stay in view:** the cm / in numbers are one layer over the left edge of the track (`.compare-scale`), not part of the first card, so they stay while the cards scroll; the dashed lines still run through every card.

## FOR BUSINESS rebuild (2026-12-21, Brewen v6 brief)

- **Copy** is the v6 document as written (`window.AUX_DATA.forBusiness`); rows marked TBC in v6 (material grade, NSF, delivery-time FAQ) are left out of the page, not shown as placeholders.
- **Order:** hero + lead + two buttons + numbers band → five challenges → four points + other benefits → Tsubame-Sanjo chapter → quality → safety → easy to use → case studies → voices → collection (jump boxes + the five sectors) → two ways to order + specifications / FAQ → closing panel. The WHY AUX doorway band is gone from this page (v6 ends on the closing panel).
- **No two neighbours share a layout.** Challenges: sticky heading left, numbered list right. Points: sticky 4:5 photo left, 2 × 2 points right. Quality / safety / easy: photo + copy split whose photo changes side each time (left, right, left), each followed by a different second part — centred pull quote, four columns, three columns. Cases: one 16:9 main case with its quote, then three 3:2 cards. Voices: 2 × 2 serif quotes. All lines sit inside components (rules between items), none run the page width.
- **Numbers band** (`.fb-numbers`): four cells between hairlines, Cardo 32 / 40 (24 / 32 on phones ≤552px so "Tsubame-Sanjo" stays on one line at 390px), `lining-nums` set explicitly. 2 × 2 at ≤880px.
- **Buttons carry the inquiry type:** `bizAction("quote" | "samples")`. Quote and samples open Contact with that type already selected (`data-inquiry` → `state.inquiry`); the contact select is Product / order, Request a Quote, Request Samples, Other. Contact has no View All Products button (removed 2026-12-22, user request). The five sector buttons are unchanged (Business & Wholesale Inquiries).
- **Case quote** (`.fb-case-quote`, OMO7 Osaka) is a surface box (32px padding, 24 on phones ≤552px) headed by a large Cardo “ in ink, replacing the earlier left rule (2026-12-21, user). The mark is `--fs-statement` (64px) with line-height 48px: Cardo draws it 16px tall, and that line-height puts its top on the box top so a 16px block holds it, 16px above the quote (tried 128px / 32px tall and 96px / 24px tall first; user: too big both times). Because the mark opens the quote, the quote's own outer “ ” / 「」 are dropped on display by `unquote()`; the copy in `v2-data.js` is unchanged.
- **Closing panel** (`.fb-close`) is a surface panel inside the gutters, 64px padding (40 tablets, 24 phones), not a full-width band: the footer is the same surface colour and the two ran together. Intentional exception to the full-width band pattern. Actions: Request a Quote (fill) and Request Samples (outline) side by side (stacked on phones ≤552px), then View All Products as an underlined text link, not a button (2026-12-21, user: the quote form is the one CTA here).
- **English headings may carry `|`** like Japanese ones: `enPhrase()` keeps each part on one line (the phone hero broke "Less effort. Yet / elegant."). The English text itself is unchanged.

## Reading size and hover (2026-12-22, user review)

- **Nothing meant to be read is set at 12px.** 12px is kept for short labels only: eyebrows and section labels, the global nav and footer links, filter / sort labels and chips, counters (`01 / 03`, `1–4 / 13`), scale marks, spec labels in the comparison cards, the quantity and shipping labels on the PDP, and the copyright line. Captions, attributions, notes, list items, policy text, PDP specs and care notes, review names and the FOR BUSINESS numbers labels move up one step to 16 / 24 (the next 4px step that is a body size), in `--muted` where they are secondary. Changed: `.fb-more li`, `.fb-pull`, `.fb-case-quote`, `.fb-voice-grid` and `.fb-figure` captions, `.fb-numbers dd`, `.policy-row dt / dd`, `.accordion details p`, `.pdp-specs`, `.review-meta`. The review name column widens from 160 to 192px so "オレゴン州ポートランド" stays on one line. The Japanese numbers labels break at word boundaries (`|` in the data) so a single character never sits alone on a phone.
- Hover: see **Hover rules** below.
- **FOR BUSINESS closing panel on phones (≤552px):** View All Products is centred under the full-width buttons; on tablets and desktop it stays at the left edge with the buttons.

## Hover rules (2026-12-22, user review)

Every clickable element answers hover in exactly one of these ways, chosen by what it is. A new component takes a row from this table instead of inventing its own effect. On top of its row, every element that carries an arrow wipes it (see *Arrow hover*). Keyboard focus shows the same as hover where the row moves or zooms; reduced motion turns movement off. The rules are also listed in `v2.css` (search `HOVER RULES`).

| # | What it is | On hover | Where |
|---|---|---|---|
| 1 | Boxed buttons and controls (a box with a border or a fill) | **Invert**: outline → ink fill and white text; ink fill → white. A box already selected (ink) turns white | `.btn-fill`, `.btn-outline`, FOR BUSINESS in the header, filter chips (SHOP / COOK / SERVE / TABLE), comparison prev / next, quantity − / + |
| 2 | Form fields | Border darkens to ink. Fields do not invert: they hold what the visitor types or picks | Contact fields and selects, the sort select |
| 3 | Large photo cards that open a product or page | **Card lifts 8px** and the photo closes up (108%, 1.6s). No underline: the moving card already shows it can be clicked | Product cards (grids, strips, MOMENTS, featured pairs), HOME category cards, HOME moments |
| 4 | Small cards and rows that stay in place | Photo closes up (108%) and **the name is underlined** | FOR BUSINESS suggested tools rows; PDP comparison cards (name only: their picture is a size scale, so it is not enlarged) |
| 5 | Photo tiles with text on the photo | Photo closes up and the scrim darkens (40 → 56%) | MOMENTS / FOR BUSINESS jump boxes, WHY AUX band |
| 6 | Plain text items | Underlined (1px, offset 4px) | Footer links, FAQ and PDP accordion questions (the label, not the + / −), anchor pills, PDP shipping / returns rows |
| 7 | Items already underlined, and icon-only buttons | Turn `--muted` | Privacy Policy link, View All Products text link, search / account / cart, menu and close icons |
| 8 | Header text items | 2px ink line | Global nav (at the header's lower edge), dropdown items, language switch |
| 9 | Image switchers | Dots and bars turn ink; gallery thumbnails go from 40% to 72% | Hero bars, gallery dots, PDP thumbnails |

No change on hover: the logo, the item already selected (current nav item, active dot or bar), disabled controls.

Changed to meet the rules: filter chips invert (they only darkened the border); PDP comparison cards underline the name; FAQ and accordion questions, footer links and the language switch underline; contact fields darken the border; search / account / cart, the menu and close icons and the Privacy Policy link turn muted; dropdown items use the 2px line; hero bars and gallery dots turn ink.


## Filter and sort: only the grid changes (2026-12-22, user review)

Choosing a filter chip or a sort order on SHOP, COOK / SERVE / TABLE and Leye TONGS / TOOLS no longer re-renders the page (the whole page used to redraw and replay its reveal). Only the product grid changes:

- The chips swap their selected state at once; the header, toolbar and everything around the grid stay as they are, and focus stays on the chip or the select.
- The grid fades out (160ms, linear), takes the new cards and fades back in (480ms, `cubic-bezier(.22,.61,.36,1)`, the menu's ease-out). No rise, no per-card stagger. A second choice mid-fade carries on from the current opacity.
- Reduced motion: the cards change with no fade.

**Shopify:** build the collection page the same way. Filters and sort live in the collection URL (`filter.…`, `sort_by`); on a change, fetch that URL with `section_id` (Section Rendering API), replace only the product grid's contents, update the address bar so a reload keeps the choice, and run the same fade (160ms out, 480ms in, off under reduced motion). The rest of the page is not reloaded.
