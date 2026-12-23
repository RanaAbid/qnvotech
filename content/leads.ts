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
  /** Display string, e.g. "$50" or "$100 / month" */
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
  /** Optional add-on shown under the tier cards (e.g. ERP maintenance). */
  maintenance?: {
    label: string;
    priceLabel: string;
    priceUsd: number;
    note: string;
  };
};

/** Published USD pricing — owner-confirmed 2026-12-15. */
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
        priceLabel: "$50",
        priceUsd: 50,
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
        priceLabel: "$200",
        priceUsd: 200,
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
        priceLabel: "$100 / month",
        priceUsd: 100,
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
        name: "Landing page",
        priceLabel: "$50",
        priceUsd: 50,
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
        priceLabel: "$150",
        priceUsd: 150,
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
        priceLabel: "$300",
        priceUsd: 300,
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
        priceLabel: "$50",
        priceUsd: 50,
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
        priceLabel: "$250",
        priceUsd: 250,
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
        priceLabel: "$100 / month",
        priceUsd: 100,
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
    summary: "Ready ERP as a service or product, or custom ERP built around your processes — final price depends on modules and scope agreed in writing.",
    href: "/services/erp-solutions/",
    accent: "blue",
    tiers: [
      {
        name: "ERP as a Service",
        priceLabel: "$80",
        priceUsd: 80,
        billing: "one-time",
        delivery: "Ready-made ERP provided as a service",
        revisions: "As listed in the written agreement",
        includes: [
          "Our ready ERP, run for you as a service",
          "Access and setup for agreed modules",
          "Handover notes for administrators you name",
          "Final scope confirmed in writing",
        ],
      },
      {
        name: "ERP as a Product",
        priceLabel: "$200",
        priceUsd: 200,
        billing: "one-time",
        delivery: "Ready-made ERP product, one-time",
        revisions: "As listed in the written agreement",
        includes: [
          "Ready ERP product for your team to operate",
          "Agreed modules and access setup",
          "Admin handover notes",
          "Final scope confirmed in writing",
        ],
      },
      {
        name: "Custom ERP Solutions",
        priceLabel: "$500",
        priceUsd: 500,
        billing: "one-time",
        delivery: "ERP built around your business processes",
        revisions: "As listed in the written agreement",
        includes: [
          "Custom build around named workflows",
          "Configuration and integration for agreed modules",
          "Process summary tied to the workflows in scope",
          "Final price confirmed after discovery",
        ],
      },
    ],
    maintenance: {
      label: "Maintenance",
      priceLabel: "$100 / month",
      priceUsd: 100,
      note: "Updates, support and fixes under a written continue agreement.",
    },
  },
  {
    id: "saas-development",
    title: "SaaS development",
    summary:
      "Multi-tenant product starters for discovery, a first MVP build and optional monthly maintenance.",
    href: "/services/saas-development/",
    accent: "teal",
    tiers: [
      {
        name: "MVP Discovery",
        priceLabel: "$50",
        priceUsd: 50,
        billing: "one-time",
        delivery: "Written first-release scope (timeline in the written agreement)",
        revisions: "One written revision of the scope",
        includes: [
          "Subscriber and paid-workflow notes",
          "Tenant, role and permission boundaries",
          "First-release modules and non-goals",
          "Risks and out-of-scope list",
        ],
      },
      {
        name: "SaaS MVP Build",
        priceLabel: "from $500",
        priceUsd: 500,
        billing: "one-time",
        delivery: "First-release workflow named in the written scope",
        revisions: "As listed in the written agreement",
        includes: [
          "Accounts, auth and tenancy named in scope",
          "The paid workflow agreed for the first release",
          "Billing or entitlement hooks when a provider is confirmed",
          "Handover notes for environments named in scope",
        ],
      },
      {
        name: "Maintenance",
        priceLabel: "$100 / month",
        priceUsd: 100,
        billing: "month",
        delivery: "Ongoing fixes under a written continue agreement",
        revisions: "As listed in the continue agreement",
        includes: [
          "Fixes inside the agreed product scope",
          "Small changes listed in the continue agreement",
          "Monthly written summary",
          "Change log for approved work",
        ],
      },
    ],
  },
];

export function pricingLineById(id: string): PricingLine | undefined {
  return pricingLines.find((line) => line.id === id);
}

export function pricingLineForServiceSlug(slug: string): PricingLine | undefined {
  return pricingLines.find((line) => line.href === `/services/${slug}/`);
}

/** Public starting-price labels for service pages. Amounts still come from the first published tier. */
const startingPriceLabels: Record<string, string> = {
  "ai-agents": "AI Discovery",
  "web-development": "Landing page",
  "technical-seo": "SEO Audit",
  "erp-solutions": "ERP as a Service",
  "saas-development": "SaaS Discovery",
};

export type StartingOffer = {
  label: string;
  priceUsd: number;
  priceLabel: string;
  billing: PricingTier["billing"];
};

export function startingOfferForLine(line: PricingLine | undefined): StartingOffer | undefined {
  const tier = line?.tiers[0];
  if (!line || !tier || !Number.isFinite(tier.priceUsd) || tier.priceUsd <= 0) return undefined;
  return {
    label: startingPriceLabels[line.id] ?? tier.name,
    priceUsd: tier.priceUsd,
    priceLabel: tier.priceLabel.replace(/ \/ month$/, ""),
    billing: tier.billing,
  };
}

/** Owner-published starting price for service pages that have no separate tier list. */
export const serviceStartingOffer: StartingOffer = {
  label: "Starting at $50",
  priceUsd: 50,
  priceLabel: "$50",
  billing: "one-time",
};

export function startingOfferForService(line: PricingLine | undefined): StartingOffer {
  return startingOfferForLine(line) ?? serviceStartingOffer;
}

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
