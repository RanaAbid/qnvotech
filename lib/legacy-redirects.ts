/**
 * Permanent 301 targets for legacy and mistyped URLs that currently 404
 * or still receive Search Console impressions. Keys are lowercase pathnames
 * without a trailing slash, except "/" .
 *
 * /team and /team.html stay unmapped so those URLs remain 404.
 */
const exactRedirects: Record<string, string> = {
  "/index.html": "/",
  "/home": "/",
  "/home.html": "/",
  "/about.html": "/about/",
  "/company.html": "/about/",
  "/contact.html": "/contact/",
  "/contact-us": "/contact/",
  "/contact-us.html": "/contact/",
  "/insights.html": "/insights/",
  "/blog": "/insights/",
  "/blog.html": "/insights/",
  "/services.html": "/services/",
  "/products.html": "/products/",
  "/industries.html": "/industries/",
  "/technologies.html": "/technologies/",
  "/case-studies.html": "/case-studies/",
  "/work": "/case-studies/",
  "/work.html": "/case-studies/",
  "/portfolio": "/case-studies/",
  "/portfolio.html": "/case-studies/",
  "/reviews.html": "/reviews/",
  "/faq.html": "/faq/",
  "/pricing.html": "/pricing/",
  "/privacy.html": "/privacy/",
  "/terms.html": "/terms/",
  "/cookies.html": "/cookies/",
  "/accessibility.html": "/accessibility/",
  "/how-we-deliver.html": "/how-we-deliver/",
  "/watch.html": "/watch/",
  "/partners.html": "/partners/",
  "/resources.html": "/resources/",
  "/free-website-audit.html": "/free-website-audit/",
  "/book-consultation.html": "/book-consultation/",
  "/services/free-website-audit": "/free-website-audit/",
  "/services/free-website-audit.html": "/free-website-audit/",
  "/services/saas-product-development": "/services/saas-development/",
  "/services/saas-product-development.html": "/services/saas-development/",
  "/services/calling-agent.html": "/services/ai-agent-development/",
  "/services/websites.html": "/services/web-development/",
  "/services/web.html": "/services/web-development/",
  "/services/automation.html": "/services/ai-automation/",
  "/services/erp.html": "/services/erp-solutions/",
  "/services/seo.html": "/services/technical-seo/",
  "/services/shopify.html": "/services/shopify-development/",
  "/services/ai-agents": "/services/ai-agent-development/",
  "/services/erp-development": "/services/erp-solutions/",
  "/services/ai-automation-services": "/services/ai-automation/",
  "/services/web-development-services": "/services/web-development/",
  "/services/custom-software-development": "/services/enterprise-software-development/",
  "/services/technical-seo-audit": "/services/technical-seo/",
  "/privacy-policy": "/privacy/",
  "/privacy-policy.html": "/privacy/",
  "/terms-of-use": "/terms/",
  "/terms-of-use.html": "/terms/",
  "/accessibility-statement": "/accessibility/",
  "/cookie-policy": "/cookies/",
  "/cookie-policy.html": "/cookies/",
  "/cookies-policy": "/cookies/",
  "/cookies-policy.html": "/cookies/",
  "/security.txt": "/.well-known/security.txt",
  "/process": "/how-we-deliver/",
  "/products/ayrochat": "/products/qnvochat/",
  "/products/ayrolink": "/products/qnvolink/",
  "/products/ayrovoice": "/products/qnvovoice/",
  "/products/my-pos/use-cases.html": "/products/my-pos/use-cases/",
};

const serviceHtmlSlugs = [
  "enterprise-software-development",
  "ai-agent-development",
  "ai-security-agents",
  "ai-automation",
  "erp-solutions",
  "ecommerce-development",
  "web-development",
  "technical-seo",
  "website-security-optimization",
  "shopify-development",
  "wordpress-development",
  "wix-development",
  "mobile-app-development",
  "cloud-devops",
  "cybersecurity-risk-management",
  "it-helpdesk-support",
  "data-backup-protection",
  "ai-machine-learning",
  "digital-marketing",
  "saas-development",
  "api-development-integration",
  "database-management",
  "ui-ux-design",
  "iot-solutions",
] as const;

const productHtmlSlugs = [
  "my-pos",
  "qnvochat",
  "qnvolink",
  "brain",
  "securedesk-ai",
  "qnvovoice",
  "budgetiq",
  "dump",
] as const;

const insightHtmlSlugs = [
  "ai-security-cost",
  "saas-development-cost",
  "nextjs-cost",
  "erp-cost",
  "ai-agent-development-cost",
  "technical-seo-audit-cost",
  "ai-agent-development-company",
  "custom-erp-software-development",
  "enterprise-software-development-services",
  "ai-automation-for-business-processes",
  "uae-zatca-e-invoicing-erp-deadlines",
] as const;

const industryHtmlSlugs = [
  "banking-fintech",
  "ecommerce-retail",
  "travel-hospitality",
  "healthcare-pharmaceuticals",
  "medical-devices-diagnostics",
  "energy-oil-gas",
  "telecoms",
  "manufacturing-industrial",
  "logistics-supply-chain",
  "education-elearning",
  "government-public-sector",
  "gaming-entertainment",
  "saas-technology",
] as const;

function normalizePath(pathname: string): string {
  const trimmed = pathname.trim() || "/";
  const withSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  if (withSlash.length > 1 && withSlash.endsWith("/")) return withSlash.slice(0, -1).toLowerCase();
  return withSlash.toLowerCase();
}

/** Return the canonical path for a legacy URL, or null when the path should be left alone. */
export function legacyRedirectPath(pathname: string): string | null {
  const path = normalizePath(pathname);
  const exact = exactRedirects[path];
  if (exact) return exact;

  const serviceHtml = path.match(/^\/services\/([a-z0-9-]+)\.html$/);
  if (serviceHtml && (serviceHtmlSlugs as readonly string[]).includes(serviceHtml[1])) {
    return `/services/${serviceHtml[1]}/`;
  }

  const productHtml = path.match(/^\/products\/([a-z0-9-]+)\.html$/);
  if (productHtml && (productHtmlSlugs as readonly string[]).includes(productHtml[1])) {
    return `/products/${productHtml[1]}/`;
  }

  const insightHtml = path.match(/^\/insights\/([a-z0-9-]+)\.html$/);
  if (insightHtml && (insightHtmlSlugs as readonly string[]).includes(insightHtml[1])) {
    return `/insights/${insightHtml[1]}/`;
  }

  // WordPress-style duplicate slugs (`…-2`) for published insights only.
  const insightDup = path.match(/^\/insights\/([a-z0-9-]+)-2$/);
  if (insightDup && (insightHtmlSlugs as readonly string[]).includes(insightDup[1])) {
    return `/insights/${insightDup[1]}/`;
  }

  const industryHtml = path.match(/^\/industries\/([a-z0-9-]+)\.html$/);
  if (industryHtml && (industryHtmlSlugs as readonly string[]).includes(industryHtml[1])) {
    return `/industries/${industryHtml[1]}/`;
  }

  return null;
}
