import { LegalView } from "@/components/LegalView";
import { cookiePolicy } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";
import { legalPagesIndexable } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Cookie Policy | QNVO Technologies",
  description:
    "Cookies and similar technologies on qnvotech.com: essential storage, optional Google Analytics and Microsoft Clarity, and how to change your preference.",
  path: "/cookies/",
  index: legalPagesIndexable,
});

export default function CookiesPage() {
  return (
    <LegalView
      document={cookiePolicy}
      path="/cookies/"
      lede="What we store in your browser, which tools are optional, and how to accept analytics or keep essential cookies only."
    />
  );
}
