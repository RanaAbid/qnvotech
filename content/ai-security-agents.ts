export const aiSecurityProblems = [
  {
    title: "Alert queues grow faster than review time",
    body: "Monitoring tools, identity logs and inbox reports can pile up faster than a small team can read them. Important items sit beside noise, and nobody has a clean first pass.",
  },
  {
    title: "A full security team is often out of reach",
    body: "Hiring analysts, investigators and compliance writers is a large commitment. Many organizations still need a bounded helper that prepares work for the people they already have.",
  },
  {
    title: "Compliance evidence is slow and manual",
    body: "Audit requests often mean hunting screenshots, ticket history and control notes by hand. Drafting that pack takes days even when the underlying facts already exist.",
  },
] as const;

export const aiSecurityFit = [
  "You already have approved security or operations tools, and someone can review drafts before anything is acted on.",
  "Alert triage, investigation notes or evidence packs are repeatable enough to describe in writing.",
  "Access can be limited to named systems, read-only where possible, and revoked if the trial should stop.",
  "You want a written scope first, including a stop after Discovery if the job does not make sense.",
] as const;

export const aiSecurityNotFit = [
  "You need an autonomous SOC that closes alerts, isolates hosts or changes settings without a person.",
  "You want a breach guarantee, a compliance certificate, or 24/7 incident response from this service.",
  "Nobody owns review, or a wrong draft would be treated as finished work.",
  "The ask is unrestricted access to production systems on day one, with no rollback path.",
] as const;

export const aiSecurityJobs = [
  {
    id: "triage",
    title: "Alert triage",
    body: "Group and summarize incoming alerts from tools you approve. The agent ranks what looks routine versus what needs a person. It does not close the alert.",
  },
  {
    id: "investigate",
    title: "Threat investigation summaries",
    body: "Pull the facts a reviewer needs — time, source, related events, open questions — into a draft note. A person decides whether to escalate.",
  },
  {
    id: "evidence",
    title: "Compliance evidence drafting",
    body: "Assemble draft evidence packs from sources you authorize: control notes, ticket excerpts and checklists. The pack stays a draft until someone accepts it.",
  },
  {
    id: "gaps",
    title: "Control-gap checks",
    body: "Compare a written control list with the evidence on hand and flag missing items. The agent does not change configurations to “fix” a gap.",
  },
  {
    id: "handover",
    title: "Reporting and handover",
    body: "Prepare a short status note for the reviewer: what was drafted, what was skipped, and what still needs a human decision.",
  },
] as const;

export const aiSecurityWhy = [
  {
    title: "Security-minded engineering",
    body: "Access starts from least privilege. The written scope names the tools, the data and the actions that are out of bounds.",
  },
  {
    title: "Human-review workflow design",
    body: "Every output is a draft or summary. The agent never acts on systems, never closes alerts alone and never changes settings.",
  },
  {
    title: "Written scope before build",
    body: "Discovery produces the job boundary, review owner and non-goals. If that scope does not make sense, work can stop there.",
  },
  {
    title: "Staging handover",
    body: "Build work is handed over in staging with notes on how to review, disable and operate what was delivered.",
  },
] as const;

export const aiSecuritySteps = [
  {
    name: "Discovery",
    price: "$50",
    body: "Write the bounded jobs, approved tools, review owner and non-goals. Stop here if the scope does not make sense.",
  },
  {
    name: "Build",
    price: "$200",
    body: "Implement the agreed drafts and review hand-off in staging. The agent still does not act on live systems.",
  },
  {
    name: "Operate",
    price: "$100/mo",
    body: "Keep prompts, tools and failure notes current under a written continue agreement, only if you choose to continue.",
  },
] as const;
