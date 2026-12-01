import { Cta } from "@/components/Cta";
import { InnerPage } from "@/components/InnerPage";
import { Reveal } from "@/components/Motion";
import { TeamCard } from "@/components/TeamCard";
import { Container, TextLink } from "@/components/ui";
import { featuredTeam, teamMembers } from "@/content/team";
import { pageMetadata, webPageNode } from "@/lib/seo";

const teamTitle = "Team | Engineers & Delivery Leads | QNVO Technologies";
const teamDescription =
  "Meet the QNVO Technologies team — founded by Abid Nazir, Usama Khalid and Zeeshan Zulfiqar. Profiles link to public LinkedIn pages.";

export const metadata = pageMetadata({
  title: teamTitle,
  description: teamDescription,
  path: "/team/",
});

export default function TeamPage() {
  const founders = featuredTeam(3);
  const rest = teamMembers.filter((member) => !founders.some((item) => item.slug === member.slug));

  return (
    <InnerPage
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Team", path: "/team/" },
      ]}
      eyebrow="People"
      title="Team"
      lede="QNVO Technologies was built by Abid, Usama and Zeeshan — with a wider engineering roster across web, AI, cloud and operations. Profiles below are grounded in public LinkedIn pages."
      extraGraph={[
        webPageNode({
          name: "QNVO Technologies Team",
          description: teamDescription,
          path: "/team/",
          type: "AboutPage",
        }),
      ]}
    >
      <section className="team-founders-band" aria-labelledby="team-founders-heading">
        <Container>
          <Reveal variant="left">
            <div className="team-founders-band__intro">
              <p className="eyebrow text-amber">Founding team</p>
              <h2 id="team-founders-heading" className="mt-3 max-w-2xl font-display text-[1.75rem] font-bold text-white md:text-[2.25rem]">
                The three who built QNVO
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-offwhite/90">
                Abid Nazir, Usama Khalid and Zeeshan Zulfiqar — web, AI and cloud leadership behind the company.
              </p>
            </div>
          </Reveal>
          <Reveal className="stagger-host team-founders-grid mt-10" variant="scale">
            {founders.map((member) => (
              <TeamCard key={member.slug} member={member} variant="founder" />
            ))}
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-14 md:py-20" aria-labelledby="team-all-heading">
        <Container>
          <Reveal variant="blur">
            <p className="eyebrow">Engineering roster</p>
            <h2 id="team-all-heading" className="mt-3 font-display text-[1.75rem] font-bold md:text-[2.25rem]">
              Delivery team
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate">
              Compact profiles for the wider team. Open LinkedIn for the latest experience detail.
            </p>
          </Reveal>
          <Reveal className="stagger-host team-compact-grid mt-10" variant="scale">
            {rest.map((member) => (
              <TeamCard key={member.slug} member={member} variant="compact" />
            ))}
          </Reveal>
          <p className="mt-10 text-sm leading-relaxed text-slate/70">
            Prefer to talk about a project first?{" "}
            <TextLink href="/contact/">Contact QNVO Technologies</TextLink> or read{" "}
            <TextLink href="/about/">about the company</TextLink>.
          </p>
        </Container>
      </section>

      <Cta />
    </InnerPage>
  );
}
