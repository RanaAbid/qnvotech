/** Lead-page copy. USD prices reflect Pakistan delivery market converted at ~PKR 280 = $1. */

export const auditProblems = [
  { value: "slow-site", label: "Slow site / Core Web Vitals" },
  { value: "not-ranking", label: "Not ranking / indexation" },
  { value: "no-leads", label: "No leads from the site" },
  { value: "redesign", label: "Needs a redesign" },
] as const;

export const consultationServices = [
  { value: "ai-agent", label: "AI agent development" },
  { value: "web-development", label: "Web development" },
  { value: "technical-seo", label: "Technical SEO" },
  { value: "other", label: "Other / not sure yet" },
] as const;

export const auditChecks = [
  {
    title: "Speed and Core Web Vitals",
    body: "LCP, CLS and interaction weight on the public pages you share.",
  },
  {
    title: "Indexation",
    body: "robots, canonicals, sitemap coverage and obvious noindex mistakes.",
  },
  {
    title: "Schema",
    body: "Whether structured data matches the page type and is free of placeholder fields.",
  },
  {
    title: "Broken links",
    body: "Sample of internal and key external links that return errors.",
  },
  {
    title: "Mobile layout",
    body: "Overflow, tap targets and clipped content on a phone-width viewport.",
  },
] as const;

export const auditDeliverables = [
  "A short written audit within 24–48 hours (not a full redesign proposal).",
  "A free 15-minute call to walk through the findings if you want one.",
  "Clear next steps — no invented rankings, scores or guaranteed outcomes.",
] as const;

export type PricingTier = {
  name: string;
  /** Display string, e.g. "$549" or "$449 / month" */
  priceLabel: string;
  /** Numeric USD amount for schema (omit unit for monthly in display only). */
  priceUsd: number;
  billing: "one-time" | "month";
  delivery: string;
  revisions: string;
  includes: string[];
};

export type PricingLine = {
  id: string;
  title: string;
  summary: string;
  href: string;
  accent: "blue" | "teal" | "cyan";
  tiers: PricingTier[];
};

/**
 * Pakistan-market agency ranges (PKR) converted to USD (~280 PKR = $1),
 * rounded to clean offer points for worldwide quoting.
 */
export const pricingLines: PricingLine[] = [
  {
    id: "ai-agents",
    title: "AI agents",
    summary: "Bounded agent workflows with approved data, tool access and human review.",
    href: "/services/ai-agent-development/",
    accent: "blue",
    tiers: [
      {
        name: "Discovery",
        priceLabel: "$549",
        priceUsd: 549,
        billing: "one-time",
        delivery: "Written scope and architecture notes (about 1–2 weeks)",
        revisions: "One written revision of the scope",
        includes: [
          "Use-case workshop notes",
          "Data and tool boundaries",
          "Human-review checkpoints",
          "Risks and out-of-scope list",
        ],
      },
      {
        name: "Build",
        priceLabel: "$2,499",
        priceUsd: 2499,
        billing: "one-time",
        delivery: "Agreed agent flows in staging (timeline in the written scope)",
        revisions: "Two rounds of functional revisions inside the written scope",
        includes: [
          "Agent workflows from the signed scope",
          "Tool and API wiring listed in the scope",
          "Logging for review handoff",
          "Staging handover notes",
        ],
      },
      {
        name: "Operate",
        priceLabel: "$449 / month",
        priceUsd: 449,
        billing: "month",
        delivery: "Ongoing changes under a written continue agreement",
        revisions: "As listed in the continue agreement",
        includes: [
          "Prompt and tool updates inside scope",
          "Monitoring of agreed failure cases",
          "Monthly written summary",
          "Change log for approved work",
        ],
      },
    ],
  },
  {
    id: "web-development",
    title: "Web development",
    summary: "Public sites and product UIs with a written scope — no invented launch dates.",
    href: "/services/web-development/",
    accent: "teal",
    tiers: [
      {
        name: "Landing",
        priceLabel: "$349",
        priceUsd: 349,
        billing: "one-time",
        delivery: "One primary conversion page plus shared chrome",
        revisions: "Two design/content revision rounds",
        includes: [
          "Responsive layout from approved wireframes",
          "Form or CTA wiring listed in the scope",
          "Basic SEO meta and Open Graph",
          "Staging review before publish",
        ],
      },
      {
        name: "Marketing site",
        priceLabel: "$1,199",
        priceUsd: 1199,
        billing: "one-time",
        delivery: "Multi-page marketing site from the written sitemap",
        revisions: "Two revision rounds per agreed milestone",
        includes: [
          "Pages listed in the sitemap",
          "Component system matching QNVO tokens when on this stack",
          "Image and font performance basics",
          "Handover of content edit path if agreed",
        ],
      },
      {
        name: "Product UI",
        priceLabel: "$2,799",
        priceUsd: 2799,
        billing: "one-time",
        delivery: "Authenticated or app surfaces listed in the scope",
        revisions: "As defined per milestone in the agreement",
        includes: [
          "Screens and states in the scope",
          "API integration for listed endpoints",
          "Accessible forms and focus order",
          "Staging build for acceptance",
        ],
      },
    ],
  },
  {
    id: "technical-seo",
    title: "Technical SEO",
    summary: "Crawl, metadata, structured data and speed work — no ranking guarantee.",
    href: "/services/technical-seo/",
    accent: "cyan",
    tiers: [
      {
        name: "Audit",
        priceLabel: "$249",
        priceUsd: 249,
        billing: "one-time",
        delivery: "Written technical findings within the agreed window",
        revisions: "One clarification pass on the written report",
        includes: [
          "Crawl and indexation review",
          "Core Web Vitals sample",
          "Schema and canonical checks",
          "Prioritised fix list",
        ],
      },
      {
        name: "Fix pass",
        priceLabel: "$699",
        priceUsd: 699,
        billing: "one-time",
        delivery: "Implementation of items selected from the audit",
        revisions: "One verification pass after deploy",
        includes: [
          "Agreed on-page and template fixes",
          "Sitemap and robots corrections",
          "Structured data updates listed in scope",
          "Before/after notes for each fix",
        ],
      },
      {
        name: "Monitor",
        priceLabel: "$199 / month",
        priceUsd: 199,
        billing: "month",
        delivery: "Recurring technical checks under a continue agreement",
        revisions: "As listed in the continue agreement",
        includes: [
          "Scheduled crawl samples",
          "Alert on agreed failure patterns",
          "Monthly written summary",
          "Change queue for approved work",
        ],
      },
    ],
  },
  {
    id: "erp-solutions",
    title: "ERP Solutions",
    summary: "Configuration and integration for finance, inventory or operations workflows — starting from $800.",
    href: "/services/erp-solutions/",
    accent: "blue",
    tiers: [
      {
        name: "Starting",
        priceLabel: "$800",
        priceUsd: 800,
        billing: "one-time",
        delivery: "Scoped after modules and workflows are named in writing",
        revisions: "As listed in the written agreement",
        includes: [
          "Custom ERP development from $800",
          "Configuration and integration for agreed modules",
          "Process summary tied to the workflows in scope",
          "Final price confirmed after discovery",
        ],
      },
    ],
  },
];

export const auditFaqs = [
  {
    question: "What does the free website audit cover?",
    answer:
      "Speed and Core Web Vitals, indexation, schema, a sample of broken links, and mobile layout on the public pages you share.",
  },
  {
    question: "What do I receive after I submit the form?",
    answer:
      "A short written audit within 24–48 hours and the option of a free 15-minute call. It is not a full redesign proposal or a ranking promise.",
  },
  {
    question: "Is the audit available worldwide?",
    answer:
      "Yes. QNVO Technologies works with businesses worldwide. Contact is by email at info@qnvotech.com only — no phone or office address is published.",
  },
] as const;
