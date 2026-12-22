import { LegalView } from "@/components/LegalView";
import { accessibilityStatement } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";
import { legalPagesIndexable } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Accessibility Statement | QNVO Technologies",
  description:
    "QNVO Technologies accessibility approach for qnvotech.com, including WCAG goals, known limits, and how visitors can report barriers on the site.",
  path: "/accessibility/",
  index: legalPagesIndexable,
});

export default function AccessibilityPage() {
  return (
    <LegalView
      document={accessibilityStatement}
      path="/accessibility/"
      lede="How we work toward an accessible website and how to tell us when something gets in the way."
    />
  );
}
