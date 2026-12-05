import { InnerPage } from "@/components/InnerPage";
import { Container, TextLink } from "@/components/ui";
import type { LegalDocument } from "@/content/legal";
import { publicEmail } from "@/lib/site";

export function LegalView({
  document,
  path,
  lede,
}: {
  document: LegalDocument;
  path: string;
  lede: string;
}) {
  return (
    <InnerPage
      crumbs={[
        { name: "Home", path: "/" },
        { name: document.title, path },
      ]}
      eyebrow="Legal"
      title={document.title}
      lede={lede}
    >
      <section className="bg-white py-16">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-slate">{document.updated}</p>
          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            {document.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-[1.75rem] font-bold text-navy">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)} className="mt-4 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
          <p className="mt-10">
            Questions: <TextLink href={`mailto:${publicEmail}`}>{publicEmail}</TextLink>
            {" · "}
            <TextLink href="/cookies/" arrow>
              Cookie Policy
            </TextLink>
            {" · "}
            <TextLink href="/privacy/" arrow>
              Privacy Policy
            </TextLink>
          </p>
        </Container>
      </section>
    </InnerPage>
  );
}
