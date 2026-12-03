import { headers } from "next/headers";
import type { Faq } from "@/lib/data";
import { faqNode } from "@/lib/seo";

async function jsonLdNonce(): Promise<string | undefined> {
  const headerNonce = (await headers()).get("x-nonce")?.trim();
  return headerNonce || undefined;
}

function JsonLdScript({ payload, nonce }: { payload: string; nonce?: string }) {
  return (
    <script
      type="application/ld+json"
      {...(nonce ? { nonce } : {})}
      // JSON-LD is static markup; suppress false mismatches from empty nonce attrs.
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: payload }}
    />
  );
}

/** One standalone script tag per node — never merge types into a shared @graph (package §4e / G5). */
export async function StructuredData({ data }: { data: Record<string, unknown>[] }) {
  const nonce = await jsonLdNonce();
  return (
    <>
      {data.map((node, index) => {
        const payload = JSON.stringify({
          "@context": "https://schema.org",
          ...node,
        }).replace(/</g, "\\u003c");
        return <JsonLdScript key={`${String(node["@type"] ?? "node")}-${index}`} payload={payload} nonce={nonce} />;
      })}
    </>
  );
}

/** Standalone FAQPage script for Google Rich Results detection. */
export async function FaqStructuredData({ items }: { items: Faq[] }) {
  const nonce = await jsonLdNonce();
  const payload = JSON.stringify({
    "@context": "https://schema.org",
    ...faqNode(items),
  }).replace(/</g, "\\u003c");
  return <JsonLdScript payload={payload} nonce={nonce} />;
}
