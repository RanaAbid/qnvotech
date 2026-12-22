import { LegalView } from "@/components/LegalView";
import { privacyPolicy } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";
import { legalPagesIndexable } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy | QNVO Technologies",
  description:
    "How QNVO Technologies handles website enquiries, cookies, analytics consent, processors, data retention and your privacy rights on qnvotech.com.",
  path: "/privacy/",
  index: legalPagesIndexable,
});

export default function PrivacyPage() {
  return (
    <LegalView
      document={privacyPolicy}
      path="/privacy/"
      lede="How we handle personal information when you use qnvotech.com or contact QNVO Technologies through this website."
    />
  );
}
