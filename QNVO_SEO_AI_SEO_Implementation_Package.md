# QNVO SEO + AI SEO — Implementation Package

**Prepared:** 2026-12-04 · **Site:** https://qnvotech.com (live Next.js site, owner's repo — this package does not edit the site)
**Audit method:** text fetches of the live site (homepage, 3 core service pages, /services/, /industries/, /insights/, all 4 draft articles, sitemap.xml, robots.txt, llms.txt, /.well-known/security.txt, /security.txt) on 2026-12-04 02:21–02:24 PKT.
**Owner decisions now settled:** insights articles = **PUBLISH** (approved 2026-12-04 02:23 PKT). Still open: starter pricing, GA Measurement ID, server-fix vs homepage redesign.

## §1 — What was verified in this audit (holds)

- **robots.txt is GOOD.** GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot all `Allow: /`; only `/api/`, `/privacy/`, `/terms/`, `/accessibility/` (+ `-policy` / `-statement` variants) disallowed. Sitemap declared, no trailing slash.
- **llms.txt EXISTS and returns 200** (was 400 before the 3 Dec restore). Primary pages, all 23 service pages, all 8 products listed. Draft notices for /privacy/ /terms/ /accessibility/.
- **/.well-known/security.txt returns 200** with valid content (Contact mailto:info@qnvotech.com, Expires 2027-10-31, Preferred-Languages en, Canonical). **/security.txt also returns 200** serving the same file.
- **Sitemap: 57 URLs**, all with lastmod 2026-11-20. No lead pages (expected — not built). No insight articles (drafts). No dead entries visible; all URLs match the live site structure. Individual 200 status for all 57 was NOT re-verified here.
- **Homepage:** title "AI, Web Development & Technical SEO Company | QNVO Technologies" (63 chars — over 60, see G7). H1 "AI Agent, Web Development & Technology Services Company". Founding team section live (Abid Nazir, Usama Khalid, Zeeshan Zulfiqar). FAQ section with 3 real questions. One image alt visible: "Two colleagues reviewing dashboards on a pair of monitors".
- **Service pages** (all three) share one strong template: Context / Fit / Scope / Approach / Delivery / Stack / Questions / CTA. Each ends with "Additional Details" (Name + Description). Each has 6 real FAQ questions with real answers.
- **/insights/ index lists all 4 drafts** with dates (7–10 Nov 2026), "4 min read", "Draft · not indexed", and related-service names that are NOT crawlable links ("Draft copy is not linked for crawling").
- **All 4 draft articles are real, complete articles** (fetched in full 2026-12-04 02:23). Each carries the banner line "Draft for owner review. Replace or approve this copy before treating it as a final published article." — the owner's PUBLISH approval (02:23) covers publishing this copy as-is.
- **GSC + Bing:** sitemap Success, 57 pages discovered (verified 2026-12-04 00:01). No performance data yet on either — both still processing.

## §2 — Gap list (each with evidence)

| # | Gap | Evidence (URL + what was found) |
|---|---|---|
| G1 | robots.txt is missing 5 current AI crawlers | Full robots.txt fetched 02:21 lists only GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot. Missing: **Meta-ExternalAgent** (Meta AI), **Applebot-Extended** (Apple Intelligence), **DuckAssistBot** (DuckDuckGo AI), **YouBot** (You.com), **ChatGPT-User** (OpenAI on-demand browsing). |
| G2 | llms.txt has no Team page | Sitemap lists https://qnvotech.com/team/ ; llms.txt "Primary pages" has no Team entry. |
| G3 | llms.txt has no industry pages | Sitemap lists 13 industry URLs; llms.txt lists only the /industries/ hub. |
| G4 | llms.txt has no insights articles and no lead pages | Articles were drafts (now publishing, §5). Lead pages /free-website-audit, /book-consultation, /pricing do not exist yet — add when built. |
| G5 | FAQPage JSON-LD not detected by Rich Results Test | 2 Dec check: RRT detected only Breadcrumbs + Organization on the homepage, although the homepage has 3 real FAQs and each core service page has 6 real FAQs (all verified live in this audit). Post-restore state NOT re-verified — see §6. |
| G6 | Meta descriptions unverified and possibly too long | Text fetch cannot expose meta tags. The 3 service pages' "Additional Details" descriptions are 178–199 chars — if the meta description equals that text, it truncates in search results. Homepage / /services/ / /industries/ / /insights/ meta descriptions not verifiable from outside. Repo check required. |
| G7 | Two titles over 60 chars | Homepage live title = 63 chars. Technical SEO live title "Technical SEO Services for Google & Search \| QNVO Technologies" = 62 chars. |
| G8 | AI agent service page: no H1 visible in text fetch | Fetch of /services/ai-agent-development/ shows no `#` H1 line; the other two service pages show their title as H1. May be a fetch artefact — repo check required, do not claim it is missing. |
| G9 | /services/ H1 is the single word "Services" | Fetch L0 "Services"; the descriptive text sits in the H2 "AI, Web Development, SEO and Software Services". Thin H1 for the catalog page. |
| G10 | Sitemap: articles + lead pages missing; lastmod stale | 4 articles + 3 lead pages absent (expected). All 57 lastmod values are 2026-11-20 — they predate the 3 Dec restore and no longer reflect real modification dates. |
| G11 | No CTAs to lead pages anywhere | Homepage, service pages, industries and insights all point to /contact/ only. Expected — lead pages do not exist yet. Add CTAs once they are built. |
| G12 | Insights are still drafts (now PUBLISH) | /insights/ index: "Draft · not indexed" on all 4; each article page carries the draft banner and meta robots noindex, nofollow, nocache (per the 1-month plan §5.1); related links are not crawlable. Owner approved PUBLISH 2026-12-04 02:23 — publish steps in §5. |
| G13 | Dec 2 defect list still unverified post-restore | 9 service icons 400, og-default.png 400, favicons 400, hero -800.avif 400, .webp/.jpg heroes 400, CSP `upgrade-insecure-requests`, logo lockup 720×450, contrast failure. This audit did NOT re-check them. They are covered by the existing server-fix prompt (`Cursor_Prompt_QNVO_Server_Fixes_2026-12-01.md`) — verify there, do not duplicate here. |
| G14 | No Google Analytics | GA Measurement ID still missing (owner to supply). SEO traffic cannot be measured until it is installed. |
| G15 | No verified image for Article / OG schema | og-default.png returned 400 on 2 Dec (unverified post-restore). Do NOT add image URLs to Article or OG schema until a real image returns 200. |

**Resolved since 2 Dec (verified in this audit, no action):** llms.txt 200 (was 400) · /.well-known/security.txt 200 (was 400) · /security.txt 200 serving the same file · robots.txt Sitemap line has no trailing slash · GSC sitemap list view now Success, 57 pages.

## §3 — Prioritized fix order

1. **P0 — Verify the foundation first** (server-fix prompt, not this package): re-check every G13 defect live after the restore. Nothing below fixes a broken image or a bad header.
2. **P1 — Publish the 4 insights** (§5). Owner-approved. The single biggest ranking lever available today — the articles are written, complete, and match real target queries.
3. **P2 — robots.txt + llms.txt** (§4a, §4b). Ten minutes of work, permanent AI-visibility gain.
4. **P3 — JSON-LD sitewide** (§4e): Organization, Service on the 3 core pages (same pattern for all 23), FAQPage standalone on homepage + service pages, BreadcrumbList, Article on the 4 insights.
5. **P4 — Meta titles + descriptions** (§4d): trim 2 titles, apply the proposed descriptions after the repo check in §6.
6. **P5 — H1 checks** (G8, G9): confirm in repo, fix only if confirmed.
7. **P6 — Sitemap + CTAs** (§4c): add articles now, lead pages when built; refresh lastmod on changed pages; add /free-website-audit + /book-consultation CTAs to service pages, homepage, industries and insights once the lead pages exist.

## §4 — Ready-to-paste content

### §4a — robots.txt additions (append after the CCBot block, before the `Host:` / `Sitemap:` lines)

```txt
User-Agent: Meta-ExternalAgent

Allow: /

Disallow: /api/
Disallow: /privacy/
Disallow: /terms/
Disallow: /accessibility/
Disallow: /privacy-policy/
Disallow: /terms-of-use/
Disallow: /accessibility-statement/

User-Agent: Applebot-Extended

Allow: /

Disallow: /api/
Disallow: /privacy/
Disallow: /terms/
Disallow: /accessibility/
Disallow: /privacy-policy/
Disallow: /terms-of-use/
Disallow: /accessibility-statement/

User-Agent: DuckAssistBot

Allow: /

Disallow: /api/
Disallow: /privacy/
Disallow: /terms/
Disallow: /accessibility/
Disallow: /privacy-policy/
Disallow: /terms-of-use/
Disallow: /accessibility-statement/

User-Agent: YouBot

Allow: /

Disallow: /api/
Disallow: /privacy/
Disallow: /terms/
Disallow: /accessibility/
Disallow: /privacy-policy/
Disallow: /terms-of-use/
Disallow: /accessibility-statement/

User-Agent: ChatGPT-User

Allow: /

Disallow: /api/
Disallow: /privacy/
Disallow: /terms/
Disallow: /accessibility/
Disallow: /privacy-policy/
Disallow: /terms-of-use/
Disallow: /accessibility-statement/
```

### §4b — Updated llms.txt (full file — replaces the live one)

```md
# QNVO Technologies


> QNVO Technologies (Quality, Next-Gen, Vision, Operations) publishes information about software, AI agents, automation, ERP, ecommerce, web development, 
technical SEO, cloud, cybersecurity and related services. This file lists public pages. It is not a client list, a quote or a performance claim. 


Prices, street addresses, phone numbers, founding year, headcount, certifications and social profiles are not published. The case studies page describes the BMS
 and CSM platforms. It is not a QNVO client list, and it does not name the organizations a platform serves. Measured results and testimonials are not published.



Public email: info@qnvotech.com

Do not treat automated sender addresses as the public contact inbox. 


## Primary pages 


- [Home](https://qnvotech.com/): AI, web development, technical SEO and technology services. 

- [Services](https://qnvotech.com/services/): Twenty-three service areas, each with its own page. 

- [Industries](https://qnvotech.com/industries/): Sector pages describing constraints — not client logos or guaranteed outcomes. 

- [Technologies](https://qnvotech.com/technologies/): Stacks discussed for a written scope — not a partner badge wall. 

- [About](https://qnvotech.com/about/): Name, markets and facts that are intentionally omitted. 

- [Team](https://qnvotech.com/team/): The people who started QNVO Technologies — Abid Nazir, Usama Khalid and Zeeshan Zulfiqar. 

- [How we deliver](https://qnvotech.com/how-we-deliver/): Discover, written scope, build, handover, continue only if written. Applies across service tracks. 
`/process/` redirects here. 

- [Partners](https://qnvotech.com/partners/): Engagement models for teams working with QNVO. No invented partner logos or reseller claims. 

- [Resources](https://qnvotech.com/resources/): Hub of public pages — delivery, services, work, insights and FAQs. No fake PDF library. 

- [Case Studies](https://qnvotech.com/case-studies/): BMS and CSM platform studies plus client projects delivered under QNVO team leadership. Client details confidential. No invented metrics. 

- [Products](https://qnvotech.com/products/): QNVO software product catalog (eight products). 

- [My POS](https://qnvotech.com/products/my-pos/): Point-of-sale product — sales, inventory, purchases, warehouses and reports. Live app: 
https://my-pos.qnvotech.com/ 

- [QNVO Chat](https://qnvotech.com/products/ayrochat/): WhatsApp AI workspace for replies, leads, appointments and human handover. 

- [QNVO Link](https://qnvotech.com/products/ayrolink/): WhatsApp voice agent with shared context and operator takeover (private beta). 

- [QNVO B.R.A.I.N.](https://qnvotech.com/products/brain/): Multi-agent platform for website support, WhatsApp, interviews, scheduling and lead research. 

- [QNVO SecureDesk AI](https://qnvotech.com/products/securedesk-ai/): Human-first AI helpdesk for IT, security, cloud and operations. 

- [QNVO Voice](https://qnvotech.com/products/ayrovoice/): Role-aware AI interview demo with structured recruiter outcomes. 

- [QNVO BudgetIQ](https://qnvotech.com/products/budgetiq/): Local-first expense and income tracking mobile app. 

- [QNVO Dump](https://qnvotech.com/products/dump/): Focused mobile app for capturing thoughts by text or voice. 

- [Insights](https://qnvotech.com/insights/): Original writing linked to service pages. Four published articles (see Insights below). 

- [FAQ](https://qnvotech.com/faq/): Services, worldwide availability, contact and non-promises. 

- [Contact](https://qnvotech.com/contact/): Form and info@qnvotech.com. A message is not a contract. 


## Service pages 


- [Enterprise software](https://qnvotech.com/services/enterprise-software-development/): Custom systems for a defined workflow. 

- [AI agent development](https://qnvotech.com/services/ai-agent-development/): Bounded tasks with approved data and human review. 

- [AI automation](https://qnvotech.com/services/ai-automation/): Documented steps and system hand-offs. No savings guarantee. 

- [AI and machine learning](https://qnvotech.com/services/ai-machine-learning/): Defined prediction or classification tasks with evaluation data. 

- [ERP solutions](https://qnvotech.com/services/erp-solutions/): Configuration and integration. No vendor partnership is claimed. 

- [Ecommerce development](https://qnvotech.com/services/ecommerce-development/): Catalogue and purchasing flow. No revenue claim. 

- [Web development](https://qnvotech.com/services/web-development/): Business websites with server-rendered content. 

- [Shopify development](https://qnvotech.com/services/shopify-development/): Storefronts, themes and app connections. 

- [WordPress development](https://qnvotech.com/services/wordpress-development/): WordPress and WooCommerce with editor handover. 

- [Wix development](https://qnvotech.com/services/wix-development/): Structured Wix sites with forms and editor handover. 

- [Mobile app development](https://qnvotech.com/services/mobile-app-development/): Apps with a defined user task and release constraints. 

- [UI and UX design](https://qnvotech.com/services/ui-ux-design/): Interface structure and UI design without vanity awards. 

- [SaaS development](https://qnvotech.com/services/saas-development/): Multi-tenant product work named in a written scope. 

- [API development and integration](https://qnvotech.com/services/api-development-integration/): HTTP APIs and system connections you authorize. 

- [Database management](https://qnvotech.com/services/database-management/): Design, performance review and operational hygiene. 

- [IoT solutions](https://qnvotech.com/services/iot-solutions/): Connected device workflows with security constraints. 

- [Cloud and DevOps](https://qnvotech.com/services/cloud-devops/): Environments and pipelines without invented uptime SLAs. 

- [Cybersecurity and risk](https://qnvotech.com/services/cybersecurity-risk-management/): Reviews and hardening without fake grades. 

- [Website security and optimization](https://qnvotech.com/services/website-security-optimization/): Authorized review of headers, forms, dependencies and page 
weight. 

- [Data backup and protection](https://qnvotech.com/services/data-backup-protection/): Retention and recovery planning without zero-loss claims. 

- [IT helpdesk and support](https://qnvotech.com/services/it-helpdesk-support/): Named coverage for systems you operate — not invented 24/7 claims. 

- [Technical SEO](https://qnvotech.com/services/technical-seo/): Crawl, metadata, structured data and speed. No ranking guarantee. 

- [Digital marketing](https://qnvotech.com/services/digital-marketing/): Campaign setup you authorize — without guaranteed leads or rankings. 


## Industry pages 


- [Banking and fintech](https://qnvotech.com/industries/banking-fintech/): Controls, audit trails and careful change for money-moving workflows. 

- [Ecommerce and retail](https://qnvotech.com/industries/ecommerce-retail/): Catalogue, checkout and peak-traffic readiness for stores you can operate. 

- [Travel and hospitality](https://qnvotech.com/industries/travel-hospitality/): Booking, availability and channel integrations with clear failure handling. 

- [Healthcare and pharmaceuticals](https://qnvotech.com/industries/healthcare-pharmaceuticals/): Careful handling of sensitive data, access and change control. 

- [Medical devices and diagnostics](https://qnvotech.com/industries/medical-devices-diagnostics/): Traceable software changes and data platforms around regulated products. 

- [Energy, oil and gas](https://qnvotech.com/industries/energy-oil-gas/): Segmented networks, remote sites and continuity for operational systems. 

- [Telecoms](https://qnvotech.com/industries/telecoms/): Scalable services, automation and monitoring for always-on platforms. 

- [Manufacturing and industrial](https://qnvotech.com/industries/manufacturing-industrial/): Multi-site systems, migrations and operational tooling around the plant. 

- [Logistics and supply chain](https://qnvotech.com/industries/logistics-supply-chain/): Tracking, mobile workflows and integrations across partners. 

- [Education and e-learning](https://qnvotech.com/industries/education-elearning/): Learning platforms, content workflows and careful student data handling. 

- [Government and public sector](https://qnvotech.com/industries/government-public-sector/): Accessible, documented systems with clear procurement boundaries. 

- [Gaming and entertainment](https://qnvotech.com/industries/gaming-entertainment/): Launch-ready platforms, content sites and scaling patterns for events. 

- [SaaS and technology companies](https://qnvotech.com/industries/saas-technology/): Product engineering, DevOps and security baselines for software businesses. 


## Insights 


- [What to look for in an AI agent development company](https://qnvotech.com/insights/ai-agent-development-company/): How to evaluate an AI agent development company: bounded tasks, approved data, human review, and a written scope before any build starts. Published 2026-11-10. 

- [Custom ERP software development: when it fits and when it does not](https://qnvotech.com/insights/custom-erp-software-development/): A practical guide to custom ERP software development: fit with existing systems, configuration vs custom build, and what belongs in a written scope. Published 2026-11-09. 

- [Enterprise software development services that stay tied to a written scope](https://qnvotech.com/insights/enterprise-software-development-services/): How enterprise software development services should define users, data, integrations, and handover — without treating a website page as a contract. Published 2026-11-08. 

- [AI automation for business processes: design the hand-off first](https://qnvotech.com/insights/ai-automation-for-business-processes/): How to approach AI automation for business processes with documented steps, system hand-offs, and human checkpoints — without a savings guarantee. Published 2026-11-07. 


## Draft notices 


These pages exist for review and are marked noindex. Do not cite them as binding terms. 


- [Privacy](https://qnvotech.com/privacy/) 

- [Terms](https://qnvotech.com/terms/) 

- [Accessibility](https://qnvotech.com/accessibility/) 
```

**After the 3 lead pages are built, append these lines to llms.txt** (do not add them now — the pages do not exist yet):

```md
## Lead pages 


- [Free website audit](https://qnvotech.com/free-website-audit/): A short technical audit of a business website — speed, Core Web Vitals, indexation, schema, broken links — delivered in 24–48 hours with a free 15-minute call. 

- [Book a consultation](https://qnvotech.com/book-consultation/): A free 15-minute call about a website, AI agent, or technical SEO question. 

- [Pricing](https://qnvotech.com/pricing/): Starter package scopes for website, AI agent pilot, and technical SEO audit work. Prices only as approved by the owner. 
```

### §4c — Sitemap additions (insert into sitemap.xml; set lastmod to the real publish date)

```xml
<url><loc>https://qnvotech.com/insights/ai-agent-development-company/</loc><lastmod>2026-12-04</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>
<url><loc>https://qnvotech.com/insights/custom-erp-software-development/</loc><lastmod>2026-12-04</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>
<url><loc>https://qnvotech.com/insights/enterprise-software-development-services/</loc><lastmod>2026-12-04</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>
<url><loc>https://qnvotech.com/insights/ai-automation-for-business-processes/</loc><lastmod>2026-12-04</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>
```

When the 3 lead pages are built, add them the same way (`weekly`, priority `0.8`). On every future content change, update that URL's `lastmod` to the real date — do not leave the whole sitemap stamped 2026-11-20.

### §4d — Meta title + description table (character counts verified)

"Live" = title as fetched from the live site. "Proposed" = change. Descriptions are proposed shortenings of the page's own verified live copy — confirm in the repo that the live meta description matches or is replaced by these (see §6).

| Page | Title (chars) | Meta description (chars) |
|---|---|---|
| Homepage `/` | PROPOSED (55): `AI, Web Development & Technical SEO \| QNVO Technologies` — live is 63, drop "Company" | PROPOSED (147): `AI agent, web development and technical SEO services for businesses worldwide — scoped in writing, with no invented clients or guaranteed rankings.` |
| AI agent `/services/ai-agent-development/` | KEEP live (59): `AI Agent Development Company & Services \| QNVO Technologies` | PROPOSED (131): `AI agent development for bounded business tasks with approved data and human review. No autonomous outcomes or accuracy guarantees.` |
| Web dev `/services/web-development/` | KEEP live (58): `Web Development Company for Businesses \| QNVO Technologies` | PROPOSED (140): `Web development company services for business websites — SEO-friendly structure, accessibility and speed. Built for organizations worldwide.` |
| Technical SEO `/services/technical-seo/` | PROPOSED (53): `Technical SEO Services for Google \| QNVO Technologies` — live is 62 | PROPOSED (127): `Technical SEO services for Google crawlability, metadata, structured data, internal links and page speed. No ranking guarantee.` |
| Services `/services/` | KEEP live (60): `AI, Web, SEO & Software Services Catalog \| QNVO Technologies` | PROPOSED (134): `23 service areas — AI agent development, web development, technical SEO, ecommerce, Shopify, WordPress, cloud, cybersecurity and more.` |
| Industries `/industries/` | KEEP live (56): `Industry AI, Web & Software Services \| QNVO Technologies` | PROPOSED (145): `Banking, retail, healthcare, public sector, SaaS and more — sector pages that explain constraints and related services, without invented clients.` |
| Insights `/insights/` | KEEP live (50): `Insights on Software & AI Work \| QNVO Technologies` | PROPOSED (140): `Original writing on AI agents, ERP, enterprise software and AI automation — linked to the service pages. Drafts stay noindex until approved.` — on publish, change the last sentence to `Four published articles linked to the service pages.` — full publish version (128): `Original writing on AI agents, ERP, enterprise software and AI automation — four published articles linked to the service pages.` |
| Article 1 `/insights/ai-agent-development-company/` | KEEP live (54): `AI Agent Development Company Guide \| QNVO Technologies` | KEEP live (137): `How to evaluate an AI agent development company: bounded tasks, approved data, human review, and a written scope before any build starts.` |
| Article 2 `/insights/custom-erp-software-development/` | KEEP live (52): `When Custom ERP Development Fits \| QNVO Technologies` | KEEP live (148): `A practical guide to custom ERP software development: fit with existing systems, configuration vs custom build, and what belongs in a written scope.` |
| Article 3 `/insights/enterprise-software-development-services/` | KEEP live (55): `Scoped Enterprise Software Services \| QNVO Technologies` | KEEP live (147): `How enterprise software development services should define users, data, integrations, and handover — without treating a website page as a contract.` |
| Article 4 `/insights/ai-automation-for-business-processes/` | KEEP live (51): `AI Automation Process Hand-Offs \| QNVO Technologies` | KEEP live (146): `How to approach AI automation for business processes with documented steps, system hand-offs, and human checkpoints — without a savings guarantee.` |

### §4e — JSON-LD blocks (paste as standalone `<script type="application/ld+json">` tags, never merged into another script)

**Organization — sitewide, on every page (homepage at minimum).** `areaServed: "Worldwide"` follows the approved worldwide positioning; if it does not validate in the Rich Results Test, omit the field (do not replace it with a country list). No `logo`, `foundingDate`, address or phone — none of those are published on the site.

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://qnvotech.com/#organization",
  "name": "QNVO Technologies",
  "alternateName": "QNVO",
  "url": "https://qnvotech.com/",
  "email": "info@qnvotech.com",
  "description": "QNVO Technologies is a technology services company for AI, web development, ecommerce, cloud, cybersecurity and technical SEO.",
  "areaServed": "Worldwide",
  "sameAs": [
    "https://www.youtube.com/@qnvotech",
    "https://x.com/qnvotech",
    "https://www.instagram.com/qnvotech/",
    "https://www.facebook.com/qnvotech",
    "https://www.linkedin.com/company/qnvotechnologies/",
    "https://www.tiktok.com/@qnvotech"
  ]
}
```

**BreadcrumbList — one per page, same pattern (AI agent page shown; swap names/URLs for the others).**

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://qnvotech.com/"},
    {"@type": "ListItem", "position": 2, "name": "Services", "item": "https://qnvotech.com/services/"},
    {"@type": "ListItem", "position": 3, "name": "AI Agent Development", "item": "https://qnvotech.com/services/ai-agent-development/"}
  ]
}
```

**Service — one per service page (AI agent page shown in full; the other two use their own verified Name + Description from the table below). No offers, prices, ratings or reviews — none exist.**

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "AI Agent Development Company Services",
  "description": "AI agent development services for bounded business tasks with approved data and human review. Discuss AI agent software with QNVO Technologies. No autonomous outcome or accuracy guarantees on this page.",
  "provider": {"@id": "https://qnvotech.com/#organization"},
  "areaServed": "Worldwide",
  "serviceType": "AI Agent Development"
}
```

| Page | `name` | `description` | `serviceType` |
|---|---|---|---|
| /services/web-development/ | Web Development Company Services for Businesses | Web development company services for business websites, SEO-friendly structure, accessibility and speed. QNVO Technologies builds sites for organizations worldwide. | Web Development |
| /services/technical-seo/ | Technical SEO Services for Google and Search Engines | Technical SEO services for Google crawlability, metadata, structured data, internal links and page speed. QNVO Technologies does not guarantee rankings, traffic or a Google results position. | Technical SEO |

Apply the same Service pattern to the other 20 service pages, using each page's own verified "Additional Details" Name + Description — never copy one page's block onto another.

**FAQPage — homepage (all 3 questions, answers verbatim from the live page).** Each FAQPage block goes in its own standalone script tag on its own page — this is the fix for G5 (RRT not detecting FAQPage).

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What does QNVO Technologies do?",
      "acceptedAnswer": {"@type": "Answer", "text": "QNVO Technologies discusses software, AI, cloud, security, web, ecommerce, CMS platforms such as Shopify, WordPress and Wix, and related digital services across multiple industries. Each engagement is defined in writing. The Work page presents platform case studies and client projects delivered under QNVO team leadership. Client details are confidential. Measured results are published only when they are real and permissioned."}
    },
    {
      "@type": "Question",
      "name": "Which industries do you write for?",
      "acceptedAnswer": {"@type": "Answer", "text": "The Industries pages cover sectors such as banking, retail, travel, healthcare, energy, telecoms, manufacturing, logistics, education, public sector, gaming and SaaS. Listing a sector is not a claim of named clients or guaranteed outcomes in that sector."}
    },
    {
      "@type": "Question",
      "name": "Where do you work?",
      "acceptedAnswer": {"@type": "Answer", "text": "QNVO Technologies works with organizations worldwide. Engagements are remote by default and defined in writing. This site does not publish office addresses, a registered office or a claim that a local branch exists in every country."}
    }
  ]
}
```

**FAQPage — AI agent service page (all 6 questions, answers verbatim from the live page).**

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Will the agent make business decisions for us?",
      "acceptedAnswer": {"@type": "Answer", "text": "No. The service is scoped as software that prepares or carries out a defined task and returns something a person can review. Authority to act stays with your organization unless a separate agreement says otherwise. Marketing language about autonomous AI is not part of this engagement."}
    },
    {
      "@type": "Question",
      "name": "Do you guarantee accuracy?",
      "acceptedAnswer": {"@type": "Answer", "text": "No. Model output can be wrong or incomplete. The engagement is about the task design, the allowed data and the review step. It is not a promise of accuracy, savings, uptime or a particular model. Evaluation samples show how the agent behaves on those cases; they are not a public performance claim."}
    },
    {
      "@type": "Question",
      "name": "Which AI model do you require?",
      "acceptedAnswer": {"@type": "Answer", "text": "This website does not mandate a model vendor or orchestration product. Model choice belongs in the written scope after the task, data limits and review step are clear. Naming a specific model or reseller relationship on this page would require owner confirmation and is not invented here."}
    },
    {
      "@type": "Question",
      "name": "Can the agent write to production systems on day one?",
      "acceptedAnswer": {"@type": "Answer", "text": "Write access should wait until the review path and rollback plan are agreed. Early trials often stay read-only or produce drafts for a person to apply. Production writes without a disable switch and an owner are out of line with how this service is described."}
    },
    {
      "@type": "Question",
      "name": "Is this the same as AI automation?",
      "acceptedAnswer": {"@type": "Answer", "text": "Related, not identical. An AI agent engagement centers on a bounded task with a reviewable result. AI automation centers on connecting documented process steps and system hand-offs. A project can include both only when the scope says so."}
    },
    {
      "@type": "Question",
      "name": "Will you train a private model on our confidential data by default?",
      "acceptedAnswer": {"@type": "Answer", "text": "No default training claim is made on this page. Any use of your data with a model provider, including retention settings and whether fine-tuning is in scope, must be written into the agreement after you authorize it. Secrets and customer data stay out of tickets and chat threads."}
    }
  ]
}
```

**FAQPage — web development service page (all 6 questions, answers verbatim from the live page).**

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is this marketing site an example of client work?",
      "acceptedAnswer": {"@type": "Answer", "text": "No. qnvotech.com is the QNVO Technologies website. The Work page presents the BMS and CSM platforms as case studies. It does not present this site as client work, and it does not invent third-party testimonials for the build approach described here."}
    },
    {
      "@type": "Question",
      "name": "Do you include copywriting?",
      "acceptedAnswer": {"@type": "Answer", "text": "Only when the scope says so. You can supply the copy, or a writing task can be described as its own deliverable. This page does not assume an unlimited content engagement or ongoing editorial retainer."}
    },
    {
      "@type": "Question",
      "name": "Do you guarantee a Lighthouse score?",
      "acceptedAnswer": {"@type": "Answer", "text": "No. Performance is measured on the pages in scope. A score is an observation after work, not a promise published in advance. Hosting, images and third-party scripts you add later can change the result."}
    },
    {
      "@type": "Question",
      "name": "Can you migrate an existing site?",
      "acceptedAnswer": {"@type": "Answer", "text": "Yes when URLs, redirects and content sources are written into the scope. Migration is not implied by a redesign request alone. Broken source content remains a cleanup task unless the agreement covers it."}
    },
    {
      "@type": "Question",
      "name": "Will the site work without JavaScript?",
      "acceptedAnswer": {"@type": "Answer", "text": "Primary information should remain in HTML. Progressive enhancements can exist, but critical content and navigation should not depend on a single client script. Exact graceful-degradation behavior for each widget belongs in the scope when it matters."}
    },
    {
      "@type": "Question",
      "name": "Do you host the site indefinitely as part of the build?",
      "acceptedAnswer": {"@type": "Answer", "text": "Hosting is included only when the agreement says so. Otherwise handover covers the repository or hosting access named in scope so your team can operate the site. Ongoing hosting or retainers are separate engagements."}
    }
  ]
}
```

**FAQPage — technical SEO service page (all 6 questions, answers verbatim from the live page).**

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can you guarantee the first page of Google?",
      "acceptedAnswer": {"@type": "Answer", "text": "No. Technical SEO removes barriers that stop pages from being crawled and understood. It does not control the ranking algorithm, competitors or demand for a query. This page will not publish ranking promises."}
    },
    {
      "@type": "Question",
      "name": "Do you write misleading schema or reviews?",
      "acceptedAnswer": {"@type": "Answer", "text": "No. Structured data on a QNVO engagement should match content a visitor can see. Invented reviews, ratings, prices or organization details are out of scope and are not added to make rich results appear."}
    },
    {
      "@type": "Question",
      "name": "Do you buy backlinks?",
      "acceptedAnswer": {"@type": "Answer", "text": "No. Link buying and unverified promotional claims are outside this service. Internal linking on URLs you control can be in scope when the agreement says so; purchased links are not."}
    },
    {
      "@type": "Question",
      "name": "Will you work on a site we do not control?",
      "acceptedAnswer": {"@type": "Answer", "text": "No. Access and authority for the domain must be clear. Work stays on hosts and properties you authorize. Discovering a related host is a reason to stop and ask, not a reason to continue without permission."}
    },
    {
      "@type": "Question",
      "name": "Is content writing included?",
      "acceptedAnswer": {"@type": "Answer", "text": "Only when the scope adds a writing deliverable. Technical SEO alone does not include unlimited page copy, blog production or ongoing editorial calendars."}
    },
    {
      "@type": "Question",
      "name": "Will you change production without a staging check?",
      "acceptedAnswer": {"@type": "Answer", "text": "Production edits need an approval path you control. When staging is available and representative, fixes should be verified there first. Exact environments belong in the written scope."}
    }
  ]
}
```

**Article — one block per article (all 4, ready to paste).** `headline` is the article's display name as published on the live site; `description` is its verified description; `datePublished` is the date shown on the live article. `dateModified` equals `datePublished` — update it only if the article copy is edited. No `image` field: no verified article image exists (og-default.png returned 400 on 2 Dec, unverified since) — add one only after a real image returns 200.

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "What to look for in an AI agent development company",
  "description": "How to evaluate an AI agent development company: bounded tasks, approved data, human review, and a written scope before any build starts.",
  "author": {"@id": "https://qnvotech.com/#organization"},
  "publisher": {"@id": "https://qnvotech.com/#organization"},
  "datePublished": "2026-11-10",
  "dateModified": "2026-11-10",
  "mainEntityOfPage": "https://qnvotech.com/insights/ai-agent-development-company/",
  "inLanguage": "en"
}
```

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Custom ERP software development: when it fits and when it does not",
  "description": "A practical guide to custom ERP software development: fit with existing systems, configuration vs custom build, and what belongs in a written scope.",
  "author": {"@id": "https://qnvotech.com/#organization"},
  "publisher": {"@id": "https://qnvotech.com/#organization"},
  "datePublished": "2026-11-09",
  "dateModified": "2026-11-09",
  "mainEntityOfPage": "https://qnvotech.com/insights/custom-erp-software-development/",
  "inLanguage": "en"
}
```

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Enterprise software development services that stay tied to a written scope",
  "description": "How enterprise software development services should define users, data, integrations, and handover — without treating a website page as a contract.",
  "author": {"@id": "https://qnvotech.com/#organization"},
  "publisher": {"@id": "https://qnvotech.com/#organization"},
  "datePublished": "2026-11-08",
  "dateModified": "2026-11-08",
  "mainEntityOfPage": "https://qnvotech.com/insights/enterprise-software-development-services/",
  "inLanguage": "en"
}
```

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "AI automation for business processes: design the hand-off first",
  "description": "How to approach AI automation for business processes with documented steps, system hand-offs, and human checkpoints — without a savings guarantee.",
  "author": {"@id": "https://qnvotech.com/#organization"},
  "publisher": {"@id": "https://qnvotech.com/#organization"},
  "datePublished": "2026-11-07",
  "dateModified": "2026-11-07",
  "mainEntityOfPage": "https://qnvotech.com/insights/ai-automation-for-business-processes/",
  "inLanguage": "en"
}
```

## §5 — Publish the 4 insights (owner-approved 2026-12-04 02:23 — PUBLISH, not pending)

The copy is published **as fetched on 2026-12-04 02:23**. Each article page carries the banner "Draft for owner review. Replace or approve this copy before treating it as a final published article." — the owner's approval covers publishing this copy as-is. If he wants edits, make them **before** removing the noindex.

Per article (all 4 — URLs confirmed live, returning 200 as drafts):

1. **Remove the draft state:** delete the "Draft for owner review…" banner line; remove `noindex, nofollow, nocache` from meta robots (set `index, follow`); remove the "Draft · not indexed" label on the /insights/ index.
2. **Make related links crawlable:** on the /insights/ index, turn each "Related: …" label into a real link to its service page (currently "Draft copy is not linked for crawling").
3. **Add to sitemap.xml:** the 4 `<url>` entries in §4c, with `lastmod` set to the real publish date.
4. **Add Article JSON-LD:** the 4 blocks in §4e, one per article page, standalone script tag.
5. **Internal links from service pages** (add a short "Further reading" link in the relevant service page):
   - AI agent article ← `/services/ai-agent-development/` and `/services/ai-automation/`
   - ERP article ← `/services/erp-solutions/`
   - Enterprise article ← `/services/enterprise-software-development/`
   - AI automation article ← `/services/ai-automation/`
   Also link each article back to its service page from the article's closing section (the copy already names the service; make it a link).
6. **Add to llms.txt:** the updated file in §4b (Insights section).
7. **Deploy, then verify live:** each article URL returns 200; response no longer contains `noindex`; /insights/ index no longer shows "Draft · not indexed"; the 4 URLs appear in sitemap.xml.
8. **Request indexing:** Google Search Console → URL Inspection → Request indexing for all 4 article URLs + the /insights/ index. Bing Webmaster Tools → URL Submission for the same 5 URLs.
9. **Distribute:** share each article on all 6 social accounts on publish day (per the 1-month plan §6), link in the post, target query in the caption's first line. No prices, no invented claims.

## §6 — What this audit could NOT verify (repo checks — in the Cursor prompt, not claimed facts)

Text fetches of the live site cannot expose: **meta descriptions, canonical tags, Open Graph tags, JSON-LD presence or types, image alt text** (except the one homepage hero alt seen in the fetch), **per-asset HTTP status** (the G13 400s), **PageSpeed / Lighthouse scores**, or **GSC/Bing performance data**. The Cursor prompt therefore treats these as checks to run in the repo and live after deploy — never as passed. Specifically confirm in the repo:

- Each page's real meta description + canonical + OG title/description/image (OG image must return 200 — do not use og-default.png until verified fixed).
- Whether the 3 service pages' meta descriptions equal their "Additional Details" text (178–199 chars — shorten to §4d if so).
- Whether the AI agent service page has an H1 in the template (G8), and whether the /services/ H1 is the word "Services" (G9).
- Whether FAQPage JSON-LD exists in the templates at all, and why RRT did not detect it (G5).
- The G13 defect list (icons, og/favicons, heroes, CSP, logo size, contrast) — re-verify live; the server-fix prompt owns these fixes.
- That no `noindex` remains on any published URL after §5, and that /privacy/ /terms/ /accessibility/ stay noindex (they are still drafts).
