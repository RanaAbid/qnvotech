import { LegalView } from "@/components/LegalView";
import { termsOfUse } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";
import { legalPagesIndexable } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Terms of Use | QNVO Technologies",
  description:
    "Website terms of use for qnvotech.com covering acceptable use, intellectual property, disclaimer, liability limits and governing law for visitors.",
  path: "/terms/",
  index: legalPagesIndexable,
});

export default function TermsPage() {
  return (
    <LegalView
      document={termsOfUse}
      path="/terms/"
      lede="Rules for using this website. Project work is covered only by a separate written agreement."
    />
  );
}
