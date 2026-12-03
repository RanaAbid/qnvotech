# QNVO SEO + AI SEO implementation prompt — smallest version (paste into Cursor)
**Prepared:** 2026-12-04 · Package: `QNVO_SEO_AI_SEO_Implementation_Package.md` (same folder — read it first, it holds every ready-to-paste block)

```
Act as a senior technical SEO engineer. Apply the SEO + AI SEO implementation package to QNVO Technologies (https://qnvotech.com, Next.js App Router + Tailwind, existing repo). Read QNVO_SEO_AI_SEO_Implementation_Package.md first — it is the source of truth for every change below. Follow the project's DESIGN.md and .cursorrules. Do not change URLs, design, copy, prices, or client names. Never invent clients, metrics, testimonials, prices, or rankings. Services are WORLDWIDE — never name USA, Middle East, or Canada as markets. Contact is info@qnvotech.com only. No phone, no address.

## 0. Verify the foundation first (do not skip)
Re-check the Dec 2 defect list live (it is UNVERIFIED after the 3 Dec restore): 9 service icons 400, og-default.png 400, favicons 400, hero -800.avif 400, .webp/.jpg heroes 400, CSP `upgrade-insecure-requests`, logo lockup 720x450, contrast failure. These are owned by Cursor_Prompt_QNVO_Server_Fixes_2026-12-01.md — run that prompt's fixes first if any defect is still live, and report what is still broken. Do not claim a defect fixed until it returns 200 live.

## 1. Publish the 4 insights (owner-approved — do this now)
- Per article (/insights/ai-agent-development-company/, /insights/custom-erp-software-development/, /insights/enterprise-software-development-services/, /insights/ai-automation-for-business-processes/): delete the "Draft for owner review" banner; remove noindex/nofollow/nocache (set index, follow); remove the "Draft · not indexed" label on the /insights/ index; make the "Related:" labels real links to their service pages.
- Add the 4 Article JSON-LD blocks from package §4e (one per article, standalone script tag). Add the 4 sitemap entries from §4c with lastmod = real publish date. Add the Insights section to llms.txt from §4b.
- Internal links: AI agent article from /services/ai-agent-development/ + /services/ai-automation/; ERP article from /services/erp-solutions/; enterprise article from /services/enterprise-software-development/; AI automation article from /services/ai-automation/. Link each article back to its service page.
- Publish the copy as-is (owner approved 2026-12-04). Do not rewrite the articles.

## 2. robots.txt + llms.txt
- robots.txt: append the 5 AI-crawler blocks from package §4a (Meta-ExternalAgent, Applebot-Extended, DuckAssistBot, YouBot, ChatGPT-User), same Disallow set as the existing blocks. Do not touch the existing bot blocks or the Sitemap line.
- llms.txt: replace with the full updated file in package §4b (adds Team page, 13 industry pages, 4 published articles; keeps the draft notices for /privacy/ /terms/ /accessibility/). Do NOT add the lead pages yet — they do not exist; the package gives the exact lines to append when they are built.

## 3. Structured data (standalone <script type="application/ld+json"> tags only — never merge JSON-LD into another script)
- Organization block from §4e on every page (homepage at minimum). If `areaServed: "Worldwide"` fails validation, omit the field — never replace it with a country list. No logo, foundingDate, address or phone (none are published).
- Service block on the 3 core service pages using each page's own verified Name + Description from §4e (AI agent block is shown in full; web-dev + technical-seo values are in the table). Same pattern for the other 20 service pages — never copy one page's block onto another. No offers, prices, ratings or reviews.
- FAQPage: one standalone script tag per page with that page's own verified Q&As from §4e (homepage 3, AI agent 6, web dev 6, technical SEO 6). This is the fix for the Rich Results Test not detecting FAQPage — verify it is detected after deploy.
- BreadcrumbList per page, same pattern as §4e (Home > Services > page; Home > Insights > article).

## 4. Meta titles + descriptions
- Apply package §4d exactly (character counts verified): trim the homepage title (63 → 55) and the technical SEO title (62 → 53); keep the other 5 titles. Apply the proposed descriptions for homepage + 3 core service pages + /services/ + /industries/ + /insights/; keep the 4 article titles + descriptions as-is.
- FIRST check in the repo: confirm each page's real meta description, canonical, and OG tags. If a service page's meta description equals its "Additional Details" text (178–199 chars), replace it with §4d. OG image: use only an image that returns 200 live — never og-default.png until it is verified fixed. Every page gets a unique description + canonical; no duplicates.

## 5. H1 checks (verify, fix only if confirmed)
- AI agent service page: no H1 was visible in a text fetch (the other two service pages show their title as H1). Check the template — add the title as H1 only if it is genuinely missing.
- /services/: H1 is the single word "Services". Change the H1 to "AI, Web Development, SEO and Software Services" (the current H2 text) and demote "Services" to eyebrow text.

## 6. Sitemap
- Add the 4 article URLs (§4c). Do NOT add the 3 lead pages yet (they do not exist). Update `lastmod` to the real date on every URL you change — do not leave the sitemap stamped 2026-11-20. Keep /privacy/ /terms/ /accessibility/ OUT of the sitemap (still drafts, still noindex).

## Verify & report (after deploy)
- Build + typecheck + lint green; zero console errors.
- curl: robots.txt shows the 5 new bot blocks; llms.txt shows Team + industries + Insights; /.well-known/security.txt and /security.txt both return 200.
- Each article URL returns 200 and its HTML no longer contains noindex; /insights/ shows no "Draft" labels; the 4 URLs are in sitemap.xml.
- Validate every JSON-LD block (JSONLint or schema validator) and run the Rich Results Test on the homepage + one service page + one article: Organization, Service, FAQPage, BreadcrumbList and Article must all be detected.
- GSC: request indexing for the 4 article URLs + /insights/ (owner's browser — report the request, do not claim indexing is complete).
- Report format: Done (file + change) / Scores or checks before → after / TODO (owner) / BLOCKED-UNVERIFIED (never mark untested as passed).
- No new pages, no URL changes, no copy rewrites, no analytics wiring. If anything in the package contradicts the repo (a slug, a title, a description), stop on that item and report it — do not guess.
```
