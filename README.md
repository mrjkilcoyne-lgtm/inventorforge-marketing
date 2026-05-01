---
realiser: rite-of-creation
created: 2026-05-01T00:00:00Z
parent_mandate: matt — "scaffold the slew, antigravity fills content"
status: scaffolded
---

# InventorForge — marketing site

Marketing front door for **InventorForge**, the patent pipeline for solo
inventors and small teams. Separate codebase from the app itself.

## What this is, and what it is not

| | This site | The app |
|---|---|---|
| Purpose | Marketing, pricing, "open the app" CTA | Actual product surface |
| Stack | Astro 5, static | Next.js 16 + Supabase + Anthropic Claude API |
| Host | Vercel/Netlify (TBD) | Civo K3s |
| Domain | `inventorforge.com` (apex) | `app.inventorforge.com` (PLACEHOLDER) |
| Repo | this one | `mrjkilcoyne-lgtm/inventorforge` (existing) |

## Stack

- **Astro 5**, pure static
- Bespoke palette: paper white, graphite ink, drafting-blue accent, single rust orange for CTAs
- Serif display + system sans body — slight blueprint nostalgia without leaning on the cliché
- No Tailwind, no carousels

## Local dev

```bash
npm install
npm run dev
npm run build
```

## Pages

- `/` — hero, pipeline diagram, six-style mention, CTAs to the app
- `/how` — six-step deep dive (placeholder copy)
- `/pricing` — three tiers, honesty rule applied (no invented prices)
- `/about` — empty until founder copy confirmed

See `STATUS.md` for what is real vs placeholder.

## Deploy

GH Actions builds. Vercel deploy step commented out pending Matt's tokens.

## Honesty note for content fillers

The schematic-engine claim — "six drawing styles, real geometry per style"
— is taken from Matt's CLAUDE.md. He has explicitly flagged that this
claim is **structural, not cosmetic**: each style must produce genuinely
different geometry, not the same drawing in different colours. Do not
soften that claim into marketing-speak that would let it become the
colour-swap lie.
