# Project memory

## Product intent & audience

- Editorial portfolio + digital business card for Zuzanna Specjal, a photographer.
- Curated visual anchor / point of trust, not a content feed — daily photos live on Instagram & Facebook.
- Target clients: portrait, cultural/stage commission, editorial assignment, and print request inquiries.
- Homepage is a single-screen gallery experience (like the user's reference screenshot), not a classic landing page with hero + grid.

## Brand personality & voice

- Gallery-grade minimalism; timeless, curated, understated.
- Grounded artist bio tone; no marketing language, no SaaS energy.
- Quiet confidence over promotion.

## Visual design & UX direction

- Warm gallery-paper off-white background; hairline dividers; zero gradients, badges, or decorative clutter.
- Typography: Fraunces (editorial serif) for headings, Inter for titles/years/captions.
- Homepage layout (per user's reference screenshot, adapted — not a copy of Marco's site): small logo top, vertical side menu left (Portfolio / About / Contact), one large featured work centered, thumbnail rail right with numbering, calm bottom navigation; EN / DE / PL language switcher.
- Thumbnails: vertical column on desktop, horizontal row on mobile; switching thumbnails swaps the large image.
- Avoid: classic hero sections, masonry/uniform grids on the homepage, anything resembling a template landing page — the user explicitly rejected those.
- Aspect ratios of works preserved (2:3, 3:2, 4:5, 16:9, 1:1) — never uniform crops.
- Hover: subtle opacity / gentle scale only.
- Fully responsive desktop → tablet → mobile.

## Decisions, constraints & rationale

- Static curated site; no backend or persistence — in-memory only.
- Placeholder images are precisely-proportioned typographic frames with clear labels (e.g. "[ Cover photo — The Quiet Light ]") due to stock-photo service unavailability.
- All image/copy data centralized in a single data file so real photos and copy can be swapped without touching layout.
- Framework: Vite + React + Tailwind + Lucide icons; `@/` path alias for `src/` (per `.bolt/prompt`).
- Seven curated series spanning portraiture, stage/culture, editorial.
- User gives feedback via reference screenshots and rejection notes; iterate on visual structure, not just copy.

## Open questions & assumptions

- Real photographs and final copy not yet provided — assumed swap-in via centralized data file.
- Exact social handles / email / studio location are placeholder — to be confirmed.
- Bio text and project notes are bracketed placeholder copy — to be replaced with Zuzanna's actual words.
- Whether About and Contact views should adopt the same side-menu gallery aesthetic is unconfirmed.