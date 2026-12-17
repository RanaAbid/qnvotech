/**
 * About page content. Structure follows common “who we are / differentiators / standards”
 * patterns used on mature services sites — facts stay limited to what QNVO publishes.
 */

export const aboutPullQuote =
  "We would rather end a conversation that is a poor fit than invent a promise this website cannot keep.";

export const aboutIntro = {
  eyebrow: "Who we are",
  title: "A technology services company that starts with a written scope",
  body: [
    "QNVO Technologies publishes this site so organizations can see the service areas, the limits of each page, and how a conversation starts. The name stands for Quality, Next-Gen, Vision and Operations.",
    "Too many project conversations begin with slogans and end with unclear ownership. Here the opposite is intended: service pages state who they are for, what a typical scope can include, and what this site will not invent — client logos, headcount, rankings or office addresses. Starter prices are published on /pricing/.",
    "Every engagement that continues past a conversation belongs in a separate agreement. The website, the contact form and a call do not create that agreement.",
  ],
};

export const aboutDifferentiators: { title: string; body: string }[] = [
  {
    title: "Written scope as the shared reference",
    body: "Deliverables, access, timeline and fees belong in writing before build work is treated as agreed. If scope changes, that change is named before the invoice — not after.",
  },
  {
    title: "Service pages with plain-language limits",
    body: "Each service area states who it is for and what it does not promise. Rankings, uptime SLAs, 24/7 coverage and named client wins are not invented on this site.",
  },
  {
    title: "One public inbox to start",
    body: "Project questions go to info@qnvotech.com or the contact form. A submission is a request to talk. It is not a ticket queue claim, a quote or a contract.",
  },
  {
    title: "Handover you can operate",
    body: "When documentation, access notes or a walkthrough are in scope, they are listed. The goal is a system your team can understand — not permanent dependence on unspoken knowledge.",
  },
];

export const aboutStandards: { title: string; body: string }[] = [
  {
    title: "Say the hard thing early",
    body: "If a timeline is unrealistic, access is missing or an idea will not fit a published service area, that belongs in the first conversation — not weeks into unpaid hope.",
  },
  {
    title: "Ownership of what was agreed",
    body: "Work follows the written scope. Items that were not agreed are not implied by a launch, a slogan or a contact form.",
  },
  {
    title: "Document what you need to run it",
    body: "Handover materials are scoped items. Your team should be able to maintain what was delivered within the limits of that agreement.",
  },
  {
    title: "Right-sized tools, not trends",
    body: "Tools are discussed for the written task and the team that will operate them — not as a partner badge wall or the stack that is fastest only for us.",
  },
];

export const aboutPractice = {
  title: "How a conversation becomes delivery",
  kicker: "Process on this site",
  body: "QNVO Technologies discusses software, AI, web, ecommerce, cloud, security and related services across the industries listed on this site. The Process page describes how a problem becomes a written scope, then build and handover — and how further support starts only when a further agreement says so.",
};

/** Team-level Credly badges (no personal names or photos on the About page). */
export const aboutCertifications = {
  eyebrow: "Credentials",
  title: "Certified Expertise",
  intro: "Our team holds verified certifications from Microsoft, IBM and PMI.",
  profileLabel: "View verified badges on Credly",
  profileUrl: "https://www.credly.com/users/abid-nazir.8929fa4b",
  issuers: [
    { id: "Microsoft" as const, label: "Microsoft", mark: "MS" },
    { id: "IBM" as const, label: "IBM", mark: "IBM" },
    { id: "PMI" as const, label: "PMI", mark: "PMI" },
  ],
  badges: [
    {
      name: "Microsoft IQ – Proficient",
      issuer: "Microsoft" as const,
      year: "2026",
      href: "https://www.credly.com/badges/86e37ae3-b55c-4ff1-8d67-0c83cf280e2f/public_url",
    },
    {
      name: "IBM watsonx.data Technical Sales Intermediate",
      issuer: "IBM" as const,
      year: "2026",
      href: "https://www.credly.com/badges/9209eb2f-746a-4848-887b-d18190220adf",
    },
    {
      name: "IBM watsonx.data Sales Foundation",
      issuer: "IBM" as const,
      year: "2026",
      href: "https://www.credly.com/badges/aadbdff7-baa1-4e99-aab3-f570a7fb33ea",
    },
    {
      name: "IBM watsonx.ai Generative AI Models Technical Sales Intermediate",
      issuer: "IBM" as const,
      year: "2025",
      href: "https://www.credly.com/badges/ae9e09b3-fbb6-4254-83bd-9e140cdfc26c",
    },
    {
      name: "IBM watsonx.ai Generative AI Models Sales Foundation",
      issuer: "IBM" as const,
      year: "2025",
      href: "https://www.credly.com/badges/c565e4c3-c565-411d-b16b-c3652682c0da",
    },
    {
      name: "PMI Fundamentals of Agile Project Management",
      issuer: "PMI" as const,
      year: "2023",
      href: "https://www.credly.com/badges/93f5fac1-8408-4c74-843f-63f4c9279060",
    },
    {
      name: "PMI Fundamentals of Predictive Project Management",
      issuer: "PMI" as const,
      year: "2023",
      href: "https://www.credly.com/badges/3e06dd12-3e18-4961-a55e-3e2765b94183",
    },
    {
      name: "IBM Watson Studio Dashboard Essentials",
      issuer: "IBM" as const,
      year: "2022",
      href: "https://www.credly.com/badges/1e8c42de-e0e4-461e-80fc-09a651a53db0",
    },
    {
      name: "IBM Cloud Essentials",
      issuer: "IBM" as const,
      year: "2020",
      href: "https://www.credly.com/badges/9631f027-e60d-4dc8-8a9d-22ee3d6dc02f",
    },
  ],
};

const issuerMark: Record<(typeof aboutCertifications.issuers)[number]["id"], string> = {
  Microsoft: "MS",
  IBM: "IBM",
  PMI: "PMI",
};

export function certificationMark(issuer: (typeof aboutCertifications.badges)[number]["issuer"]): string {
  return issuerMark[issuer];
}
