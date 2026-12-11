import { TeamPortrait } from "@/components/TeamPortrait";
import type { TeamMember } from "@/content/team";

type Variant = "founder" | "compact";

type Props = {
  member: TeamMember;
  variant?: Variant;
  index?: number;
};

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="currentColor">
      <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.25h4.52V23H.24V8.25zM8.34 8.25h4.33v2.01h.06c.6-1.14 2.08-2.34 4.28-2.34 4.58 0 5.43 3.01 5.43 6.93V23h-4.52v-6.86c0-1.64-.03-3.74-2.28-3.74-2.28 0-2.63 1.78-2.63 3.62V23H8.34V8.25z" />
    </svg>
  );
}

export function TeamCard({ member, variant = "compact", index = 0 }: Props) {
  if (variant === "founder") {
    return (
      <article className="team-card team-card--founder group" style={{ ["--team-i" as string]: index }}>
        <div className="team-card__halo" aria-hidden="true" />
        <div className="team-card__media">
          <div className="team-card__ring" aria-hidden="true" />
          <div className="team-card__photo">
            <TeamPortrait
              slug={member.slug}
              name={member.name}
              facePosition={member.facePosition}
              sizes="(min-width: 1024px) 180px, min(40vw, 280px)"
              priority
              className="transition duration-700 ease-out group-hover:scale-[1.06]"
            />
          </div>
        </div>
        <div className="team-card__body">
          <p className="team-card__focus">{member.focus}</p>
          <h3 className="team-card__name">{member.name}</h3>
          <p className="team-card__role">{member.role}</p>
          <p className="team-card__summary">{member.summary}</p>
          <div className="team-card__meta">
            <span>{member.location}</span>
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="team-card__link"
            >
              <LinkedInIcon />
              LinkedIn
            </a>
          </div>
          <ul className="team-card__skills" aria-label={`${member.name} skills`}>
            {member.skills.slice(0, 3).map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </article>
    );
  }

  return (
    <article className="team-card team-card--compact group">
      <div className="team-card__avatar">
        <TeamPortrait
          slug={member.slug}
          name={member.name}
          facePosition={member.facePosition}
          sizes="112px"
          className="transition duration-500 ease-out group-hover:scale-105"
        />
      </div>
      <div className="team-card__body">
        <div className="team-card__topline">
          <div>
            <h3 className="team-card__name">{member.name}</h3>
            <p className="team-card__role">{member.role}</p>
          </div>
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="team-card__icon-link"
            aria-label={`${member.name} on LinkedIn`}
          >
            <LinkedInIcon />
          </a>
        </div>
        <p className="team-card__summary">{member.summary}</p>
        <ul className="team-card__skills" aria-label={`${member.name} skills`}>
          {member.skills.slice(0, 2).map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
