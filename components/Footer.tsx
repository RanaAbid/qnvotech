import Link from "next/link";
import { CookiePreferencesButton } from "@/components/CookiePreferencesButton";
import { OptimizedImage } from "@/components/OptimizedImage";
import { Container, LinkedProse } from "@/components/ui";
import { services, servicesInOrder } from "@/lib/data";
import { clutchProfileUrl, socialProfiles } from "@/lib/seo";
import { contentUpdated, publicEmail, tagline } from "@/lib/site";

const copyrightYear = Math.max(
  Number.parseInt(contentUpdated.slice(0, 4), 10) || new Date().getFullYear(),
  new Date().getFullYear(),
);

type FooterLink = {
  href: string;
  label: string;
  strong?: boolean;
  cta?: string;
};

const companyLinks: FooterLink[] = [
  { href: "/about/", label: "About" },
  { href: "/products/", label: "Products" },
  { href: "/industries/", label: "Industries" },
  { href: "/technologies/", label: "Technologies" },
  { href: "/how-we-deliver/", label: "How we deliver" },
  { href: "/watch/", label: "Services film" },
];

const resourceLinks: FooterLink[] = [
  { href: "/partners/", label: "Partners" },
  { href: "/resources/", label: "Resources hub" },
  { href: "/case-studies/", label: "Work" },
  { href: "/use-cases/", label: "Use Cases" },
  { href: "/insights/", label: "Insights" },
  { href: "/reviews/", label: "Reviews" },
  { href: "/faq/", label: "FAQ" },
];

const startLinks: FooterLink[] = [
  { href: "/free-website-audit/", label: "Free website audit", strong: true, cta: "footer_free_audit" },
  { href: "/book-consultation/", label: "Book consultation", strong: true, cta: "footer_book" },
  { href: "/pricing/", label: "Pricing", strong: true, cta: "footer_pricing" },
  { href: "/contact/", label: "Contact", strong: true, cta: "footer_contact_link" },
  { href: `mailto:${publicEmail}`, label: publicEmail },
];

const legal = [
  { href: "/privacy/", label: "Privacy" },
  { href: "/terms/", label: "Terms" },
  { href: "/cookies/", label: "Cookies" },
  { href: "/accessibility/", label: "Accessibility" },
];

function FooterOrbits() {
  const turns = [0, 60, 120, 180, 240, 300];
  return (
    <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
      <svg className="footer-orbit footer-orbit-a" viewBox="0 0 480 480" fill="none">
        <circle cx="240" cy="240" r="188" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="240" cy="240" r="146" stroke="currentColor" strokeWidth="1" strokeDasharray="3 9" />
        <circle cx="240" cy="240" r="104" stroke="#0070E8" strokeWidth="1.4" />
        <circle cx="240" cy="240" r="62" stroke="#05D597" strokeWidth="1.2" opacity="0.8" />
        {turns.map((angle) => (
          <g key={angle} transform={`rotate(${angle} 240 240)`}>
            <path d="M240 52h34v24h30" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="304" cy="76" r="3.5" fill="currentColor" />
            <circle cx="240" cy="52" r="4" fill="#0070E8" />
          </g>
        ))}
      </svg>
      <svg className="footer-orbit footer-orbit-b" viewBox="0 0 480 480" fill="none">
        <circle cx="240" cy="240" r="200" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="240" cy="240" r="158" stroke="currentColor" strokeWidth="1" />
        <circle cx="240" cy="240" r="112" stroke="#01A8D2" strokeWidth="1.2" strokeDasharray="16 12" />
        <circle cx="240" cy="240" r="68" stroke="currentColor" strokeWidth="1.2" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <g key={angle} transform={`rotate(${angle} 240 240)`}>
            <path d="M240 40v28h22" stroke="currentColor" strokeWidth="1.2" />
            <rect x="258" y="62" width="8" height="8" rx="1.5" fill="#01A8D2" />
          </g>
        ))}
      </svg>
    </div>
  );
}

function FooterLinkItem({ item }: { item: FooterLink }) {
  const className = [
    "qnvo-link",
    "qnvo-link--on-dark",
    item.strong ? "site-footer-link-strong qnvo-link--arrow" : "",
  ]
    .filter(Boolean)
    .join(" ");

  if (item.href.startsWith("mailto:")) {
    return (
      <a className={className} href={item.href}>
        {item.label}
      </a>
    );
  }

  return (
    <Link className={className} href={item.href} {...(item.cta ? { "data-cta": item.cta } : {})}>
      {item.label}
    </Link>
  );
}

export function Footer() {
  const serviceLinks: FooterLink[] = [
    ...servicesInOrder(services)
      .slice(0, 5)
      .map((service) => ({ href: `/services/${service.slug}/`, label: service.title })),
    { href: "/services/", label: "All services", strong: true },
  ];

  const columns = [
    { title: "Services", links: serviceLinks },
    { title: "Company", links: companyLinks },
    { title: "Resources", links: resourceLinks },
    { title: "Get started", links: startLinks },
  ];

  return (
    <footer className="site-footer relative mt-auto overflow-hidden bg-navy text-offwhite [overflow:clip]">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r from-blue via-cyan to-teal" aria-hidden="true" />
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <FooterOrbits />

      <Container className="site-footer-shell relative z-10">
        <div className="site-footer-brand">
          <Link href="/" className="site-footer-logo" aria-label="QNVO Technologies home">
            <OptimizedImage
              base="/logo/qnvo-logo-horizontal-transparent"
              alt="QNVO Technologies"
              width={1600}
              height={581}
              sizes="99px"
              unoptimized
              className="h-9 w-auto"
            />
          </Link>
          <p className="site-footer-tagline">{tagline}</p>
          <ul className="site-footer-social" aria-label="QNVO Technologies on social media">
            {socialProfiles.map((profile) => (
              <li key={profile.href}>
                <a
                  href={profile.href}
                  className="site-footer-social__link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${profile.label} (opens in a new tab)`}
                >
                  {profile.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="site-footer-clutch">
            <a href={clutchProfileUrl} target="_blank" rel="noopener noreferrer">
              Find us on Clutch
            </a>
          </p>
          <p className="site-footer-techbehemoths">
            <a
              href="https://techbehemoths.com/company/qnvo-technologies"
              target="_blank"
              rel="noopener"
              data-techbehemoths-verification
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- verification badge must keep the exact CDN img src */}
              <img
                src="https://cdn.techbehemoths.com/public/static/validation/tb-verified-logo.svg"
                alt="TechBehemoths Verification"
                width={160}
                height={30}
              />
            </a>
          </p>
          <Link href="/contact/" className="site-footer-cta" data-cta="footer_contact">
            Discuss a project
          </Link>
        </div>

        <div className="site-footer-nav">
          {columns.map((column) => (
            <nav
              key={column.title}
              className={`site-footer-col${column.title === "Get started" ? " site-footer-col--start" : ""}`}
              aria-label={column.title}
            >
              <h2 className="site-footer-heading">{column.title}</h2>
              <ul className="site-footer-list">
                {column.links.map((item) => (
                  <li key={item.href}>
                    <FooterLinkItem item={item} />
                  </li>
                ))}
              </ul>
              {column.title === "Get started" ? (
                <p className="site-footer-aside">A message starts a conversation — it is not a quote or a contract.</p>
              ) : null}
            </nav>
          ))}
        </div>
      </Container>

      <div className="site-footer-bar relative z-10">
        <Container className="site-footer-bar-inner">
          <p className="site-footer-copy">
            <LinkedProse
              tone="on-dark"
              text={`© ${copyrightYear} QNVO Technologies. No client names or office addresses are published on this site. Prices are published on /pricing/.`}
            />
          </p>
          <nav className="site-footer-legal" aria-label="Legal">
            {legal.map((item) => (
              <Link key={item.href} className="qnvo-link qnvo-link--on-dark" href={item.href}>
                {item.label}
              </Link>
            ))}
            <CookiePreferencesButton />
          </nav>
        </Container>
      </div>
    </footer>
  );
}
