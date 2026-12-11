import { Cta } from "@/components/Cta";
import { InnerPage } from "@/components/InnerPage";
import { ProductsHub } from "@/components/ProductsHub";
import { productsInOrder } from "@/content/products";
import { pageMetadata, webPageNode } from "@/lib/seo";
import { absoluteUrl, siteUrl } from "@/lib/site";
import { contactHref } from "@/lib/contact-links";

const title = "QNVO Products | My POS, Chat, Link, B.R.A.I.N. and more";
const description =
  "QNVO product catalog: My POS, Chat, Link, B.R.A.I.N., SecureDesk AI, Voice, BudgetIQ and Dump. Live apps and demos — no invented prices.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/products/",
});

export default function ProductsPage() {
  const catalog = productsInOrder();

  return (
    <InnerPage
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Products", path: "/products/" },
      ]}
      eyebrow="Products"
      title="Software products from QNVO Technologies"
      lede="Eight products across retail POS, WhatsApp AI, multi-agent workflows, IT helpdesk, voice interviews, budgets and thought capture. Each page lists modules, honest status and a live link or access path when one exists."
      extraGraph={[
        webPageNode({
          name: "QNVO Products",
          description,
          path: "/products/",
          type: "CollectionPage",
        }),
        {
          "@type": "ItemList",
          name: "QNVO Technologies products",
          itemListElement: catalog.map((product, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: product.name,
            url: absoluteUrl(`/products/${product.slug}/`),
          })),
          isPartOf: { "@id": `${siteUrl}/#website` },
        },
      ]}
    >
      <ProductsHub products={catalog} />
      <Cta
        title="Need access or a rollout conversation?"
        body="Credentials are issued by QNVO Technologies. A website visit does not create an account. Tell us about the counters, warehouses and users you need to support."
        contactHref={contactHref({ topic: "products" })}
      />
    </InnerPage>
  );
}
