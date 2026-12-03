/** Shared animated backdrop for lead pages (audit / consultation / pricing). */
export function LeadAtmosphere({ tone = "mist" }: { tone?: "mist" | "warm" | "deep" }) {
  return (
    <div className={`lead-atmosphere lead-atmosphere--${tone}`} aria-hidden="true">
      <div className="lead-atmosphere__wash" />
      <div className="lead-atmosphere__orb lead-atmosphere__orb--a" />
      <div className="lead-atmosphere__orb lead-atmosphere__orb--b" />
      <div className="lead-atmosphere__orb lead-atmosphere__orb--c" />
      <div className="lead-atmosphere__beam" />
      <div className="lead-atmosphere__grid" />
    </div>
  );
}
