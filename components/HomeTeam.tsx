import Link from "next/link";
import { TeamCard } from "@/components/TeamCard";
import { Reveal } from "@/components/Motion";
import { Container, TextLink } from "@/components/ui";
import { featuredTeam } from "@/content/team";

export function HomeTeam() {
  const members = featuredTeam(3);

  return (
    <section className="team-home relative overflow-hidden bg-offwhite py-16 md:py-24" aria-labelledby="team-heading">
      <div className="team-home__glow" aria-hidden="true" />
      <Container className="relative">
        <Reveal variant="blur">
          <p className="anim-eyebrow eyebrow">Founding team</p>
          <div className="mt-3 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 id="team-heading" className="anim-title font-display text-[1.85rem] font-bold leading-tight md:text-4xl">
                Abid, Usama &amp; Zeeshan built QNVO
              </h2>
              <p className="anim-copy mt-4 text-lg leading-relaxed text-slate">
                The three people who started QNVO Technologies — web, AI and cloud delivery under one written-scope
                practice.
              </p>
            </div>
            <Link href="/team/" className="btn btn-blue shrink-0 self-start lg:self-auto">
              Meet the full team
            </Link>
          </div>
        </Reveal>

        <Reveal className="stagger-host team-founders-grid mt-10" variant="scale">
          {members.map((member) => (
            <TeamCard key={member.slug} member={member} variant="founder" />
          ))}
        </Reveal>

        <Reveal className="anim-cta mt-8">
          <TextLink href="/team/">See all team profiles</TextLink>
        </Reveal>
      </Container>
    </section>
  );
}
