---
realiser: rite-of-creation
created: 2026-05-01T00:00:00Z
parent_mandate: matt — "scaffold the slew, antigravity fills content"
status: scaffolded
---

# STATUS — InventorForge marketing

**Phase:** scaffold-with-content (pre-Antigravity content fill, 2026-05-01). `/how` filled with all six step bodies (no examiner-readiness or registry-coverage claims invented). `/pricing` tightened to honest "TBC". Footer carries Canzuk Ltd 17074739.

**Matt-only (untouched by this pass):** `src/pages/index.astro` (six drawing styles section — colour-swap-lesson reference; "real geometry per style" must not soften), `src/pages/about.astro` (founder + advisors confirmed only).

## Real

- Astro 5, four pages: `/`, `/how`, `/pricing`, `/about`.
- Bespoke palette and type-scale per brief (paper / graphite / drafting-blue / rust).
- Six-step pipeline diagram on the home page (CSS counter-based, no JS).
- Accessibility primitives, semantic HTML, focus styles, reduced-motion.
- Header link to the app via `PUBLIC_APP_URL` env var.

## Placeholder

- Hero copy is sketch.
- All six step descriptions on `/how` are placeholder.
- All three pricing tiers — empty, honesty rule applied.
- About page empty.
- Subscribe endpoint not wired.
- Vercel deploy step commented out.

## Gaps requiring Matt's hands

1. **Hero pitch.** Replace placeholder lede in `src/pages/index.astro`.
2. **Six-step copy.** Real description per step on `/how`. Drafting and prior-art steps are highest stakes — do NOT let a content realiser invent registry coverage or examiner-readiness claims.
3. **Drawing styles section.** Six styles described on home page; copy must respect the structural-not-cosmetic constraint from Matt's CLAUDE.md.
4. **Pricing tiers.** Real prices, real caps. Honest until set.
5. **App URL.** Confirm `app.inventorforge.com` or replace `PUBLIC_APP_URL` in Vercel.
6. **DNS.** Apex (`inventorforge.com`) for this site, subdomain for the app. Coordinate with the existing K3s deploy.
7. **Vercel.** Drop the three secrets, uncomment deploy.
8. **OG image.** None yet.

## Architectural note

The existing app is at `mrjkilcoyne-lgtm/inventorforge` (Next.js + Supabase + Anthropic).
This is a separate repo on purpose. Marketing sites that share a build with
the product app pay a tax on every deploy and confuse the people maintaining
each. Two deploys, two cadences.
