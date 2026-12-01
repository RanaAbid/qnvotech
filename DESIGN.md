# QNVO Technologies — Design System

Master visual identity for the site redesign. Homepage ships first; every later page (23 services, 13 industries, case studies, insights, about, contact) inherits these rules.

---

## 1. Audience, industry, goals

| Axis | Decision |
|------|----------|
| Audience | Business owners and decision-makers in the USA, Middle East, Canada, UK, and Pakistan |
| Job to be done | Hire a technology partner for AI agents, custom web development, and technical SEO — with a written scope |
| Brand personality | Premium, precise, engineering-led. Confident and quiet. A design studio, not an agency template |
| Business goal | Trust through clarity and restraint. No invented clients, metrics, testimonials, or prices |

---

## 2. Critique of the live homepage (what we reject)

The live site at qnvotech.com reads as a competent but generic B2B template:

- Stock photo hero with a decorative navy curve and floating logo badge
- Amber/gold ALL-CAPS eyebrows fighting the cyan–teal brand system
- Soft rounded cards, glowing orbs, and a service marquee with 3D shapes
- Inter/Sora pairing that could belong to any SaaS marketing site
- Identical card grids for services and work
- Loud motion (intro splash, marquee) instead of quiet precision

**Do not iterate on that look.** Rebuild from the brand palette and positioning.

---

## 3. Three visual directions

### Direction A — Blueprint Precision

Swiss/engineering composition. Hairline rules, index lists, quiet surfaces. Too austere for the desired premium marketing feel after review.

### Direction B — Continuum Night

Near-black full-bleed surfaces, large display type, continuous gradient morph. Risks generic dark-mode SaaS.

### Direction C — Quiet Editorial

Warm paper + serif. Wrong for engineering services; cream+serif AI default risk.

### Direction D — Cinematic Studio *(selected — v2)*

Full-bleed photography + ambient video, oversized **Syne** display + **Figtree** body, Motion scroll/stagger, brand signal gradients, glass-lite process panels on video. Distinct from the live site’s amber eyebrows, soft orbs, and service marquee.

**Selected: Direction D — Cinematic Studio.**

---

## 4. Brand color (exact)

| Token | Hex | Role |
|-------|-----|------|
| `navy` | `#02285F` | Primary brand, dark surfaces, headings on light |
| `blue` | `#0070E8` | Primary CTA fill, interactive emphasis |
| `cyan` | `#01A8D2` | Brand signal start (Q slash / links / focus) |
| `teal` | `#02B8BC` | Mid signal (logo continuum) |
| `teal-green` | `#05D597` | Signal end / success accent (sparingly) |
| `slate` | `#2B4473` | Body text on light surfaces |

### Derived surfaces

| Token | Value | Role |
|-------|-------|------|
| `paper` | `#F3F6FA` | Page background (cool, not cream) |
| `snow` | `#FFFFFF` | Elevated light panels |
| `ink` | `#02285F` | Alias of navy for text |
| `mist` | `#E4EBF4` | Dividers / muted fills |
| `deep` | `#011C42` | Deepest navy for contrast bands |
| `signal` | `linear-gradient(135deg, #0070E8 0%, #01A8D2 45%, #02B8BC 75%, #05D597 100%)` | Logo / brand ribbon only |

**Forbidden accents:** amber/gold eyebrows, purple gradients, neon glow, pure black `#000` as a primary surface.

---

## 5. Typography

Reference: Capellan “Fusion / Fielding Brilliance” geometric stack ([99designs](https://99designs.com/profiles/capellan/designs/2099269)).

| Role | Family | Notes |
|------|--------|-------|
| Display / headings | **Poppins** | Capellan-style geometric sans. Weights 600–800. Tight tracking on heroes |
| Body / UI | **Poppins** | Same family, weights 400–600 for a unified tech-research voice |
| Meta / indices | **JetBrains Mono** | Slide counts, codes, kickers. Weight 500 sparingly |

### Scale (desktop → mobile clamp)

| Token | Size | Line height | Use |
|-------|------|-------------|-----|
| `display` | clamp(2.5rem, 5vw, 4.25rem) | 1.05 | Hero H1 |
| `h2` | clamp(1.75rem, 3vw, 2.75rem) | 1.15 | Section titles |
| `h3` | clamp(1.25rem, 2vw, 1.5rem) | 1.25 | Item titles |
| `body-lg` | 1.125rem | 1.65 | Lead paragraphs |
| `body` | 1rem | 1.65 | Default |
| `meta` | 0.8125rem | 1.4 | Mono labels, captions |

**Type rules**

- Sentence case for UI and headings (no ALL-CAPS eyebrows).
- Do not accent a single word in a headline with a different color or italic by default.
- Measure: body copy ≤ ~65ch.
- Brand wordmark may sit at display scale in the hero; nav logo stays compact.

---

## 6. Spacing & layout

| Token | Value |
|-------|-------|
| Space scale | 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128 |
| Section Y | `clamp(4.5rem, 10vw, 8rem)` |
| Content width | `72rem` (`max-w-content`) |
| Gutter | 16px → 24px → 32px |
| Radius | `0` default for structural panels; `2px` for buttons; `4px` for inputs. No 2rem “soft cards” |
| Borders | 1px `rgba(2,40,95,0.12)` on light; `rgba(255,255,255,0.14)` on navy |

**Composition principles**

- One job per section: one headline, one short support line, then content.
- Prefer **index rows**, split boards, and timeline rules over identical card grids.
- Cards only when they contain a clear interaction (FAQ expand, linked case study).
- Left-aligned content by default; centered only for final CTA when it clarifies.
- Hero: full-bleed navy plane. No inset photo cards, no wave masks, no floating badges on media.

---

## 7. Imagery & texture

- Prefer product/platform context (interfaces, structure, systems) over smiling stock teams.
- Homepage hero: full-bleed photography + **HeroAtmosphere** overlay (orbital core, dashed rings, hex chips, particle drift) remapped to QNVO cyan/teal — motion refs: [Arthean](https://99designs.com/profiles/arthean/designs/1809841) + [Capellan](https://99designs.com/profiles/capellan/designs/2099269). No purple/pink palette copy.
- Case studies: typographic platform profiles (BMS / CSM codes), not fake client logos.
- Icons: single-stroke, consistent 1.5px, navy/slate. No emoji icons.

---

## 8. Motion

| Moment | Behavior |
|--------|----------|
| Page load (hero) | Wordmark and primary copy fade/rise 280–400ms, `cubic-bezier(0.22, 1, 0.36, 1)`. One orchestrated beat — not every block |
| Hero atmosphere | Orbit spin, core pulse, chip float, particle drift, Capellan-style glow breathe; light pointer parallax on the orbit cluster |
| Hero slides | Cross-fade 400ms; progress bar; pause on hover/focus; autoplay off under `prefers-reduced-motion` |
| Scroll | Optional subtle reveal (y: 12px, 350ms). Max ~6 staggered children |
| Hover | Border/color 150–200ms; primary CTA soft lift + signal glow |
| Reduced motion | Final states only; no autoplay; no parallax; atmosphere animations off |

Do not ship intro splash screens or continuous marquees on the homepage.

---

## 9. Components (shared language)

| Component | Spec |
|-----------|------|
| **Primary button** | Fill `#0070E8`, text white, radius 2px, min-height 44px, hover `#02285F` |
| **Secondary button** | Transparent, 1px white (on navy) or navy (on paper), hover fill mist/navy |
| **Text link** | Navy/cyan underline offset 0.2em; hover signal cyan |
| **Section header** | Optional mono index (`01`) + H2 + one lead sentence. No gold eyebrows |
| **Service index row** | Title + one-line card copy + hairline; full-row hit target to service page |
| **Process step** | Mono number + title + body; vertical rule connecting steps on desktop |
| **Industry chip-link** | Text link on mist rule grid — not pill badges |
| **FAQ** | Hairline accordion; `+`/`−` in mono; no soft shadow cards |
| **Header** | White bar, hairline bottom, compact wordmark, text nav, one primary CTA. Topline: tagline + `info@qnvotech.com` only |
| **Footer** | Navy; email only for contact; no phone or address |

---

## 10. Homepage information architecture

1. **Hero** — 5 slides (AI / web / cloud-security / technical SEO themes as live content). Brand-forward.
2. **Scope** — Positioning: written scope; first three process steps as proof of method.
3. **Services** — 12 featured service areas → links into full 23-page catalog.
4. **Hub** — Collaborative-space / tech-hub panel (SPINN-inspired layout). Copy from products catalog + Q·N·V·O tagline chips; CTA to `/products/`. No invented membership or client community.
5. **Process** — All five steps.
6. **Industries** — Sector cards from `content/industries.ts`.
7. **Work** — BMS and CSM platform profiles only (no client names).
8. **FAQ** — Three questions + link to full FAQ.
9. **Contact CTA** — Discuss project; `info@qnvotech.com` only.

---

## 11. Accessibility

- Text contrast ≥ 4.5:1 for body; large text ≥ 3:1.
- Visible focus rings: `2px solid #01A8D2` with navy offset where needed.
- Carousel: pause control, keyboard arrows/dots, `aria-live` for slide changes.
- Decorative SVG `aria-hidden`; meaningful controls named.
- Sticky header clearance via `--site-header-offset` / `scroll-padding-top`.

---

## 12. Tech notes

- Stack: Next.js App Router + Tailwind CSS (existing).
- Fonts via `next/font/google`: Space Grotesk, IBM Plex Sans, IBM Plex Mono.
- Prefer CSS + existing `Reveal` over new animation libraries unless a section truly needs Motion/GSAP.
- Customize any third-party UI to these tokens; do not leave library defaults visible.
- Content truth: never invent clients, metrics, testimonials, prices, phone numbers, or office addresses.

---

## 13. Rollout

| Phase | Scope |
|-------|--------|
| Now | `DESIGN.md` + homepage redesign |
| Next | Apply tokens to Header/Footer globally, then service templates, industry templates, case studies, insights, about, contact |

When building any new page: read this file first; override only with a page note under `docs/design/` if a template truly needs an exception.
