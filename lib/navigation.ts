import { industries } from "@/content/industries";
import { technologyGroups } from "@/content/technologies";
import { useCaseCategories } from "@/content/use-cases";
import { products } from "@/content/products";
import { caseStudies, serviceGroups, services, servicesForGroup } from "@/lib/data";

export type NavLink = {
  href: string;
  label: string;
  description?: string;
};

export type NavColumn = {
  title: string;
  href?: string;
  items: NavLink[];
};

export type NavEntry =
  | { id: string; type: "link"; label: string; href: string }
  | {
      id: string;
      type: "mega";
      label: string;
      href: string;
      columns: NavColumn[];
      spotlight?: {
        title: string;
        body: string;
        href: string;
        cta: string;
        /** Image base path without extension, e.g. `/images/hero-web` */
        image: string;
        imageAlt: string;
      };
    };

const industryColumnTitles = ["Sectors", "More sectors", "Also covered"] as const;

const serviceColumns: NavColumn[] = serviceGroups.map((group) => ({
  title: group.shortTitle,
  href: `/services/#svc-group-${group.id}`,
  items: servicesForGroup(group, services).map((service) => ({
    href: `/services/${service.slug}/`,
    label: service.title,
  })),
}));

const industryColumns: NavColumn[] = (() => {
  const chunkSize = Math.ceil(industries.length / 3);
  const chunks: NavColumn[] = [];
  for (let index = 0; index < industries.length; index += chunkSize) {
    const slice = industries.slice(index, index + chunkSize);
    const columnIndex = chunks.length;
    chunks.push({
      title: industryColumnTitles[columnIndex] ?? "Sectors",
      href: columnIndex === 0 ? "/industries/" : undefined,
      items: slice.map((industry) => ({
        href: `/industries/${industry.slug}/`,
        label: industry.title,
      })),
    });
  }
  return chunks;
})();

function categoryAnchor(category: string): string {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export const primaryNav: NavEntry[] = [
  { id: "home", type: "link", label: "Home", href: "/" },
  {
    id: "services",
    type: "mega",
    label: "Services",
    href: "/services/",
    columns: serviceColumns,
    spotlight: {
      title: "All service areas",
      body: "Plain-language scope on every service page.",
      href: "/services/",
      cta: "Browse services",
      image: "/images/hero-web",
      imageAlt: "Web and product work at a desk",
    },
  },
  {
    id: "industries",
    type: "mega",
    label: "Industries",
    href: "/industries/",
    columns: industryColumns,
    spotlight: {
      title: "Industry pages",
      body: "Sector constraints shape scope. No named-client claims.",
      href: "/industries/",
      cta: "Explore industries",
      image: "/images/hero-team",
      imageAlt: "Team collaborating on delivery",
    },
  },
  {
    id: "products",
    type: "mega",
    label: "Products",
    href: "/products/",
    columns: [
      {
        title: "Operations & messaging",
        href: "/products/",
        items: products.slice(0, 4).map((product) => ({
          href: `/products/${product.slug}/`,
          label: product.shortName,
          description: product.tagline,
        })),
      },
      {
        title: "Desk, voice & mobile",
        items: products.slice(4).map((product) => ({
          href: `/products/${product.slug}/`,
          label: product.shortName,
          description: product.tagline,
        })),
      },
      {
        title: "Explore",
        items: [
          { href: "/products/", label: "All products" },
          { href: "/products/my-pos/", label: "My POS details" },
        ],
      },
    ],
    spotlight: {
      title: "QNVO My POS",
      body: "Point of sale, inventory, purchases, sales and reports.",
      href: "/products/my-pos/",
      cta: "View My POS",
      image: "/images/product-my-pos-counter",
      imageAlt: "Retail counter with a POS terminal",
    },
  },
  {
    id: "work",
    type: "mega",
    label: "Work",
    href: "/case-studies/",
    columns: [
      {
        title: "Platform studies",
        href: "/case-studies/#platform-studies-heading",
        items: caseStudies.map((study) => ({
          href: `/case-studies/#${study.id}`,
          label: `${study.code}: ${study.title}`,
        })),
      },
      {
        title: "Use-case patterns",
        href: "/case-studies/#use-cases-heading",
        items: useCaseCategories.map((category) => ({
          href: `/case-studies/#use-case-${categoryAnchor(category)}`,
          label: category,
        })),
      },
      {
        title: "Explore",
        items: [
          { href: "/case-studies/", label: "All case studies" },
          {
            href: "/use-cases/",
            label: "AI use cases",
            description: "Client projects delivered under QNVO team leadership. Client details confidential.",
          },
          { href: "/services/", label: "Related services" },
        ],
      },
    ],
    spotlight: {
      title: "Published work",
      body: "BMS, CSM, and client projects — client details confidential.",
      href: "/case-studies/",
      cta: "View work",
      image: "/images/hero-systems",
      imageAlt: "Systems and platform engineering",
    },
  },
  { id: "use-cases", type: "link", label: "Use Cases", href: "/use-cases/" },
  {
    id: "technologies",
    type: "mega",
    label: "Technologies",
    href: "/technologies/",
    columns: [
      {
        title: "Technology groups",
        href: "/technologies/",
        items: technologyGroups.map((group) => ({
          href: `/technologies/#${group.id}`,
          label: group.title,
        })),
      },
    ],
    spotlight: {
      title: "Stack discussion",
      body: "Tools follow the written scope — not a badge wall.",
      href: "/technologies/",
      cta: "View technologies",
      image: "/images/hero-cloud",
      imageAlt: "Cloud and infrastructure context",
    },
  },
  {
    id: "company",
    type: "mega",
    label: "Company",
    href: "/about/",
    columns: [
      {
        title: "About QNVO",
        items: [
          { href: "/about/", label: "About" },
          { href: "/how-we-deliver/", label: "How we deliver", description: "Discover to handover — written scope first." },
          { href: "/watch/", label: "Services film", description: "55-second film of tracks, products and written scope." },
          { href: "/partners/", label: "Partners", description: "Engagement models — no invented logos." },
          { href: "/resources/", label: "Resources", description: "Guides, services, work and FAQs." },
          { href: "/insights/", label: "Insights" },
          { href: "/reviews/", label: "Reviews", description: "Fiverr and Freelancer client reviews — quotes as written." },
          { href: "/faq/", label: "FAQ" },
          { href: "/pricing/", label: "Pricing", description: "USD tiers for AI agents, SaaS, ERP, web development and technical SEO." },
        ],
      },
      {
        title: "Connect",
        items: [
          { href: "/contact/", label: "Contact" },
          { href: "/free-website-audit/", label: "Free website audit", description: "Short written audit in 24–48 hours." },
          { href: "/book-consultation/", label: "Book consultation", description: "15-minute scoping call." },
        ],
      },
    ],
    spotlight: {
      title: "Discuss a project",
      body: "A message starts a conversation — not a quote.",
      href: "/contact/",
      cta: "Contact QNVO",
      image: "/images/hero-growth",
      imageAlt: "Growth and delivery planning",
    },
  },
];

export function pathMatches(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  const clean = href.split("#")[0];
  if (!clean) return false;
  return pathname === clean || pathname.startsWith(clean);
}

/**
 * Path prefixes that "belong" to each mega — used for active highlighting.
 * Cross-links inside a panel (e.g. Contact inside Products/Work) must NOT
 * light up that mega when the visitor is on the cross-link page.
 */
const megaActivePrefixes: Record<string, string[]> = {
  services: ["/services/"],
  industries: ["/industries/"],
  products: ["/products/"],
  work: ["/case-studies/"],
  technologies: ["/technologies/"],
  company: [
    "/about/",
    "/how-we-deliver/",
    "/watch/",
    "/partners/",
    "/resources/",
    "/insights/",
    "/reviews/",
    "/faq/",
    "/contact/",
    "/pricing/",
    "/free-website-audit/",
    "/book-consultation/",
  ],
};

/** Whether a primary-nav entry should show the active/current style for this path. */
export function entryIsActive(pathname: string, entry: NavEntry): boolean {
  if (entry.type === "link") return pathMatches(pathname, entry.href);

  const prefixes = megaActivePrefixes[entry.id];
  if (prefixes?.length) {
    return prefixes.some((prefix) => pathMatches(pathname, prefix));
  }

  // Fallback: only the mega's own section root — never every panel link.
  return pathMatches(pathname, entry.href);
}
