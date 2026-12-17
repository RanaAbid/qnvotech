import Link from "next/link";
import { Fragment, type ReactNode } from "react";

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
const MD_LINK_RE = /\[([^\]]+)\]\((\/[^)\s]+)\)/g;
const BOLD_RE = /\*\*([^*]+)\*\*/g;

function renderInlineMarks(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  const re = new RegExp(BOLD_RE.source, "g");
  while ((match = re.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    nodes.push(
      <strong key={`${keyPrefix}-b-${match.index}`} className="font-semibold text-navy">
        {match[1]}
      </strong>,
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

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

/** Insight body prose: markdown links `[label](/path/)`, `**bold**`, and legacy path tokens. */
export function InsightProse({
  text,
  tone = "default",
  className = "",
}: {
  text: string;
  tone?: TextLinkProps["tone"];
  className?: string;
}) {
  // Bare /pricing/ or /reviews/ → markdown links. Skip when already the href of [label](/path/).
  // replace callback arity: (match, capture, offset, string) because PATH_LINK_RE has a group.
  const withPaths = text.replace(PATH_LINK_RE, (match, _capture, offset, full) => {
    if (typeof offset === "number" && typeof full === "string" && full.slice(Math.max(0, offset - 2), offset) === "](") {
      return match;
    }
    const label = PATH_LINK_LABELS[match];
    return label ? `[${label}](${match})` : match;
  });

  const nodes: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  const re = new RegExp(MD_LINK_RE.source, "g");
  while ((match = re.exec(withPaths)) !== null) {
    if (match.index > last) {
      nodes.push(...renderInlineMarks(withPaths.slice(last, match.index), `t-${last}`));
    }
    nodes.push(
      <TextLink key={`l-${match.index}`} href={match[2]} tone={tone}>
        {match[1]}
      </TextLink>,
    );
    last = match.index + match[0].length;
  }
  if (last < withPaths.length) {
    nodes.push(...renderInlineMarks(withPaths.slice(last), `t-${last}`));
  }

  return <span className={className}>{nodes}</span>;
}
