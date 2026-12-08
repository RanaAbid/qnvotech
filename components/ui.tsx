import Link from "next/link";
import { Fragment } from "react";

export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-navy"
    >
      Skip to main content
    </a>
  );
}

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-content px-4 sm:px-6 ${className}`}>{children}</div>;
}

type TextLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  /** Dark navy / footer surfaces */
  tone?: "default" | "on-dark" | "soft";
  /** Sliding arrow for standalone CTAs */
  arrow?: boolean;
  external?: boolean;
};

export function TextLink({ href, children, className = "", tone = "default", arrow = false, external = false }: TextLinkProps) {
  const classes = [
    "qnvo-link",
    tone === "on-dark" ? "qnvo-link--on-dark" : "",
    tone === "soft" ? "qnvo-link--soft" : "",
    arrow ? "qnvo-link--arrow" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href.startsWith("mailto:") || href.startsWith("tel:") || external || /^https?:\/\//i.test(href)) {
    return (
      <a
        href={href}
        className={classes}
        {...(external || /^https?:\/\//i.test(href) ? { rel: "noopener noreferrer", target: "_blank" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

const PATH_LINK_RE = /(\/pricing\/|\/reviews\/)/g;
const PATH_LINK_LABELS: Record<string, string> = {
  "/pricing/": "the pricing page",
  "/reviews/": "the reviews page",
};

/** Turn /pricing/ and /reviews/ path tokens in prose into TextLinks. */
export function LinkedProse({
  text,
  tone = "default",
  className = "",
}: {
  text: string;
  tone?: TextLinkProps["tone"];
  className?: string;
}) {
  const parts = text.split(PATH_LINK_RE);
  return (
    <span className={className}>
      {parts.map((part, index) => {
        const label = PATH_LINK_LABELS[part];
        if (label) {
          return (
            <TextLink key={`${part}-${index}`} href={part} tone={tone}>
              {label}
            </TextLink>
          );
        }
        return <Fragment key={`t-${index}`}>{part}</Fragment>;
      })}
    </span>
  );
}
