import Link from "next/link";
import { TeamAtmosphere } from "@/components/TeamAtmosphere";
import { TeamCard } from "@/components/TeamCard";
import { Reveal } from "@/components/Motion";
import { Container } from "@/components/ui";
import { featuredTeam } from "@/content/team";

export function HomeTeam() {
  const members = featuredTeam(3);

  return (
    <section className="team-stage team-stage--home" aria-labelledby="team-heading">
      <TeamAtmosphere />
      <Container className="relative z-[1]">
        <Reveal variant="blur">
          <div className="team-stage__intro">
            <p className="anim-eyebrow team-stage__eyebrow">Founding team</p>
            <div className="mt-3 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="min-w-0 flex-1">
                <h2 id="team-heading" className="anim-title team-stage__title font-display text-[1.85rem] font-bold leading-tight md:text-4xl">
                  Abid, Usama &amp; Zeeshan built QNVO
                </h2>
                <p className="anim-copy team-stage__copy mt-4 w-full text-lg leading-relaxed">
                  The three people who started QNVO Technologies — web, AI and cloud delivery under one written-scope
                  practice.
                </p>
              </div>
              <Link href="/team/" className="btn btn-blue shrink-0 self-start lg:self-auto">
                Meet the full team
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal className="stagger-host team-founders-grid mt-12" variant="scale">
          {members.map((member, index) => (
            <TeamCard key={member.slug} member={member} variant="founder" index={index} />
          ))}
        </Reveal>

        <Reveal className="anim-cta mt-10">
          <Link href="/team/" className="team-stage__more">
            See all team profiles
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
