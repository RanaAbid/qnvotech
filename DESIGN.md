# QNVO lead pages — design record

## Tokens (existing site — do not replace)

- Palette: navy `#02285F`, blue `#0070E8`, cyan `#01A8D2`, teal `#02B8BC`, teal-green `#05D597`, slate `#2B4473`, amber `#F59E0B`, offwhite `#F4F7FA`
- Cyan/teal: graphics and accents only — never body text on white
- Display: Sora (`font-display`) — already loaded; do not add Space Grotesk
- Body: Inter (`font-sans`) — already loaded; do not add General Sans / Satoshi
- Max content: `max-w-content` (72rem / 1152px) via `Container`
- Motion: existing `Reveal` / CSS only; respect `prefers-reduced-motion`

## Three directions considered

1. **Editorial Split** — Form on one side, explanatory copy on the other; pricing as stacked service bands with tier rows (not a 3×3 card grid). Asymmetric, matches `/contact/`.
2. **Navy Rail** — Persistent dark left rail with page title; light content plane. Strong brand, risk of repeating the contact aside on every lead page.
3. **Numbered Sequence** — Full-width vertical steps (01 form → 02 what you get). Clear for agents, but easy to look template-like.

## Chosen direction: Editorial Split

**Why:** Matches the existing contact layout language, keeps forms scannable, avoids generic card grids, and lets each page vary the split (audit: form-first; consultation: copy-first; pricing: service bands instead of cards).

## Page layouts

| Route | Layout |
| --- | --- |
| `/free-website-audit/` | Form column first on desktop; checklist + deliverables as an editorial list (not feature cards) |
| `/book-consultation/` | Copy + next-steps rail first; booking form second |
| `/pricing/` | Three horizontal service bands; each band lists three tiers as compact rows with `[PRICE — OWNER TO CONFIRM]` |

## Pricing (USD)

Pakistan delivery market converted at ~PKR 280 = $1, rounded for worldwide quoting:

| Line | Tiers (USD) |
| --- | --- |
| AI agents | Discovery $50 · Build $200 · Operate $100/mo |
| Web development | Landing page $50 · Marketing site $150 · Product UI $300 |
| Technical SEO | Audit $50 · Fix pass $250 · Monitor $100/mo |
| ERP Solutions | Service $80 · Product $200 · Custom $500 · Maintenance $100/mo |

A form submission still starts a conversation — not a locked contract.

## Copy rules

- No invented clients, metrics, or testimonials
- Services worldwide — never name USA / Middle East / Canada as markets
- Contact: `info@qnvotech.com` only
