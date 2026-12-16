export type InsightSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  numbered?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
};

export type InsightFaq = {
  question: string;
  answer: string;
};

export type Insight = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  focusKeyword: string;
  publishedAt: string;
  /** ISO date (YYYY-MM-DD). When set, used for Article dateModified / OG modifiedTime. */
  updatedAt?: string;
  draft: boolean;
  relatedServiceSlug: string;
  relatedServiceLabel: string;
  /** Optional short anchor when linked from the related service page. */
  serviceLinkLabel?: string;
  /** Lead paragraphs before the first H2. */
  intro?: string[];
  /** Optional bullets rendered after the first intro paragraph. */
  introBullets?: string[];
  sections: InsightSection[];
  faqs?: InsightFaq[];
  /** Closing section after FAQs (e.g. How to start). */
  outro?: InsightSection;
};

export const insights: Insight[] = [
  {
    slug: "erp-cost",
    title: "ERP Cost: What You Pay and What You Get",
    seoTitle: "ERP Cost in 2026 | QNVO Technologies",
    description:
      "What an ERP system costs in 2026: typical published market ranges, what drives the price, build vs buy, red flags, and QNVO's published ERP starter prices.",
    focusKeyword: "ERP cost",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    draft: false,
    relatedServiceSlug: "erp-solutions",
    relatedServiceLabel: "ERP solutions",
    serviceLinkLabel: "what an ERP system costs",
    intro: [
      "Search \"ERP cost\" and you will find everything from a low monthly subscription to a six-figure implementation programme. Both can be real. The difference is rarely the software alone — it is the number of users, modules, locations, integrations, and how much of your current process has to change to fit the system. This guide sets out typical published 2026 ranges, what actually drives the price, where building your own makes sense, and — because we publish our own prices — exactly where QNVO's ERP starter tiers sit against those ranges.",
    ],
    sections: [
      {
        heading: "The short answer: typical published 2026 ranges",
        paragraphs: [
          "Published 2026 pricing and implementation guides put ERP costs in very different bands depending on what you buy:",
          "These are typical market ranges from published sources, not quotes for your business. Two warnings matter more than any single number. First, the subscription is usually only part of the bill: implementation, data migration, training, and integrations often cost more than the first year of licences. Second, a range that looks cheap per user can become expensive at scale, while a custom build that looks expensive upfront can be cheaper over several years if seat fees would keep growing.",
        ],
        table: {
          headers: ["Route", "Typical published range", "What you usually get"],
          rows: [
            ["Entry-level cloud ERP subscription", "About $15–$50 per user/month", "Core modules, standard processes, limited customisation"],
            ["Mid-market cloud ERP subscription", "About $80–$300 per user/month", "Broader modules, stronger reporting, partner ecosystem"],
            ["Small-business implementation", "About $25,000–$150,000 one-time", "Setup, configuration, data migration, training for a small team"],
            ["Mid-market implementation", "About $150,000–$750,000 one-time", "Multiple departments or locations, integrations, heavier change work"],
            ["Custom ERP build", "Varies widely with scope", "Software shaped around your workflows; you own the result"],
          ],
        },
      },
      {
        heading: "What an ERP budget actually covers",
        paragraphs: [
          "A realistic ERP budget has six parts, and honest quotes separate them:",
          "If a proposal shows only the licence or only the build, you are not looking at the full cost. Ask what is excluded before you compare it with another quote.",
        ],
        numbered: [
          "**Software** — subscription per user, or the build cost if the system is developed for you.",
          "**Implementation** — configuring modules, roles, approvals, taxes, and document formats such as invoices and purchase orders.",
          "**Data migration** — cleaning and moving customers, products, stock, opening balances, and history. Dirty data is where timelines quietly double.",
          "**Integrations** — accounting, ecommerce, payment, shipping, CRM, or industry tools that must exchange data with the ERP.",
          "**Training and change** — teaching each role its daily screens, and agreeing who owns each process after go-live.",
          "**Ongoing support** — fixes, small changes, backups, updates, and someone to call when month-end will not close.",
        ],
      },
      {
        heading: "What drives the price up — and down",
        paragraphs: [
          "**Price goes up with:** more users and locations; more modules (inventory, manufacturing, HR, projects, service); multiple currencies, tax regimes, or legal entities; integrations with other systems; custom workflows that differ from standard practice; migrating years of messy history; and reporting that needs data from several departments in one view.",
          "**Price comes down with:** one location and a small team; standard processes you are willing to adopt instead of recreate; clean data prepared before migration; a phased rollout — finance and inventory first, the rest later; and a written scope that names what is in, what is out, and what phase two will cost.",
          "The single biggest lever is scope discipline. Most ERP overruns are not caused by the software being expensive; they are caused by every department adding \"just one more requirement\" after the price was agreed.",
        ],
      },
      {
        heading: "Buy, subscribe, or build?",
        paragraphs: [
          "**Subscribe to an established ERP** when your processes are fairly standard, you want vendor updates handled for you, and per-user pricing still makes sense at your team size. This is the right default for many businesses.",
          "**Use an open or entry-level platform with implementation help** when budget is tight, your needs are core — sales, purchasing, inventory, invoicing — and you can accept standard workflows.",
          "**Build custom** when your workflow is genuinely your advantage, when per-seat fees punish growth, when you need the system to fit existing tools rather than replace them, or when a focused system covering only your core operations is enough. A custom ERP does not have to mean rebuilding a giant suite; the sensible version starts with the modules that run your day and grows in phases.",
          "Whichever route you choose, compare five-year cost, not first-month cost: subscriptions, implementation, training, integrations, and support on one side; build, hosting, maintenance, and phased additions on the other.",
        ],
      },
      {
        heading: "Red flags when buying an ERP",
        bullets: [
          "**A licence quote with no implementation cost.** The software is not the project; making it work in your business is.",
          "**\"Unlimited customisation\" with no scope.** Unlimited usually means unpriced. Every change should be listed and costed.",
          "**No data-migration plan.** If nobody asks about your current data quality, the migration will surprise you later.",
          "**Guaranteed savings or ROI figures.** A vendor can model savings; nobody can guarantee your team's adoption.",
          "**Go-live dates promised before discovery.** A date given before anyone has seen your processes and data is a sales date, not a plan.",
          "**No exit terms.** Ask how you export your data if you ever leave. Your records should never be hostage.",
        ],
      },
      {
        heading: "Where QNVO's published prices sit",
        paragraphs: [
          "We publish starter prices because \"contact us for a quote\" helps no one budget. Our ERP tiers on [the pricing page](/pricing/) are:",
          "Be clear-eyed about why these sit far below the published market ranges above: QNVO is a young company (founded October 2026) pricing its first engagements to win reference work, and these tiers cover small, tightly scoped starting points — not a multi-location, multi-entity enterprise rollout. If your requirement is larger, we will say so before taking the job and quote the real scope in writing. Our first three clients also get 40% off any one service under the founding-client offer on the pricing page, in exchange for a testimonial, a Clutch review, and case-study permission.",
          "You can see how the service itself is structured on our [ERP solutions page](/services/erp-solutions/).",
        ],
        bullets: [
          "**ERP as a Service — $80.** A starter ERP setup for a small operation, scoped in writing before work begins.",
          "**ERP as a Product — $200.** A product-style ERP package for businesses that want a defined system rather than an open-ended project.",
          "**Custom ERP Solutions — $500.** A custom-scoped starting point for workflows that standard packages do not fit.",
          "**Maintenance — $100/month.** Ongoing support so fixes, small changes, and questions have an owner after launch.",
        ],
      },
      {
        heading: "How to choose an ERP partner",
        paragraphs: [
          "Ask every provider — including us — the same six questions:",
          "A provider who answers all six in writing is selling a system. One who answers none is selling a licence.",
        ],
        numbered: [
          "What exactly is included, and what is explicitly out of scope?",
          "What will implementation, data migration, and training cost on top of the software?",
          "Which of our processes must change to fit the system, and which will the system adapt to?",
          "What does year two cost — subscriptions, support, and likely additions?",
          "How do we export all of our data if we ever leave?",
          "What will you not promise? (The honest answer includes guaranteed savings and a go-live date before discovery.)",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does an ERP system cost in 2026?",
        answer:
          "Typical published ranges run from about $15–$50 per user/month for entry-level cloud ERP and $80–$300 per user/month for mid-market systems, with small-business implementation commonly published at $25,000–$150,000 one-time. QNVO's published ERP starter tiers are $80, $200, and $500 with $100/month maintenance — founding-stage pricing for small, tightly scoped starting points, explained above.",
      },
      {
        question: "What is included in ERP implementation cost?",
        answer:
          "Configuration of modules, roles and approvals, data migration, integrations, training, and go-live support. Licence or subscription fees are usually separate, and implementation often costs more than the first year of software.",
      },
      {
        question: "Is custom ERP cheaper than subscribing?",
        answer:
          "It can be over several years if per-seat fees would grow with your team or your workflows do not fit standard packages. Compare five-year total cost — build, hosting, and maintenance against subscriptions, implementation, and support — rather than the first invoice.",
      },
      {
        question: "How long does ERP implementation take?",
        answer:
          "Published timelines range from a few weeks for a small, standard setup to several months for multi-department or multi-location projects. Data quality and scope changes are the usual causes of delay, so the timeline belongs in the written scope.",
      },
      {
        question: "What are the hidden costs of ERP?",
        answer:
          "Data cleaning and migration, integrations, training time, report customisation, additional user seats, and support after go-live. A complete quote lists each of these or states clearly that it is excluded.",
      },
      {
        question: "Do you guarantee savings after implementing ERP?",
        answer:
          "No. We guarantee a written scope, published starter prices, and honest reporting — not savings, which depend on adoption inside your business. Any provider guaranteeing ROI is promising something your team controls, not them.",
      },
    ],
    outro: {
      heading: "Start with a scoped conversation",
      paragraphs: [
        "If you are weighing ERP options, start with the [ERP solutions page](/services/erp-solutions/) and the published tiers on [the pricing page](/pricing/). Bring your user count, locations, current tools, and the process that hurts most — that is enough for an honest first scope.",
        "This article is a planning guide based on typical published 2026 pricing ranges — not a quote. Final scope and fees belong in a written agreement before work starts.",
      ],
    },
  },
  {
    slug: "ai-agent-development-cost",
    title: "AI agent development cost in 2026: an honest breakdown",
    seoTitle: "AI Agent Development Cost in 2026 | QNVO Technologies",
    description:
      "What an AI agent really costs in 2026: published market ranges, what drives the price, running costs, build vs buy vs no-code, and QNVO's published tiers.",
    focusKeyword: "AI agent development cost",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-11",
    draft: false,
    relatedServiceSlug: "ai-agent-development",
    relatedServiceLabel: "AI agent development",
    serviceLinkLabel: "what an AI agent costs",
    intro: [
      "Search \"AI agent development cost\" and you will find quotes from a few thousand dollars to several hundred thousand. Both ends exist, and neither helps you budget. This guide sets out what published 2026 pricing actually says, what drives an agent's price up or down, what it costs to run one after launch, and — because we publish our own prices — exactly where QNVO's tiers sit against those ranges.",
    ],
    sections: [
      {
        heading: "The short answer: published 2026 ranges",
        paragraphs: [
          "A 2026 benchmark comparing 44 published price pages from 39 companies found the median agency range for a **single-workflow AI agent is $20,000–$70,000**, with the lowest published MVP range at **$12,000–$22,000**. Other published 2026 tiering from AI development firms breaks it down by scope:",
          "For context, Clutch's 2026 pricing data puts the typical AI project at $10,000–$49,999. Simple FAQ chatbots sit below agents (median published range $9,000–$30,000) because they answer from fixed content instead of deciding and acting in your systems. If a quote lands far outside these bands, the scope — not the label — is what differs.",
        ],
        table: {
          headers: ["What you are building", "Typical published build range", "Typical timeline"],
          rows: [
            ["Proof of concept on one workflow", "$15,000–$40,000", "4–8 weeks"],
            ["Narrow production agent (one job, a few tools, real users)", "$20,000–$45,000", "6–10 weeks"],
            ["Agent that works from your documents and data (retrieval/RAG)", "$45,000–$100,000", "10–16 weeks"],
            ["Advanced multi-agent system", "$100,000–$200,000", "4–7 months"],
            ["Regulated or enterprise multi-agent system", "$180,000–$350,000+", "6–12+ months"],
          ],
        },
      },
      {
        heading: "What you are actually paying for",
        paragraphs: [
          "An AI agent's bill has three parts, and only the first is the one most quotes talk about:",
        ],
        numbered: [
          "**Build** — the harness around the model: tool integrations, knowledge preparation, approval rules, evaluation tests, logging, and the channel it lives in (website, WhatsApp, helpdesk, internal tool). You are mostly paying for connections and guardrails, not for the model itself.",
          "**Run** — model usage per task, tool/search fees, hosting, and any vector store. This scales with volume: a five-step task on a mid-tier model can cost cents, so monthly run cost is tasks × cost per task, not a fixed licence.",
          "**Upkeep** — model and price changes, re-running evaluations, monitoring failure cases, and fixes. Published guidance commonly puts maintenance at roughly 15–22% of the build price per year. Budget for it or the agent quietly degrades.",
        ],
      },
      {
        heading: "What drives the price up — and down",
        paragraphs: [
          "**Price goes up with:** the number of systems the agent must read from and especially write to; how much it may do without a person's approval; messy or permissioned data (retrieval over documents with access rules is its own project); multiple languages; compliance and audit-trail requirements; and a custom product UI instead of an existing channel.",
          "**Price comes down with:** one bounded workflow instead of \"an agent for everything\"; approved knowledge instead of open-ended answers; human review on the risky steps, which shrinks the guardrail engineering; existing channels (your current helpdesk or messaging) instead of a new app; and a written scope agreed before build, so discovery does not leak into the build invoice.",
          "The single biggest lever is autonomy. An assisted agent that drafts and a person approves is a different product — and a different price — from one that refunds, books, or writes records unsupervised.",
        ],
      },
      {
        heading: "Running costs after launch",
        paragraphs: [
          "Published 2026 guidance puts monthly running costs roughly at **$150–$600** for an assisted agent a person supervises, **$1,200–$5,500** for a semi-autonomous agent, and **$7,000–$15,000 or more** for fully autonomous multi-agent systems — before upkeep. Per-outcome platforms price differently again (around $1–$2 per resolved outcome or conversation on published 2026 platform pricing), which is cheap at low volume and expensive at high volume. Whichever model you choose, ask for the cost per task and the cost at your expected monthly volume, in writing.",
        ],
      },
      {
        heading: "Build, buy, or no-code?",
        bullets: [
          "**Buy a platform agent** when your workflow is standard (support deflection, FAQ, appointment reminders) and per-outcome pricing fits your volume. You trade control for speed.",
          "**Use no-code automation** when the steps are fixed and no judgement is needed. If a flowchart describes it completely, you may not need an agent at all — see [AI automation](/services/ai-automation/).",
          "**Build custom** when the agent must act inside your systems with your rules: your data, your approval checkpoints, your audit trail. That is the work described on our [AI agent development](/services/ai-agent-development/) page, and the vendor-evaluation checklist in [what to look for in an AI agent development company](/insights/ai-agent-development-company/) applies whoever you hire.",
        ],
      },
      {
        heading: "Where QNVO's published prices sit",
        paragraphs: [
          "We publish starter prices because \"contact us for a quote\" helps no one budget. Our AI tiers on [the pricing page](/pricing/) are:",
          "Be clear-eyed about why these sit below the published market ranges above: QNVO is a young company (founded October 2026) pricing its first engagements to win reference work, not a large agency carrying large overheads. The tiers cover bounded, single-workflow agents with human review — not enterprise multi-agent programmes, and we will say so in Discovery if your scope needs more. Our first three clients also get 40% off any one service under the founding-client offer on the pricing page, in exchange for a testimonial, a Clutch review, and case-study permission.",
        ],
        bullets: [
          "**Discovery — $50.** A written scope: use-case workshop notes, data and tool boundaries, human-review checkpoints, risks and out-of-scope list. About 1–2 weeks. This is the step most quotes bury inside a larger build.",
          "**Build — $200.** Agreed agent flows in staging, tool and API wiring listed in the scope, logging for review handoff. Final scope and timeline are confirmed in writing after Discovery.",
          "**Operate — $100/month.** Ongoing prompt and tool updates inside scope, monitoring of agreed failure cases, a monthly written summary, and a change log.",
        ],
      },
      {
        heading: "How to get a quote you can compare",
        paragraphs: [
          "Ask every provider — including us — the same five questions:",
          "A provider who answers all five in writing is quoting a product. One who answers none is quoting a demo.",
        ],
        numbered: [
          "What exactly is in the written scope, and what is explicitly out?",
          "Which systems will the agent write to, and what needs human approval?",
          "What does one task cost to run, and what is the monthly cost at our volume?",
          "What evaluation tests prove it works, and who re-runs them when models change?",
          "What does upkeep cost per year, and what happens if we stop paying it?",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does it cost to build an AI agent in 2026?",
        answer:
          "Published 2026 ranges: a proof of concept $15,000–$40,000; a narrow production agent $20,000–$45,000; an agent working from your documents $45,000–$100,000; advanced or regulated systems $100,000 and up. A benchmark of 44 published price pages puts the median single-workflow agent at $20,000–$70,000, with the lowest published MVP range at $12,000–$22,000. QNVO's published Build tier is $200 for a bounded single-workflow agent after a $50 Discovery — founding-stage pricing, explained above.",
      },
      {
        question: "Why do AI agent quotes vary so much?",
        answer:
          "Because \"AI agent\" covers everything from a supervised drafting assistant to an unsupervised multi-agent system writing to many tools. The price drivers are integrations, autonomy, data complexity, languages, and compliance — not the model. Compare written scopes, not labels.",
      },
      {
        question: "What does an AI agent cost to run each month?",
        answer:
          "Published guidance: roughly $150–$600/month for an assisted agent, $1,200–$5,500 for semi-autonomous, $7,000–$15,000+ for fully autonomous multi-agent systems, plus upkeep commonly estimated at 15–22% of build price per year. Per-outcome platforms charge around $1–$2 per outcome instead. QNVO's Operate tier is $100/month for updates, monitoring, and a monthly summary inside an agreed scope.",
      },
      {
        question: "Is a chatbot cheaper than an AI agent?",
        answer:
          "Usually, yes — median published range $9,000–$30,000 for a simple chatbot — because it answers from fixed content. An agent decides and acts in your systems, which is where the integration and guardrail cost lives. If fixed answers solve your problem, buy the chatbot.",
      },
      {
        question: "Can we start small?",
        answer:
          "Yes, and you should. One bounded workflow with human review proves value and produces the evaluation data a bigger build needs. That is what our Discovery tier exists for: a written scope and honest fit check before any build money is spent.",
      },
      {
        question: "Do you guarantee results or savings?",
        answer:
          "No. We guarantee a written scope, agreed checkpoints, and honest reporting — not revenue, savings, or ranking outcomes. Any provider guaranteeing those from an agent build is selling certainty they do not control.",
      },
    ],
    outro: {
      heading: "Start with the scope, not the build",
      paragraphs: [
        "If you want a number for your workflow rather than a market range, start with [Discovery on the pricing page](/pricing/) or book a [free consultation](/book-consultation/) and bring the workflow you have in mind. A conversation can end without a project when the fit is poor, and that outcome is still useful.",
        "This article is a planning guide based on published 2026 pricing sources — not a quote. Final fees and timelines belong in a written agreement after Discovery.",
      ],
    },
  },
  {
    slug: "technical-seo-audit-cost",
    title: "Technical SEO audit cost: what you pay and what you get",
    seoTitle: "Technical SEO Audit Cost in 2026 | QNVO Technologies",
    description:
      "What a technical SEO audit costs in 2026: published market ranges, what a real audit covers, free vs paid, red flags, and QNVO's published $50 audit.",
    focusKeyword: "technical SEO audit cost",
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-15",
    draft: false,
    relatedServiceSlug: "technical-seo",
    relatedServiceLabel: "Technical SEO",
    serviceLinkLabel: "what a technical SEO audit costs",
    intro: [
      "Search \"technical SEO audit cost\" and you will find everything from free automated reports to five-figure agency engagements. Both ends exist, and neither tells you what your site actually needs. This guide sets out what published 2026 pricing says, what a real audit covers, what drives the price, and — because we publish our own prices — exactly where QNVO's audit sits against those ranges.",
    ],
    sections: [
      {
        heading: "The short answer: published 2026 ranges",
        paragraphs: [
          "Published pricing checked in late 2026 puts a one-time technical SEO audit anywhere from about **$500 for a small fixed-price audit to $8,600 or more for a large agency audit**, with fixed-scope mid-market audits commonly published at **$5,000–$15,000** and enterprise work above that. Broader market guides break it down by provider type:",
          "These are typical market ranges from published sources, not quotes for your site. The spread is wide because site size and complexity drive the hours: a 30-page business site and a 50,000-URL store are not the same job, even though both are called \"an audit.\"",
        ],
        table: {
          headers: ["Who does the audit", "Typical published range", "What you usually get"],
          rows: [
            ["Free automated tool", "$0", "A crawl, a score, a list of issues. No judgement"],
            ["Marketplace gig", "$50–$300", "A tool export in a branded template"],
            ["Freelancer", "$500–$2,500", "A real review of a small or mid-size site, with priorities"],
            ["Consultant or small agency", "$2,500–$7,500", "Technical, on-page and link review, written report, walk-through"],
            ["Large agency / complex site", "$7,500–$30,000+", "Several weeks: log analysis, templates, international setup, migrations"],
          ],
        },
      },
      {
        heading: "What a technical SEO audit actually covers",
        paragraphs: [
          "A real audit is a diagnosis, not a score. The work falls into six areas:",
          "The deliverable should be a prioritised list: what is broken, why it matters, what to fix first, and what each fix involves. A 200-page tool export with no priorities is data, not an audit.",
        ],
        numbered: [
          "**Crawlability and indexing** — can search engines reach every important page, and are the right pages indexed? This covers robots.txt, sitemaps, canonical tags, redirect chains, duplicate URLs, and pages stuck as \"discovered, not indexed.\"",
          "**Site structure and internal linking** — whether important pages are buried, orphaned, or competing with each other, and whether link equity flows to the pages that make you money.",
          "**Speed and Core Web Vitals** — loading performance on real devices, image weight, render-blocking resources, and the specific fixes that move the numbers, not generic advice.",
          "**On-page technicals** — title tags, headings, meta descriptions, image alt text, and whether each page targets one clear topic.",
          "**Structured data (schema)** — whether your pages carry valid schema that search engines and AI systems can read, and whether it matches what is visible on the page.",
          "**Content and duplication signals** — thin pages, duplicated templates, and cannibalisation where several pages chase the same search.",
        ],
      },
      {
        heading: "What drives the price up — and down",
        paragraphs: [
          "**Price goes up with:** the number of indexable URLs; multiple languages or regions; JavaScript-heavy rendering; ecommerce facets and filters; a recent or planned migration; log-file analysis; and whether fixes are included or the report is handed over for your team to implement.",
          "**Price comes down with:** a small, bounded site; one language; a standard platform; a fixed written scope; and separating the audit from the fix work, so you can see what the diagnosis costs before committing to implementation.",
          "The single biggest lever is site size. Most published pricing steps up by URL count, which is why honest providers ask how big your site is before quoting.",
        ],
      },
      {
        heading: "Free audit vs paid audit",
        paragraphs: [
          "A free automated report is a useful first look: it crawls your site and lists issues a tool can detect. What it cannot do is judge. It cannot tell you which of the 400 warnings matter, whether your indexing problem is a canonical mistake or a crawl-budget problem, or what to fix first with a limited budget. It also cannot see your Search Console data, your analytics, or your business priorities.",
          "That is why we offer both. Our [free website audit](/free-website-audit/) gives you the automated first look at no cost. The paid audit adds human review: we check the tool findings against your actual indexing, speed and structure, remove the noise, and hand you a prioritised fix list. If the free report already answers your question, you do not need the paid one — and we will say so.",
        ],
      },
      {
        heading: "Red flags when buying an audit",
        bullets: [
          "**Guaranteed rankings or traffic.** No auditor controls Google. Anyone guaranteeing positions is selling certainty they do not own.",
          "**A score with no priorities.** \"Your site scored 62/100\" without a fix order is a sales document, not a diagnosis.",
          "**No access requests.** A serious audit asks for Search Console and analytics access. Without them, half the picture is missing.",
          "**Vague scope.** If the proposal does not list what will be checked, you cannot compare it with another quote.",
          "**The audit is free but only if you sign a retainer.** Then it is not an audit; it is a sales call with a PDF attached.",
        ],
      },
      {
        heading: "Where QNVO's published prices sit",
        paragraphs: [
          "We publish starter prices because \"contact us for a quote\" helps no one budget. Our technical SEO tiers on [the pricing page](/pricing/) are:",
          "Be clear-eyed about why these sit below the published market ranges above: QNVO is a young company (founded October 2026) pricing its first engagements to win reference work, not a large agency carrying large overheads. The audit tier covers a typical small-to-mid-size business site — not an enterprise crawl of a hundred thousand URLs, and we will say so before taking the job if your site needs more. Our first three clients also get 40% off any one service under the founding-client offer on the pricing page, in exchange for a testimonial, a Clutch review, and case-study permission.",
        ],
        bullets: [
          "**Audit — $50.** A human-reviewed technical audit of a typical business site: indexing, structure, speed, on-page technicals and schema, delivered as a prioritised fix list. Final scope is confirmed in writing before work starts; very large or complex sites are quoted separately and honestly.",
          "**Fix pass — $250.** We implement the priority fixes from the audit: the technical corrections that unblock crawling, indexing and speed.",
          "**Monitor — $100/month.** Ongoing checks so new pages, redirects and indexing problems are caught before they cost traffic, with a monthly written summary.",
        ],
      },
      {
        heading: "How to choose an auditor",
        paragraphs: [
          "Ask every provider — including us — the same five questions:",
          "A provider who answers all five in writing is selling a diagnosis. One who answers none is selling a score.",
        ],
        numbered: [
          "What exactly will you check, and what is explicitly out of scope?",
          "Will you use our Search Console and analytics data?",
          "How will fixes be prioritised, and will you separate quick wins from structural work?",
          "Are fixes included, or is this report-only? What does implementation cost?",
          "What will you not promise? (The honest answer includes rankings.)",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does a technical SEO audit cost in 2026?",
        answer:
          "Published 2026 ranges run from about $500 for a small fixed-price audit to $8,600 or more for a large agency audit, with fixed-scope mid-market audits commonly at $5,000–$15,000 and enterprise work above that. Freelancers typically publish $500–$2,500. QNVO's published audit is $50 for a typical business site — founding-stage pricing, explained above.",
      },
      {
        question: "What does a technical SEO audit include?",
        answer:
          "Crawlability and indexing checks, site structure and internal linking, speed and Core Web Vitals, on-page technicals, structured data, and duplication signals — delivered as a prioritised fix list, not just a tool export.",
      },
      {
        question: "Is a free SEO audit enough?",
        answer:
          "For a first look, often yes — that is why we offer a free website audit. A paid audit adds human judgement: which issues matter, in what order, and what each fix involves, checked against your Search Console data.",
      },
      {
        question: "How long does an audit take?",
        answer:
          "Published timelines range from a few days for a small site to four to six weeks for a large fixed-scope agency audit. Site size is the main driver; your scope agreement should state the timeline in writing.",
      },
      {
        question: "Does an audit include fixing the problems?",
        answer:
          "Usually not — most providers sell the report and the fixes separately, and some bundle them into monthly plans. At QNVO the audit ($50) and the fix pass ($250) are separate, so you see the diagnosis before committing to implementation.",
      },
      {
        question: "Do you guarantee rankings after the audit?",
        answer:
          "No. We guarantee a written scope, a prioritised fix list, and honest reporting — not positions or traffic. Any provider guaranteeing rankings is promising something Google controls, not them.",
      },
    ],
    outro: {
      heading: "Start with the free look",
      paragraphs: [
        "If you want to know where your site stands before spending anything, start with the [free website audit](/free-website-audit/). If the findings need a human to prioritise them, the [technical SEO audit](/services/technical-seo/) and the rest of our published tiers are on [the pricing page](/pricing/).",
        "This article is a planning guide based on published 2026 pricing sources — not a quote. Final scope and fees belong in a written agreement before work starts.",
      ],
    },
  },
  {
    slug: "ai-agent-development-company",
    title: "What to look for in an AI agent development company",
    seoTitle: "How to Evaluate an AI Agent Development Company | Guide",
    description:
      "A planning guide for evaluating AI agent vendors: bounded tasks, approved data, human review, and a written scope before any build.",
    focusKeyword: "evaluate AI agent development company",
    publishedAt: "2026-11-10",
    draft: false,
    relatedServiceSlug: "ai-agent-development",
    relatedServiceLabel: "AI agent development",
    sections: [
      {
        heading: "Start with the job, not the model",
        paragraphs: [
          "An AI agent development company should begin with a clear job: which user starts the task, which systems may be read or updated, and which result a person must review before anything is treated as final. The model choice matters later. The workflow definition comes first.",
          "A useful first conversation names the inputs that are allowed, the tools the agent may call, and the hand-off when the answer is incomplete. Without that boundary, a demo can look clever while still being unsafe for day-to-day work.",
          "Ask for a short written description of the task before any prototype. If a vendor cannot describe the agent as a bounded process with a review step, the engagement is not ready for a build.",
          "Write the job in plain language that a new teammate could follow. If two stakeholders describe different outcomes for the same agent, resolve that conflict before anyone opens a code repository.",
        ],
      },
      {
        heading: "Data access has to be deliberate",
        paragraphs: [
          "Agents that can reach every document, ticket, or database create risk that is hard to unwind later. A careful AI agent development company maps approved sources, denies everything else by default, and records how credentials are stored and rotated.",
          "Expect questions about retention, logging, and who can see the conversation history. Those topics are part of the product, not afterthoughts. If the answer is only “we will use your existing login,” press for a narrower design.",
          "When a source contains personal or confidential data, ask how redaction, role-based access, and audit trails will work. A written scope should say what is in and what is out.",
          "Prefer read-only access during early trials. Write access to production records should wait until the review path, rollback plan, and ownership of secrets are agreed in writing.",
        ],
      },
      {
        heading: "Human review belongs in the design",
        paragraphs: [
          "For most business use, an agent should return a draft, a recommendation, or a queued action that a person can accept, edit, or reject. Automatic write-back into finance, access control, or customer records needs its own risk discussion and should not be assumed.",
          "Look for a clear UI or ticket state for review, not only a chat window. Reviewers need the source snippet, the tool calls that ran, and a place to leave a note when they change the result.",
          "QNVO Technologies describes AI agent work as bounded tasks with approved data and human review. That framing is intentional: it keeps the conversation on process design rather than on a promise of unsupervised automation.",
          "Train reviewers on the same acceptance rules used to score the pilot. If reviewers improvise their own rules, the agent will learn from noise instead of from a shared standard.",
        ],
      },
      {
        heading: "Tool use, memory, and failure modes",
        paragraphs: [
          "Agents that call tools need an allow-list. Each tool should have a purpose, a timeout, and a defined response when the remote system is unavailable.",
          "Memory is useful when it stores durable facts the agent is allowed to keep. It is harmful when it quietly retains sensitive content that was only meant for one session. Ask what is stored, where it lives, and how it is deleted.",
          "Failure modes deserve the same attention as the happy path. Timeouts, empty tool results, policy refusals, and conflicting answers should produce a state a person can act on, not a silent half-complete change.",
        ],
      },
      {
        heading: "Questions that separate a vendor from a partner",
        paragraphs: [
          "Ask how failures are handled when a tool times out, when the model refuses a request, or when the answer conflicts with a policy. A serious reply names retries, fallbacks, and who is notified.",
          "Ask for the evaluation plan: which sample tasks will be used, who scores them, and what “good enough” means before a wider rollout. Scores and sample sets belong in the agreement, not in a marketing slide.",
          "Ask what the handover includes: environment notes, prompt or policy files that you own, and how to disable the agent if something goes wrong. Ownership of configuration should be explicit.",
          "Ask who will maintain the agent after the first release. Support is a separate decision from the initial build and should not be assumed from a website page.",
        ],
      },
      {
        heading: "Scope before slogans",
        paragraphs: [
          "An AI agent development company should be willing to stop at discovery when the task is vague. A short discovery note that lists users, data, tools, and review steps is more valuable than an early prototype with no guardrails.",
          "Fees, timelines, and environments belong in a separate written agreement. A website page or a contact form is not that agreement.",
          "If you are comparing vendors, score them on clarity of the task boundary, quality of the data plan, and honesty about human review. Those criteria predict a usable system more reliably than a flashy demo.",
          "When you contact QNVO Technologies about AI agent development, bring the task description, the approved systems, and the review step you already trust. That package is enough to start a useful conversation.",
        ],
      },
    ],
  },
  {
    slug: "custom-erp-software-development",
    title: "Custom ERP development: build vs buy, cost and fit",
    seoTitle: "Custom ERP Development: Build vs Buy | QNVO Technologies",
    description:
      "Custom ERP development explained: build vs buy vs extend, what drives cost and timeline, modules, migration and common mistakes, plus a scope checklist.",
    focusKeyword: "custom ERP development",
    publishedAt: "2026-11-09",
    updatedAt: "2026-12-11",
    draft: false,
    relatedServiceSlug: "erp-solutions",
    relatedServiceLabel: "ERP solutions",
    intro: [
      "Custom ERP development means building or reshaping enterprise resource planning software around how one company actually operates, instead of bending every workflow to fit a packaged product. The label covers three very different kinds of work, and naming which one you need is the first decision:",
      "Most companies do not need a greenfield ERP. They need finance, inventory, or operations workflows to match how people already work, with integrations to the software they already run. If a provider leads with a rebuild before asking about your current product and processes, treat that as a warning: custom work should earn its place against simpler options.",
      "QNVO Technologies discusses ERP work as configuration and integration for defined workflows. Partnership with a specific ERP vendor is not claimed on this site. The right product choice belongs in discovery, not in a slogan. See [ERP development services](/services/erp-solutions/) for how that work is framed.",
    ],
    introBullets: [
      "**Configuration** — staying inside a commercial product's settings: fields, roles, approval chains, document types.",
      "**Extension** — adding adjacent modules or services that talk to the ERP through supported APIs, while the product keeps the core ledger.",
      "**Custom build** — creating a narrower operations system, or a full ERP, on your own data model and codebase.",
    ],
    sections: [
      {
        heading: "Build, buy, or extend: how to decide",
        paragraphs: [
          "The honest answer for most mid-sized companies is buy or extend, not build from zero. Custom development earns its cost in a narrower set of cases. Work through these signals:",
          "**Buy and configure when** your processes are fairly standard (quoting, invoicing, inventory, accounting follow common patterns), speed matters more than perfect fit, and you want vendor support and upgrades handled for you.",
          "**Extend when** the core product is fine but one or two workflows are genuinely yours — a scheduling rule, a settlement calculation, a regulated approval step the base product cannot record. Building only the unique piece and integrating it usually costs a fraction of a full build.",
          "**Build custom when** a core workflow is your competitive edge and no package models it without painful workarounds, when per-seat licensing becomes punishing at your user count, when compliance or data-residency rules exceed what configuration allows, or when you need a subset of ERP (for example inventory plus orders) and a full suite is overkill.",
          "Two quick tests before commissioning anything:",
        ],
        numbered: [
          "Write down the three workflows that hurt most. If none of them touches a transaction people complete every day, pause — a quarterly pain rarely justifies the same investment as a daily operations path.",
          "Check whether the pain is really software. If it is mainly training, unclear ownership, or missing reports, fix that first. Changing the ERP core for a report is usually more expensive than fixing the reporting path.",
        ],
        table: {
          headers: ["Path", "Upfront cost shape", "Time to value", "Process fit", "Ongoing cost"],
          rows: [
            ["Buy + configure", "Implementation project", "Months", "Good if standard", "Per-seat licences, grows with headcount"],
            ["Extend (hybrid)", "Smaller build on top of a platform", "Weeks to a few months", "Exact where it matters", "Licences plus maintaining the extension"],
            ["Full custom build", "Largest upfront build", "Many months", "Exact by definition", "Hosting plus maintenance you own"],
          ],
        },
      },
      {
        heading: "What custom ERP development costs",
        paragraphs: [
          "Published 2026 guides from ERP development firms put a full custom ERP build for a small-to-mid-sized business broadly in the **$50,000–$250,000** range, with enterprise systems running higher and multi-year total cost of ownership deciding the real comparison: off-the-shelf licences grow with every seat, while a custom build front-loads cost and then flattens to hosting and maintenance. Treat any single number with suspicion — the range is wide because the scope is wide. What actually drives the price:",
          "QNVO [ERP development services](/services/erp-solutions/) publish three options: ERP as a Service from $80, ERP as a Product from $200, and Custom ERP Solutions from $500, plus maintenance at $100/month; final price depends on modules and scope agreed in writing. Starter prices for other service lines are on [the pricing page](/pricing/). One current note: our first three clients get 40% off any one service under the founding-client offer described on the pricing page.",
        ],
        bullets: [
          "**Number of modules** (see the list below) and how many of them are standard versus unique to you.",
          "**Integrations** — every system that must exchange data (e-commerce, CRM, banking, tax/e-invoicing, warehouse hardware) adds build and testing time.",
          "**Data migration** — cleaning customers, items, chart of accounts, and locations, and deciding which history moves. Migration is often the longest path, not the screens.",
          "**Users, roles, and business units** — approval chains and multi-unit boundaries multiply test cases.",
          "**Compliance steps** — recorded reviews, audit trails, and regional e-invoicing rules.",
          "**Upgrade path** — custom work that ignores product upgrades creates a private fork that is expensive to maintain. Ask how proposed changes survive upgrades and who owns regression testing.",
        ],
      },
      {
        heading: "How long it takes",
        paragraphs: [
          "Timeline follows the same drivers as cost. Configuration projects move fastest. An extension on an existing platform is typically weeks to a few months. A full custom build is a many-month programme, and published guides commonly describe 6–12 months for a small-to-mid-sized custom ERP, longer for enterprise scope. Phasing shortens time to value: launch the core modules first (often orders and inventory), prove them with real users, then add finance or HR. A phased boundary is easier to estimate — and to stop — than an unspoken ambition to cover every unit at once.",
        ],
      },
      {
        heading: "Modules a custom ERP usually covers",
        paragraphs: [
          "Not every business needs all of these, and needing only a subset is itself an argument for a narrower build:",
          "For each module, decide the system of record. Dual maintenance between the ERP and a side application is a common source of quiet errors.",
        ],
        bullets: [
          "**Finance** — general ledger, invoicing, payments, tax handling.",
          "**Inventory and warehouse** — stock levels, locations, picking, valuation.",
          "**Orders and procurement** — quotes, sales orders, purchasing, approvals.",
          "**CRM** — customers, pipeline, service history.",
          "**HR and payroll** — employees, attendance, pay runs (often left in a specialist product).",
          "**Manufacturing or operations scheduling** — the workflow most likely to be unique to you.",
          "**Reporting** — the dashboards and exports people actually open every week.",
        ],
      },
      {
        heading: "Integration and migration: where projects actually stall",
        paragraphs: [
          "Custom screens cannot fix unclean master data. Plan a data-quality pass before any cutover date is treated as firm, decide which historical transactions must move and which can stay archived, and run a rehearsal cutover in a non-production environment with the same import tools and the same people who will do the real one. Surprises found in rehearsal are cheaper than surprises found on Monday morning.",
          "For integrations, define for every field which system owns it, how often data moves, and what happens when a sync fails. \"The systems will talk to each other\" is not an integration plan.",
        ],
      },
      {
        heading: "Common mistakes",
        bullets: [
          "**Rebuilding the standard 80%.** Ledgers and inventory tables are solved problems; spend custom effort only on the workflows that make you different.",
          "**Scoping screens instead of workflows.** A scope that names pages but not roles, approvals, and exceptions will drift.",
          "**Silence about what will not change.** If inventory valuation, tax engines, or payroll stay out of scope, say so in writing.",
          "**Treating go-live as the finish.** Hypercare, backlog triage, and later enhancements are not free by default — support after go-live belongs in the agreement.",
          "**Choosing on demo polish.** Judge on how the provider handles your ugliest workflow, your data quality, and your upgrade path.",
        ],
      },
      {
        heading: "What belongs in the written scope",
        paragraphs: [
          "A useful scope names the company codes, warehouses, or business units in play; the roles that approve each step; the systems that must exchange data; the environments used for build and review; the migration checklist (which records move, who cleans them, how duplicates are handled); and what will not change. If multiple business units share the ERP, it names which unit is in the first release.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is custom ERP development?",
        answer:
          "Building or reshaping ERP software around one company's workflows. It ranges from configuring a commercial product, to extending it with custom modules and integrations, to building a system from scratch. The three paths differ sharply in cost, timeline, and ownership.",
      },
      {
        question: "How much does custom ERP development cost?",
        answer:
          "Published 2026 guides put a full custom build for a small-to-mid-sized business broadly at $50,000–$250,000, with enterprise systems higher. Configuration and extension projects cost far less. The real comparison is multi-year total cost: per-seat licences versus owning and maintaining your own system. Any provider quoting a firm price before naming your workflows is guessing.",
      },
      {
        question: "How long does a custom ERP take?",
        answer:
          "Configuration is fastest; an extension is typically weeks to a few months; a full custom build is commonly 6–12 months for a small-to-mid-sized scope, longer for enterprise. Phasing core modules first shortens time to value.",
      },
      {
        question: "Build or buy: which is right for us?",
        answer:
          "Buy and configure if your processes are standard and speed matters. Extend if the core product works but one or two workflows are uniquely yours. Build custom when a core workflow is your edge, licensing at your user count is punishing, or compliance needs exceed configuration. Most mid-sized companies land on buy or extend.",
      },
      {
        question: "Can you customize our existing ERP instead of replacing it?",
        answer:
          "That is usually the first option to test. QNVO's ERP work is framed as configuration and integration for defined workflows; whether your current product can carry the change is a discovery question, answered against your actual workflows before any build is proposed.",
      },
      {
        question: "What should we bring to a first conversation?",
        answer:
          "A short map of the current process, the systems involved, and the failure that happens most often — plus sample screenshots of the current workaround if you can share them safely. That package lets a provider say whether the work is configuration, integration, or a larger build. A conversation can end without a project when the fit is poor, and that outcome is still useful.",
      },
    ],
    outro: {
      heading: "How to start",
      paragraphs: [
        "Bring the workflow map above to a [free consultation](/book-consultation/), or start with the [ERP solutions](/services/erp-solutions/) service page. Starter prices are published on [the pricing page](/pricing/); final fees and timelines belong in a written agreement after the workflows are clear enough to estimate. If you are not sure whether the problem is the ERP or the website around it, a [free website audit](/free-website-audit/) is a smaller first step.",
      ],
    },
  },
  {
    slug: "enterprise-software-development-services",
    title: "Enterprise software development services that stay tied to a written scope",
    seoTitle: "How to Scope Enterprise Software Work | Guide",
    description:
      "A planning guide for scoping enterprise software: users, data, integrations, and handover — without treating a website page as a contract.",
    focusKeyword: "scope enterprise software development",
    publishedAt: "2026-11-08",
    draft: false,
    relatedServiceSlug: "enterprise-software-development",
    relatedServiceLabel: "Enterprise software",
    sections: [
      {
        heading: "Enterprise software is a process, not a brochure",
        paragraphs: [
          "Enterprise software development services should start with the people who will use the system, the data they need, and the hand-offs between teams. A feature list without that context invites rebuilds.",
          "Internal tools, portals, and connections to software you already run are common shapes for this work. The shared requirement is a defined workflow that can be described in writing.",
          "QNVO Technologies frames enterprise software around a defined business workflow. Deliverables and fees are set in a project agreement, not on a marketing page.",
          "If a proposal lists technologies first and users second, ask for the order to be reversed. Tools should follow the process, not the other way around.",
        ],
      },
      {
        heading: "Discovery that reduces later rework",
        paragraphs: [
          "Good discovery produces a short document: who the users are, which actions they must complete, which systems hold the source of truth, and which steps need a human approval.",
          "Workshops are useful when they create decisions, not when they generate decks. Leave each session with named owners for open questions and a list of assumptions that still need proof.",
          "If stakeholders disagree about the process, stop and resolve that before coding. Software cannot settle an organizational argument by itself.",
          "Capture non-goals with the same care as goals. Saying what the first release will not do protects the team from silent expansion.",
        ],
      },
      {
        heading: "Integrations need contracts of their own",
        paragraphs: [
          "Many enterprise builds fail at the edges: identity, email, storage, payment, or an older line-of-business system. Each connection needs an interface contract, error behavior, and a plan for authentication secrets.",
          "Prefer read-only access first when exploring a new source. Write access should wait until the review path and rollback plan are clear.",
          "Document rate limits, expected latency, and who gets alerted when a sync stalls. Silent failure is worse than a loud, contained error.",
          "Include a test plan for each integration that uses realistic identifiers and failure cases, not only a successful sample payload.",
        ],
      },
      {
        heading: "Security and access as product requirements",
        paragraphs: [
          "Roles, permissions, and audit trails belong in the first design, not as a patch after screens look finished. Ask who can create, approve, export, and delete records.",
          "Secrets must stay out of tickets, chat threads, and client-side code. A provider should explain how environment values are stored and who can rotate them.",
          "Accessibility and keyboard use are part of enterprise software quality when staff must complete tasks under time pressure. They are not optional decoration.",
        ],
      },
      {
        heading: "Delivery habits that protect the scope",
        paragraphs: [
          "Break the work into reviewable increments that match the written scope. Each increment should leave something stakeholders can try, even if it is only a slice of the workflow.",
          "Change requests are normal. They should update the agreement or an attached change note rather than accumulate as unspoken expectations.",
          "Handover should include access notes, deployment steps, and the documentation named in the scope. Items that were not agreed are not implied.",
          "Schedule a short period after release where the same people who built the system help triage issues. Call that period out in writing so it is not confused with unlimited support.",
        ],
      },
      {
        heading: "Choosing a provider for enterprise software development services",
        paragraphs: [
          "Score providers on how clearly they restate your workflow, how they handle integrations, and how they talk about non-goals. Vague confidence is a risk signal.",
          "Ask who will be accountable for architecture decisions and who will be available for reviews. Named roles matter more than a large, anonymous bench claim.",
          "When you are ready to talk, describe the users, the data, and the systems that must connect. That is enough to start a useful conversation without inventing a finished specification in advance.",
          "QNVO Technologies discusses enterprise software development services in that shape: a defined workflow, a written scope, and an honest list of what the first agreement will not cover.",
          "When the workflow is finance, inventory or operations across teams, read the [custom ERP development guide](/insights/custom-erp-software-development/) before assuming a greenfield rebuild is required.",
          "Ask for a sample of the discovery output format before you sign. You should know what decisions the discovery phase is expected to produce.",
          "Prefer providers who can explain trade-offs in plain language. If every answer requires a proprietary framework diagram, the operational team that must live with the system may never own it.",
        ],
      },
      {
        heading: "Environments and release hygiene",
        paragraphs: [
          "Enterprise software needs at least a place to build, a place to review, and a place that serves real users. Mixing those roles creates accidents that look like product bugs.",
          "Agree how releases are approved, who can promote a build, and how a bad release is rolled back. Those habits matter as much as the feature list.",
          "Keep seed or anonymized data for review environments so stakeholders can test without exposing production records. Access to production data for debugging should be exceptional and logged.",
          "Write the release checklist once and reuse it. Teams that improvise each promotion tend to skip the same verification steps under pressure.",
        ],
      },
    ],
  },
  {
    slug: "ai-automation-for-business-processes",
    title: "AI automation for business processes: design the hand-off first",
    seoTitle: "AI Automation Process Hand-Offs | QNVO Technologies",
    description:
      "How to approach AI automation for business processes with documented steps, system hand-offs, and human checkpoints — without a savings guarantee.",
    focusKeyword: "AI automation for business processes",
    publishedAt: "2026-11-07",
    draft: false,
    relatedServiceSlug: "ai-automation",
    relatedServiceLabel: "AI automation",
    sections: [
      {
        heading: "Automation follows a documented process",
        paragraphs: [
          "AI automation for business processes works best when the steps are already clear enough to write down. If people disagree about the sequence, status values, or owners, automation will amplify the confusion.",
          "Start by listing the trigger, the checks that must pass, the systems that receive an update, and the person who closes the loop when something looks wrong. That map is the product outline.",
          "QNVO Technologies describes AI automation as connecting documented business steps so routine hand-offs need less manual copying between systems. It does not promise a savings figure on this site.",
          "Keep the first process narrow. A single path with one common exception teaches more than a diagram that tries to cover every branch on day one.",
        ],
      },
      {
        heading: "Where AI helps inside a process",
        paragraphs: [
          "AI can draft classifications, extract fields from structured documents, suggest the next queue, or summarize a long thread for a reviewer. Those are assistive steps. They still need acceptance criteria.",
          "AI is a weaker fit when the process depends on informal judgment that nobody can describe, or when the cost of a wrong write is high and there is no review gate.",
          "Keep model calls behind a service you control. Logging the prompt version, the tools used, and the reviewer action makes later audits possible.",
          "Separate “the model suggested” from “the system committed.” That separation keeps people from treating a draft as a completed transaction.",
        ],
      },
      {
        heading: "Hand-offs between systems",
        paragraphs: [
          "Most process pain sits between tools: a form in one product, a ticket in another, a spreadsheet that still reconciles both. Automation should reduce that copying, not add another screen that people ignore.",
          "Define the payload for each hand-off, including identifiers that keep records aligned. Without shared keys, automation creates duplicates that people must clean by hand.",
          "Plan for partial failure. If step three fails after step two succeeded, the process needs a recoverable state, not a silent half-update.",
          "Agree who owns each system’s side of the contract. Automation projects stall when nobody can approve an API change or a field rename.",
        ],
      },
      {
        heading: "Controls, exceptions, and auditability",
        paragraphs: [
          "Every automated path needs an exception queue. People should know where to look when a case cannot complete, and how to finish it without inventing a private workaround.",
          "Record the inputs used for an AI suggestion, the version of the policy or prompt, and the reviewer decision. Those records support later questions from operations or compliance teams.",
          "Access to re-run, override, or disable an automation should be limited to named roles. Broad admin rights turn a helpful process into an untracked change channel.",
        ],
      },
      {
        heading: "Measuring readiness without inventing results",
        paragraphs: [
          "Before a build, count how often the process runs, how many systems it touches, and where errors are found today. Those facts come from your team. A vendor should not invent them for you.",
          "During a pilot, track completion of the documented steps and the number of items sent back for human review. Avoid publishing savings claims until you have permissioned measurements from a real run.",
          "If a pilot cannot show a stable path through the happy case and one common exception, widen the documentation before expanding volume.",
          "Treat “time saved” as a later metric, not a sales promise. Process quality and fewer broken hand-offs are earlier signals that the design is working.",
        ],
      },
      {
        heading: "How to begin",
        paragraphs: [
          "Pick one process with a clear owner and a small number of systems. Write the steps as they are, not as you wish they were. Then mark which steps are candidates for assistive AI and which must stay fully manual.",
          "Bring that note to a discovery conversation. A good partner will challenge weak steps, not rush to connect every tool.",
          "When you contact QNVO Technologies, describe the process, the systems, and the review point you already trust. That is enough to discuss whether AI automation for business processes is the right next move.",
          "A message starts a conversation. It is not a quote, a savings guarantee, or a contract. Scope and fees belong in a separate written agreement when both sides are ready.",
          "If several processes compete for attention, rank them by clarity of ownership and frequency, not by how exciting the AI story sounds. Clear ownership predicts a cleaner pilot.",
          "Share the current checklist or SOP if one exists. Automation that ignores the document people already use will fight the organization instead of helping it.",
        ],
      },
      {
        heading: "What this article does not claim",
        paragraphs: [
          "This page does not publish client names, cycle-time reductions, or cost savings. Those numbers belong only in permissioned reporting after a real process has been measured.",
          "It also does not claim that every business process should use AI. Many processes need clearer ownership and better hand-offs before a model adds value.",
          "Use the article as a planning checklist. Use a written agreement for anything that commits budget, access, or delivery dates.",
        ],
      },
    ],
  },
  {
    slug: "uae-zatca-e-invoicing-erp-deadlines",
    title: "UAE and Saudi e-invoicing: the 2027 deadlines your ERP has to meet",
    seoTitle: "UAE & ZATCA E-Invoicing Deadlines | QNVO Technologies",
    description:
      "UAE e-invoicing goes live 1 January 2027 and ZATCA Wave 25 integration is due 1 February 2027. What your ERP must do before both deadlines.",
    focusKeyword: "UAE and Saudi e-invoicing deadlines",
    publishedAt: "2026-12-08",
    draft: false,
    relatedServiceSlug: "erp-solutions",
    relatedServiceLabel: "ERP solutions",
    sections: [
      {
        heading: "Two deadlines, thirty-one days apart",
        paragraphs: [
          "From 1 January 2027, large businesses in the UAE must issue e-invoices. Thirty-one days later, on 1 February 2027, the next wave of Saudi businesses must have their invoicing systems integrated with ZATCA's Fatoora platform. Two countries, two deadlines, one quarter — and the same change behind both: an invoice stops being a document you send and becomes structured data.",
          "If your ERP issues invoices to customers in the UAE or Saudi Arabia, these dates are now project dates, not news items. The work sits in the system: formats, provider appointments, onboarding, and testing.",
        ],
      },
      {
        heading: "The UAE deadline: who it catches and when",
        paragraphs: [
          "Businesses with annual revenue of AED 50 million or more go first. They had to appoint an Accredited Service Provider (ASP) by 30 October 2026 — that date has already passed — and must issue e-invoices from 1 January 2027. If you are in that group without a provider yet, you are already late on the first step.",
          "Businesses below AED 50 million follow next: appoint an ASP by 31 March 2027 and go live by 1 July 2027. Government entities go live on 1 October 2027. The mandate covers business-to-business and business-to-government transactions, whether or not the business is VAT-registered. Business-to-consumer sales are excluded for now.",
          "An e-invoice in the UAE is structured invoice data, reported to the Federal Tax Authority (FTA). A PDF emailed to a customer is not an e-invoice — neither is a Word file, an image, a scan, or an email. The invoice must be a PINT AE document, structured XML built to the UAE's Peppol specification, exchanged over the Peppol network through an Accredited Service Provider, which validates it, sends it to your customer's provider, and reports the tax data to the FTA in near real time. There is no government portal and no direct connection to the FTA. Invoices and credit notes must be issued within 14 days of the transaction, and a system failure must be notified to the FTA within two business days.",
        ],
      },
      {
        heading: "ZATCA Wave 25: the net now reaches smaller businesses",
        paragraphs: [
          "Saudi e-invoicing runs in phases. Phase 1 (Generation), in force since 4 December 2021, requires a compliant solution with the required fields, including a QR code, and bans handwritten and spreadsheet-made invoices. Phase 2 (Integration) rolls out in waves set by VAT-subject revenue.",
          "On 24 July 2026, ZATCA announced Wave 25: every taxpayer whose revenue subject to VAT exceeded SAR 187,500 in 2022, 2023, 2024 or 2025 must integrate with the Fatoora platform by no later than 1 February 2027. ZATCA notifies the targeted taxpayers directly, at least six months ahead — check your own notification, because the date in it is the one that binds you. Any single year counts: a business that crossed SAR 187,500 in 2022 and fell below it afterwards is still in Wave 25.",
          "Wave 24 covered revenue above SAR 375,000; Wave 25 halves that figure, reaching businesses averaging about SAR 15,625 a month in taxable sales.",
          "Phase 2 adds a prescribed invoice format, security elements, and live integration with Fatoora. Invoices go out as XML (or PDF/A-3 with the XML embedded), each carrying a UUID, a hash of the previous invoice, and a cryptographic stamp issued by ZATCA. Every device issuing invoices under your VAT number must be onboarded, and the QR code is required on all invoices.",
          "Standard tax invoices, mainly business-to-business, go through clearance: ZATCA validates the invoice in real time and returns it stamped before it reaches the buyer. Simplified invoices, mainly to consumers — or to a business customer below SAR 1,000 — reach the customer at once and must be reported within 24 hours. An invoice that fails clearance never reaches the buyer.",
        ],
      },
      {
        heading: "What your ERP must do before the deadlines",
        paragraphs: [
          "Start with scope. Work out which phase or wave catches you: the UAE revenue test and the ZATCA notification, not this year's run rate.",
          "For the UAE, appoint an Accredited Service Provider if you have not already, and confirm your Peppol endpoint — the electronic address your customers' providers use to reach you. For Saudi Arabia, onboard every solution and device issuing invoices under your VAT number to Fatoora, and confirm the cryptographic stamp is in place. Confirm your ERP outputs the required format for each country: PINT AE XML for the UAE, and ZATCA's XML with UUID, hash chaining, and QR code for Saudi Arabia. An ERP serving both markets needs two configurations, not one — the UAE format carries no QR code.",
          "Clean your master data before you test anything. Buyer VAT numbers and addresses feed straight into the invoice XML, so a wrong VAT number is now a failed invoice, not a typo on a printout. Test every invoice type — standard, simplified, credit note, debit note — and confirm the clearance and reporting responses. And plan for failure: know how you will notify the FTA within two business days if the UAE system goes down, and how your Saudi setup behaves offline.",
          "Corrections go through credit and debit notes in the same flow as the original invoice — a posted invoice is never edited in place. And if you issue no more than 1,000 invoices a year, ZATCA offers its own issuing portal for taxpayers with no e-invoicing system; it covers issuing, not the rest of your billing.",
        ],
      },
      {
        heading: "What happens if you miss it",
        paragraphs: [
          "In the UAE, Cabinet Decision 173 of 2026 sets the penalty for failing to implement e-invoicing at AED 5,000 at first, then AED 5,000 a month, capped at AED 50,000 in any 12 consecutive months, with the clock running from your go-live date. In Saudi Arabia, ZATCA's published violations schedule starts the fine for failing to issue electronic invoices at SAR 5,000, and for deleting or amending an e-invoice after issuance at SAR 10,000.",
          "The operational consequence lands before any fine. In Saudi Arabia, an invoice that fails clearance cannot be sent to the buyer, so a broken integration stops billing on the day. In the UAE, an invoice that never passes through an accredited provider is not one your customer can process.",
        ],
      },
      {
        heading: "What to check in your ERP this week",
        paragraphs: [
          "Check which UAE phase and which ZATCA wave applies to you, and whether the notification or appointment behind it is done. Check whether your ERP produces PINT AE XML for the UAE and ZATCA-compliant XML with UUID, hash, and QR code for Saudi Arabia. Check that every device issuing invoices under your VAT number is onboarded to Fatoora, and that your UAE provider appointment is in place. Check that buyer VAT numbers in your master data are correct. Run one standard invoice and one credit note end to end through each flow, and confirm the responses. If any check fails, that is the work for this week — the deadlines will not move to fit it.",
        ],
      },
      {
        heading: "How to start",
        paragraphs: [
          "If you want a second pair of eyes on the ERP side — the format, the integration, or the checklist above — email info@qnvotech.com, or send your website URL through the free website audit at qnvotech.com/free-website-audit/ and mention e-invoicing.",
          "This article is general information about the two mandates, not tax advice. Rules change, and your own notification from ZATCA or the UAE Federal Tax Authority is the document that binds you — confirm your obligations with your tax advisor and the official FTA and ZATCA pages before acting.",
        ],
      },
    ],
  },
];

export function insightsNewestFirst(): Insight[] {
  return [...insights].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function publishedInsights(): Insight[] {
  return insightsNewestFirst().filter((item) => !item.draft);
}

export function getInsight(slug: string): Insight | undefined {
  return insights.find((item) => item.slug === slug);
}

export function insightForService(serviceSlug: string): Insight | undefined {
  return insightsForService(serviceSlug)[0];
}

/** Package §5 further-reading map: AI automation also links the AI agent article. */
const extraInsightSlugsByService: Record<string, string[]> = {
  "ai-automation": ["ai-agent-development-company"],
};

export function insightsForService(serviceSlug: string): Insight[] {
  const primary = publishedInsights().filter((item) => item.relatedServiceSlug === serviceSlug);
  const extras = (extraInsightSlugsByService[serviceSlug] ?? [])
    .map((slug) => getInsight(slug))
    .filter((item): item is Insight => item !== undefined && !item.draft);
  const seen = new Set<string>();
  return [...primary, ...extras].filter((item) => {
    if (seen.has(item.slug)) return false;
    seen.add(item.slug);
    return true;
  });
}

function countWords(value: string): number {
  const trimmed = value.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

export function insightWordCount(article: Insight): number {
  const introWords = (article.intro ?? []).reduce((sum, paragraph) => sum + countWords(paragraph), 0);
  const introBulletWords = (article.introBullets ?? []).reduce((sum, item) => sum + countWords(item), 0);
  const faqWords = (article.faqs ?? []).reduce(
    (sum, item) => sum + countWords(item.question) + countWords(item.answer),
    0,
  );
  function sectionWordCount(section: InsightSection): number {
    const headingWords = countWords(section.heading);
    const bodyWords = (section.paragraphs ?? []).reduce((sum, paragraph) => sum + countWords(paragraph), 0);
    const bulletWords = (section.bullets ?? []).reduce((sum, item) => sum + countWords(item), 0);
    const numberedWords = (section.numbered ?? []).reduce((sum, item) => sum + countWords(item), 0);
    const tableWords = section.table
      ? [...section.table.headers, ...section.table.rows.flat()].reduce((sum, cell) => sum + countWords(cell), 0)
      : 0;
    return headingWords + bodyWords + bulletWords + numberedWords + tableWords;
  }

  const sectionWords = article.sections.reduce((total, section) => total + sectionWordCount(section), 0);
  const outroWords = article.outro ? sectionWordCount(article.outro) : 0;
  return countWords(article.title) + introWords + introBulletWords + sectionWords + faqWords + outroWords;
}

export function insightReadingMinutes(article: Insight): number {
  return Math.max(1, Math.round(insightWordCount(article) / 200));
}

export function formatInsightDate(value: string): string {
  const date = new Date(`${value}T00:00:00.000Z`);
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(date);
}
