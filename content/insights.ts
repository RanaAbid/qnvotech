export type InsightSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  numbered?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
};

export type InsightFaq = {
  question: string;
  answer: string;
};

export type Insight = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  focusKeyword: string;
  publishedAt: string;
  /** ISO date (YYYY-MM-DD). When set, used for Article dateModified / OG modifiedTime. */
  updatedAt?: string;
  draft: boolean;
  relatedServiceSlug: string;
  relatedServiceLabel: string;
  /** Lead paragraphs before the first H2. */
  intro?: string[];
  /** Optional bullets rendered after the first intro paragraph. */
  introBullets?: string[];
  sections: InsightSection[];
  faqs?: InsightFaq[];
  /** Closing section after FAQs (e.g. How to start). */
  outro?: InsightSection;
};

export const insights: Insight[] = [
  {
    slug: "ai-agent-development-company",
    title: "What to look for in an AI agent development company",
    seoTitle: "How to Evaluate an AI Agent Development Company | Guide",
    description:
      "A planning guide for evaluating AI agent vendors: bounded tasks, approved data, human review, and a written scope before any build.",
    focusKeyword: "evaluate AI agent development company",
    publishedAt: "2026-11-10",
    draft: false,
    relatedServiceSlug: "ai-agent-development",
    relatedServiceLabel: "AI agent development",
    sections: [
      {
        heading: "Start with the job, not the model",
        paragraphs: [
          "An AI agent development company should begin with a clear job: which user starts the task, which systems may be read or updated, and which result a person must review before anything is treated as final. The model choice matters later. The workflow definition comes first.",
          "A useful first conversation names the inputs that are allowed, the tools the agent may call, and the hand-off when the answer is incomplete. Without that boundary, a demo can look clever while still being unsafe for day-to-day work.",
          "Ask for a short written description of the task before any prototype. If a vendor cannot describe the agent as a bounded process with a review step, the engagement is not ready for a build.",
          "Write the job in plain language that a new teammate could follow. If two stakeholders describe different outcomes for the same agent, resolve that conflict before anyone opens a code repository.",
        ],
      },
      {
        heading: "Data access has to be deliberate",
        paragraphs: [
          "Agents that can reach every document, ticket, or database create risk that is hard to unwind later. A careful AI agent development company maps approved sources, denies everything else by default, and records how credentials are stored and rotated.",
          "Expect questions about retention, logging, and who can see the conversation history. Those topics are part of the product, not afterthoughts. If the answer is only “we will use your existing login,” press for a narrower design.",
          "When a source contains personal or confidential data, ask how redaction, role-based access, and audit trails will work. A written scope should say what is in and what is out.",
          "Prefer read-only access during early trials. Write access to production records should wait until the review path, rollback plan, and ownership of secrets are agreed in writing.",
        ],
      },
      {
        heading: "Human review belongs in the design",
        paragraphs: [
          "For most business use, an agent should return a draft, a recommendation, or a queued action that a person can accept, edit, or reject. Automatic write-back into finance, access control, or customer records needs its own risk discussion and should not be assumed.",
          "Look for a clear UI or ticket state for review, not only a chat window. Reviewers need the source snippet, the tool calls that ran, and a place to leave a note when they change the result.",
          "QNVO Technologies describes AI agent work as bounded tasks with approved data and human review. That framing is intentional: it keeps the conversation on process design rather than on a promise of unsupervised automation.",
          "Train reviewers on the same acceptance rules used to score the pilot. If reviewers improvise their own rules, the agent will learn from noise instead of from a shared standard.",
        ],
      },
      {
        heading: "Tool use, memory, and failure modes",
        paragraphs: [
          "Agents that call tools need an allow-list. Each tool should have a purpose, a timeout, and a defined response when the remote system is unavailable.",
          "Memory is useful when it stores durable facts the agent is allowed to keep. It is harmful when it quietly retains sensitive content that was only meant for one session. Ask what is stored, where it lives, and how it is deleted.",
          "Failure modes deserve the same attention as the happy path. Timeouts, empty tool results, policy refusals, and conflicting answers should produce a state a person can act on, not a silent half-complete change.",
        ],
      },
      {
        heading: "Questions that separate a vendor from a partner",
        paragraphs: [
          "Ask how failures are handled when a tool times out, when the model refuses a request, or when the answer conflicts with a policy. A serious reply names retries, fallbacks, and who is notified.",
          "Ask for the evaluation plan: which sample tasks will be used, who scores them, and what “good enough” means before a wider rollout. Scores and sample sets belong in the agreement, not in a marketing slide.",
          "Ask what the handover includes: environment notes, prompt or policy files that you own, and how to disable the agent if something goes wrong. Ownership of configuration should be explicit.",
          "Ask who will maintain the agent after the first release. Support is a separate decision from the initial build and should not be assumed from a website page.",
        ],
      },
      {
        heading: "Scope before slogans",
        paragraphs: [
          "An AI agent development company should be willing to stop at discovery when the task is vague. A short discovery note that lists users, data, tools, and review steps is more valuable than an early prototype with no guardrails.",
          "Fees, timelines, and environments belong in a separate written agreement. A website page or a contact form is not that agreement.",
          "If you are comparing vendors, score them on clarity of the task boundary, quality of the data plan, and honesty about human review. Those criteria predict a usable system more reliably than a flashy demo.",
          "When you contact QNVO Technologies about AI agent development, bring the task description, the approved systems, and the review step you already trust. That package is enough to start a useful conversation.",
        ],
      },
    ],
  },
  {
    slug: "custom-erp-software-development",
    title: "Custom ERP development: build vs buy, cost and fit",
    seoTitle: "Custom ERP Development: Build vs Buy | QNVO Technologies",
    description:
      "Custom ERP development explained: build vs buy vs extend, what drives cost and timeline, modules, migration and common mistakes, plus a scope checklist.",
    focusKeyword: "custom ERP development",
    publishedAt: "2026-11-09",
    updatedAt: "2026-12-11",
    draft: false,
    relatedServiceSlug: "erp-solutions",
    relatedServiceLabel: "ERP solutions",
    intro: [
      "Custom ERP development means building or reshaping enterprise resource planning software around how one company actually operates, instead of bending every workflow to fit a packaged product. The label covers three very different kinds of work, and naming which one you need is the first decision:",
      "Most companies do not need a greenfield ERP. They need finance, inventory, or operations workflows to match how people already work, with integrations to the software they already run. If a provider leads with a rebuild before asking about your current product and processes, treat that as a warning: custom work should earn its place against simpler options.",
      "QNVO Technologies discusses ERP work as configuration and integration for defined workflows. Partnership with a specific ERP vendor is not claimed on this site. The right product choice belongs in discovery, not in a slogan. See [ERP solutions](/services/erp-solutions/) for how that work is framed.",
    ],
    introBullets: [
      "**Configuration** — staying inside a commercial product's settings: fields, roles, approval chains, document types.",
      "**Extension** — adding adjacent modules or services that talk to the ERP through supported APIs, while the product keeps the core ledger.",
      "**Custom build** — creating a narrower operations system, or a full ERP, on your own data model and codebase.",
    ],
    sections: [
      {
        heading: "Build, buy, or extend: how to decide",
        paragraphs: [
          "The honest answer for most mid-sized companies is buy or extend, not build from zero. Custom development earns its cost in a narrower set of cases. Work through these signals:",
          "**Buy and configure when** your processes are fairly standard (quoting, invoicing, inventory, accounting follow common patterns), speed matters more than perfect fit, and you want vendor support and upgrades handled for you.",
          "**Extend when** the core product is fine but one or two workflows are genuinely yours — a scheduling rule, a settlement calculation, a regulated approval step the base product cannot record. Building only the unique piece and integrating it usually costs a fraction of a full build.",
          "**Build custom when** a core workflow is your competitive edge and no package models it without painful workarounds, when per-seat licensing becomes punishing at your user count, when compliance or data-residency rules exceed what configuration allows, or when you need a subset of ERP (for example inventory plus orders) and a full suite is overkill.",
          "Two quick tests before commissioning anything:",
        ],
        numbered: [
          "Write down the three workflows that hurt most. If none of them touches a transaction people complete every day, pause — a quarterly pain rarely justifies the same investment as a daily operations path.",
          "Check whether the pain is really software. If it is mainly training, unclear ownership, or missing reports, fix that first. Changing the ERP core for a report is usually more expensive than fixing the reporting path.",
        ],
        table: {
          headers: ["Path", "Upfront cost shape", "Time to value", "Process fit", "Ongoing cost"],
          rows: [
            ["Buy + configure", "Implementation project", "Months", "Good if standard", "Per-seat licences, grows with headcount"],
            ["Extend (hybrid)", "Smaller build on top of a platform", "Weeks to a few months", "Exact where it matters", "Licences plus maintaining the extension"],
            ["Full custom build", "Largest upfront build", "Many months", "Exact by definition", "Hosting plus maintenance you own"],
          ],
        },
      },
      {
        heading: "What custom ERP development costs",
        paragraphs: [
          "Published 2026 guides from ERP development firms put a full custom ERP build for a small-to-mid-sized business broadly in the **$50,000–$250,000** range, with enterprise systems running higher and multi-year total cost of ownership deciding the real comparison: off-the-shelf licences grow with every seat, while a custom build front-loads cost and then flattens to hosting and maintenance. Treat any single number with suspicion — the range is wide because the scope is wide. What actually drives the price:",
          "QNVO publishes starter prices for its service lines on [the pricing page](/pricing/); ERP work itself is scoped in writing after discovery, because an honest fixed price needs the workflows named first. One current note: our first three clients get 40% off any one service under the founding-client offer described on the pricing page.",
        ],
        bullets: [
          "**Number of modules** (see the list below) and how many of them are standard versus unique to you.",
          "**Integrations** — every system that must exchange data (e-commerce, CRM, banking, tax/e-invoicing, warehouse hardware) adds build and testing time.",
          "**Data migration** — cleaning customers, items, chart of accounts, and locations, and deciding which history moves. Migration is often the longest path, not the screens.",
          "**Users, roles, and business units** — approval chains and multi-unit boundaries multiply test cases.",
          "**Compliance steps** — recorded reviews, audit trails, and regional e-invoicing rules.",
          "**Upgrade path** — custom work that ignores product upgrades creates a private fork that is expensive to maintain. Ask how proposed changes survive upgrades and who owns regression testing.",
        ],
      },
      {
        heading: "How long it takes",
        paragraphs: [
          "Timeline follows the same drivers as cost. Configuration projects move fastest. An extension on an existing platform is typically weeks to a few months. A full custom build is a many-month programme, and published guides commonly describe 6–12 months for a small-to-mid-sized custom ERP, longer for enterprise scope. Phasing shortens time to value: launch the core modules first (often orders and inventory), prove them with real users, then add finance or HR. A phased boundary is easier to estimate — and to stop — than an unspoken ambition to cover every unit at once.",
        ],
      },
      {
        heading: "Modules a custom ERP usually covers",
        paragraphs: [
          "Not every business needs all of these, and needing only a subset is itself an argument for a narrower build:",
          "For each module, decide the system of record. Dual maintenance between the ERP and a side application is a common source of quiet errors.",
        ],
        bullets: [
          "**Finance** — general ledger, invoicing, payments, tax handling.",
          "**Inventory and warehouse** — stock levels, locations, picking, valuation.",
          "**Orders and procurement** — quotes, sales orders, purchasing, approvals.",
          "**CRM** — customers, pipeline, service history.",
          "**HR and payroll** — employees, attendance, pay runs (often left in a specialist product).",
          "**Manufacturing or operations scheduling** — the workflow most likely to be unique to you.",
          "**Reporting** — the dashboards and exports people actually open every week.",
        ],
      },
      {
        heading: "Integration and migration: where projects actually stall",
        paragraphs: [
          "Custom screens cannot fix unclean master data. Plan a data-quality pass before any cutover date is treated as firm, decide which historical transactions must move and which can stay archived, and run a rehearsal cutover in a non-production environment with the same import tools and the same people who will do the real one. Surprises found in rehearsal are cheaper than surprises found on Monday morning.",
          "For integrations, define for every field which system owns it, how often data moves, and what happens when a sync fails. \"The systems will talk to each other\" is not an integration plan.",
        ],
      },
      {
        heading: "Common mistakes",
        bullets: [
          "**Rebuilding the standard 80%.** Ledgers and inventory tables are solved problems; spend custom effort only on the workflows that make you different.",
          "**Scoping screens instead of workflows.** A scope that names pages but not roles, approvals, and exceptions will drift.",
          "**Silence about what will not change.** If inventory valuation, tax engines, or payroll stay out of scope, say so in writing.",
          "**Treating go-live as the finish.** Hypercare, backlog triage, and later enhancements are not free by default — support after go-live belongs in the agreement.",
          "**Choosing on demo polish.** Judge on how the provider handles your ugliest workflow, your data quality, and your upgrade path.",
        ],
      },
      {
        heading: "What belongs in the written scope",
        paragraphs: [
          "A useful scope names the company codes, warehouses, or business units in play; the roles that approve each step; the systems that must exchange data; the environments used for build and review; the migration checklist (which records move, who cleans them, how duplicates are handled); and what will not change. If multiple business units share the ERP, it names which unit is in the first release.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is custom ERP development?",
        answer:
          "Building or reshaping ERP software around one company's workflows. It ranges from configuring a commercial product, to extending it with custom modules and integrations, to building a system from scratch. The three paths differ sharply in cost, timeline, and ownership.",
      },
      {
        question: "How much does custom ERP development cost?",
        answer:
          "Published 2026 guides put a full custom build for a small-to-mid-sized business broadly at $50,000–$250,000, with enterprise systems higher. Configuration and extension projects cost far less. The real comparison is multi-year total cost: per-seat licences versus owning and maintaining your own system. Any provider quoting a firm price before naming your workflows is guessing.",
      },
      {
        question: "How long does a custom ERP take?",
        answer:
          "Configuration is fastest; an extension is typically weeks to a few months; a full custom build is commonly 6–12 months for a small-to-mid-sized scope, longer for enterprise. Phasing core modules first shortens time to value.",
      },
      {
        question: "Build or buy: which is right for us?",
        answer:
          "Buy and configure if your processes are standard and speed matters. Extend if the core product works but one or two workflows are uniquely yours. Build custom when a core workflow is your edge, licensing at your user count is punishing, or compliance needs exceed configuration. Most mid-sized companies land on buy or extend.",
      },
      {
        question: "Can you customize our existing ERP instead of replacing it?",
        answer:
          "That is usually the first option to test. QNVO's ERP work is framed as configuration and integration for defined workflows; whether your current product can carry the change is a discovery question, answered against your actual workflows before any build is proposed.",
      },
      {
        question: "What should we bring to a first conversation?",
        answer:
          "A short map of the current process, the systems involved, and the failure that happens most often — plus sample screenshots of the current workaround if you can share them safely. That package lets a provider say whether the work is configuration, integration, or a larger build. A conversation can end without a project when the fit is poor, and that outcome is still useful.",
      },
    ],
    outro: {
      heading: "How to start",
      paragraphs: [
        "Bring the workflow map above to a [free consultation](/book-consultation/), or start with the [ERP solutions](/services/erp-solutions/) service page. Starter prices are published on [the pricing page](/pricing/); final fees and timelines belong in a written agreement after the workflows are clear enough to estimate. If you are not sure whether the problem is the ERP or the website around it, a [free website audit](/free-website-audit/) is a smaller first step.",
      ],
    },
  },
  {
    slug: "enterprise-software-development-services",
    title: "Enterprise software development services that stay tied to a written scope",
    seoTitle: "How to Scope Enterprise Software Work | Guide",
    description:
      "A planning guide for scoping enterprise software: users, data, integrations, and handover — without treating a website page as a contract.",
    focusKeyword: "scope enterprise software development",
    publishedAt: "2026-11-08",
    draft: false,
    relatedServiceSlug: "enterprise-software-development",
    relatedServiceLabel: "Enterprise software",
    sections: [
      {
        heading: "Enterprise software is a process, not a brochure",
        paragraphs: [
          "Enterprise software development services should start with the people who will use the system, the data they need, and the hand-offs between teams. A feature list without that context invites rebuilds.",
          "Internal tools, portals, and connections to software you already run are common shapes for this work. The shared requirement is a defined workflow that can be described in writing.",
          "QNVO Technologies frames enterprise software around a defined business workflow. Deliverables and fees are set in a project agreement, not on a marketing page.",
          "If a proposal lists technologies first and users second, ask for the order to be reversed. Tools should follow the process, not the other way around.",
        ],
      },
      {
        heading: "Discovery that reduces later rework",
        paragraphs: [
          "Good discovery produces a short document: who the users are, which actions they must complete, which systems hold the source of truth, and which steps need a human approval.",
          "Workshops are useful when they create decisions, not when they generate decks. Leave each session with named owners for open questions and a list of assumptions that still need proof.",
          "If stakeholders disagree about the process, stop and resolve that before coding. Software cannot settle an organizational argument by itself.",
          "Capture non-goals with the same care as goals. Saying what the first release will not do protects the team from silent expansion.",
        ],
      },
      {
        heading: "Integrations need contracts of their own",
        paragraphs: [
          "Many enterprise builds fail at the edges: identity, email, storage, payment, or an older line-of-business system. Each connection needs an interface contract, error behavior, and a plan for authentication secrets.",
          "Prefer read-only access first when exploring a new source. Write access should wait until the review path and rollback plan are clear.",
          "Document rate limits, expected latency, and who gets alerted when a sync stalls. Silent failure is worse than a loud, contained error.",
          "Include a test plan for each integration that uses realistic identifiers and failure cases, not only a successful sample payload.",
        ],
      },
      {
        heading: "Security and access as product requirements",
        paragraphs: [
          "Roles, permissions, and audit trails belong in the first design, not as a patch after screens look finished. Ask who can create, approve, export, and delete records.",
          "Secrets must stay out of tickets, chat threads, and client-side code. A provider should explain how environment values are stored and who can rotate them.",
          "Accessibility and keyboard use are part of enterprise software quality when staff must complete tasks under time pressure. They are not optional decoration.",
        ],
      },
      {
        heading: "Delivery habits that protect the scope",
        paragraphs: [
          "Break the work into reviewable increments that match the written scope. Each increment should leave something stakeholders can try, even if it is only a slice of the workflow.",
          "Change requests are normal. They should update the agreement or an attached change note rather than accumulate as unspoken expectations.",
          "Handover should include access notes, deployment steps, and the documentation named in the scope. Items that were not agreed are not implied.",
          "Schedule a short period after release where the same people who built the system help triage issues. Call that period out in writing so it is not confused with unlimited support.",
        ],
      },
      {
        heading: "Choosing a provider for enterprise software development services",
        paragraphs: [
          "Score providers on how clearly they restate your workflow, how they handle integrations, and how they talk about non-goals. Vague confidence is a risk signal.",
          "Ask who will be accountable for architecture decisions and who will be available for reviews. Named roles matter more than a large, anonymous bench claim.",
          "When you are ready to talk, describe the users, the data, and the systems that must connect. That is enough to start a useful conversation without inventing a finished specification in advance.",
          "QNVO Technologies discusses enterprise software development services in that shape: a defined workflow, a written scope, and an honest list of what the first agreement will not cover.",
          "Ask for a sample of the discovery output format before you sign. You should know what decisions the discovery phase is expected to produce.",
          "Prefer providers who can explain trade-offs in plain language. If every answer requires a proprietary framework diagram, the operational team that must live with the system may never own it.",
        ],
      },
      {
        heading: "Environments and release hygiene",
        paragraphs: [
          "Enterprise software needs at least a place to build, a place to review, and a place that serves real users. Mixing those roles creates accidents that look like product bugs.",
          "Agree how releases are approved, who can promote a build, and how a bad release is rolled back. Those habits matter as much as the feature list.",
          "Keep seed or anonymized data for review environments so stakeholders can test without exposing production records. Access to production data for debugging should be exceptional and logged.",
          "Write the release checklist once and reuse it. Teams that improvise each promotion tend to skip the same verification steps under pressure.",
        ],
      },
    ],
  },
  {
    slug: "ai-automation-for-business-processes",
    title: "AI automation for business processes: design the hand-off first",
    seoTitle: "AI Automation Process Hand-Offs | QNVO Technologies",
    description:
      "How to approach AI automation for business processes with documented steps, system hand-offs, and human checkpoints — without a savings guarantee.",
    focusKeyword: "AI automation for business processes",
    publishedAt: "2026-11-07",
    draft: false,
    relatedServiceSlug: "ai-automation",
    relatedServiceLabel: "AI automation",
    sections: [
      {
        heading: "Automation follows a documented process",
        paragraphs: [
          "AI automation for business processes works best when the steps are already clear enough to write down. If people disagree about the sequence, status values, or owners, automation will amplify the confusion.",
          "Start by listing the trigger, the checks that must pass, the systems that receive an update, and the person who closes the loop when something looks wrong. That map is the product outline.",
          "QNVO Technologies describes AI automation as connecting documented business steps so routine hand-offs need less manual copying between systems. It does not promise a savings figure on this site.",
          "Keep the first process narrow. A single path with one common exception teaches more than a diagram that tries to cover every branch on day one.",
        ],
      },
      {
        heading: "Where AI helps inside a process",
        paragraphs: [
          "AI can draft classifications, extract fields from structured documents, suggest the next queue, or summarize a long thread for a reviewer. Those are assistive steps. They still need acceptance criteria.",
          "AI is a weaker fit when the process depends on informal judgment that nobody can describe, or when the cost of a wrong write is high and there is no review gate.",
          "Keep model calls behind a service you control. Logging the prompt version, the tools used, and the reviewer action makes later audits possible.",
          "Separate “the model suggested” from “the system committed.” That separation keeps people from treating a draft as a completed transaction.",
        ],
      },
      {
        heading: "Hand-offs between systems",
        paragraphs: [
          "Most process pain sits between tools: a form in one product, a ticket in another, a spreadsheet that still reconciles both. Automation should reduce that copying, not add another screen that people ignore.",
          "Define the payload for each hand-off, including identifiers that keep records aligned. Without shared keys, automation creates duplicates that people must clean by hand.",
          "Plan for partial failure. If step three fails after step two succeeded, the process needs a recoverable state, not a silent half-update.",
          "Agree who owns each system’s side of the contract. Automation projects stall when nobody can approve an API change or a field rename.",
        ],
      },
      {
        heading: "Controls, exceptions, and auditability",
        paragraphs: [
          "Every automated path needs an exception queue. People should know where to look when a case cannot complete, and how to finish it without inventing a private workaround.",
          "Record the inputs used for an AI suggestion, the version of the policy or prompt, and the reviewer decision. Those records support later questions from operations or compliance teams.",
          "Access to re-run, override, or disable an automation should be limited to named roles. Broad admin rights turn a helpful process into an untracked change channel.",
        ],
      },
      {
        heading: "Measuring readiness without inventing results",
        paragraphs: [
          "Before a build, count how often the process runs, how many systems it touches, and where errors are found today. Those facts come from your team. A vendor should not invent them for you.",
          "During a pilot, track completion of the documented steps and the number of items sent back for human review. Avoid publishing savings claims until you have permissioned measurements from a real run.",
          "If a pilot cannot show a stable path through the happy case and one common exception, widen the documentation before expanding volume.",
          "Treat “time saved” as a later metric, not a sales promise. Process quality and fewer broken hand-offs are earlier signals that the design is working.",
        ],
      },
      {
        heading: "How to begin",
        paragraphs: [
          "Pick one process with a clear owner and a small number of systems. Write the steps as they are, not as you wish they were. Then mark which steps are candidates for assistive AI and which must stay fully manual.",
          "Bring that note to a discovery conversation. A good partner will challenge weak steps, not rush to connect every tool.",
          "When you contact QNVO Technologies, describe the process, the systems, and the review point you already trust. That is enough to discuss whether AI automation for business processes is the right next move.",
          "A message starts a conversation. It is not a quote, a savings guarantee, or a contract. Scope and fees belong in a separate written agreement when both sides are ready.",
          "If several processes compete for attention, rank them by clarity of ownership and frequency, not by how exciting the AI story sounds. Clear ownership predicts a cleaner pilot.",
          "Share the current checklist or SOP if one exists. Automation that ignores the document people already use will fight the organization instead of helping it.",
        ],
      },
      {
        heading: "What this article does not claim",
        paragraphs: [
          "This page does not publish client names, cycle-time reductions, or cost savings. Those numbers belong only in permissioned reporting after a real process has been measured.",
          "It also does not claim that every business process should use AI. Many processes need clearer ownership and better hand-offs before a model adds value.",
          "Use the article as a planning checklist. Use a written agreement for anything that commits budget, access, or delivery dates.",
        ],
      },
    ],
  },
  {
    slug: "uae-zatca-e-invoicing-erp-deadlines",
    title: "UAE and Saudi e-invoicing: the 2027 deadlines your ERP has to meet",
    seoTitle: "UAE & ZATCA E-Invoicing Deadlines | QNVO Technologies",
    description:
      "UAE e-invoicing goes live 1 January 2027 and ZATCA Wave 25 integration is due 1 February 2027. What your ERP must do before both deadlines.",
    focusKeyword: "UAE and Saudi e-invoicing deadlines",
    publishedAt: "2026-12-08",
    draft: false,
    relatedServiceSlug: "erp-solutions",
    relatedServiceLabel: "ERP solutions",
    sections: [
      {
        heading: "Two deadlines, thirty-one days apart",
        paragraphs: [
          "From 1 January 2027, large businesses in the UAE must issue e-invoices. Thirty-one days later, on 1 February 2027, the next wave of Saudi businesses must have their invoicing systems integrated with ZATCA's Fatoora platform. Two countries, two deadlines, one quarter — and the same change behind both: an invoice stops being a document you send and becomes structured data.",
          "If your ERP issues invoices to customers in the UAE or Saudi Arabia, these dates are now project dates, not news items. The work sits in the system: formats, provider appointments, onboarding, and testing.",
        ],
      },
      {
        heading: "The UAE deadline: who it catches and when",
        paragraphs: [
          "Businesses with annual revenue of AED 50 million or more go first. They had to appoint an Accredited Service Provider (ASP) by 30 October 2026 — that date has already passed — and must issue e-invoices from 1 January 2027. If you are in that group without a provider yet, you are already late on the first step.",
          "Businesses below AED 50 million follow next: appoint an ASP by 31 March 2027 and go live by 1 July 2027. Government entities go live on 1 October 2027. The mandate covers business-to-business and business-to-government transactions, whether or not the business is VAT-registered. Business-to-consumer sales are excluded for now.",
          "An e-invoice in the UAE is structured invoice data, reported to the Federal Tax Authority (FTA). A PDF emailed to a customer is not an e-invoice — neither is a Word file, an image, a scan, or an email. The invoice must be a PINT AE document, structured XML built to the UAE's Peppol specification, exchanged over the Peppol network through an Accredited Service Provider, which validates it, sends it to your customer's provider, and reports the tax data to the FTA in near real time. There is no government portal and no direct connection to the FTA. Invoices and credit notes must be issued within 14 days of the transaction, and a system failure must be notified to the FTA within two business days.",
        ],
      },
      {
        heading: "ZATCA Wave 25: the net now reaches smaller businesses",
        paragraphs: [
          "Saudi e-invoicing runs in phases. Phase 1 (Generation), in force since 4 December 2021, requires a compliant solution with the required fields, including a QR code, and bans handwritten and spreadsheet-made invoices. Phase 2 (Integration) rolls out in waves set by VAT-subject revenue.",
          "On 24 July 2026, ZATCA announced Wave 25: every taxpayer whose revenue subject to VAT exceeded SAR 187,500 in 2022, 2023, 2024 or 2025 must integrate with the Fatoora platform by no later than 1 February 2027. ZATCA notifies the targeted taxpayers directly, at least six months ahead — check your own notification, because the date in it is the one that binds you. Any single year counts: a business that crossed SAR 187,500 in 2022 and fell below it afterwards is still in Wave 25.",
          "Wave 24 covered revenue above SAR 375,000; Wave 25 halves that figure, reaching businesses averaging about SAR 15,625 a month in taxable sales.",
          "Phase 2 adds a prescribed invoice format, security elements, and live integration with Fatoora. Invoices go out as XML (or PDF/A-3 with the XML embedded), each carrying a UUID, a hash of the previous invoice, and a cryptographic stamp issued by ZATCA. Every device issuing invoices under your VAT number must be onboarded, and the QR code is required on all invoices.",
          "Standard tax invoices, mainly business-to-business, go through clearance: ZATCA validates the invoice in real time and returns it stamped before it reaches the buyer. Simplified invoices, mainly to consumers — or to a business customer below SAR 1,000 — reach the customer at once and must be reported within 24 hours. An invoice that fails clearance never reaches the buyer.",
        ],
      },
      {
        heading: "What your ERP must do before the deadlines",
        paragraphs: [
          "Start with scope. Work out which phase or wave catches you: the UAE revenue test and the ZATCA notification, not this year's run rate.",
          "For the UAE, appoint an Accredited Service Provider if you have not already, and confirm your Peppol endpoint — the electronic address your customers' providers use to reach you. For Saudi Arabia, onboard every solution and device issuing invoices under your VAT number to Fatoora, and confirm the cryptographic stamp is in place. Confirm your ERP outputs the required format for each country: PINT AE XML for the UAE, and ZATCA's XML with UUID, hash chaining, and QR code for Saudi Arabia. An ERP serving both markets needs two configurations, not one — the UAE format carries no QR code.",
          "Clean your master data before you test anything. Buyer VAT numbers and addresses feed straight into the invoice XML, so a wrong VAT number is now a failed invoice, not a typo on a printout. Test every invoice type — standard, simplified, credit note, debit note — and confirm the clearance and reporting responses. And plan for failure: know how you will notify the FTA within two business days if the UAE system goes down, and how your Saudi setup behaves offline.",
          "Corrections go through credit and debit notes in the same flow as the original invoice — a posted invoice is never edited in place. And if you issue no more than 1,000 invoices a year, ZATCA offers its own issuing portal for taxpayers with no e-invoicing system; it covers issuing, not the rest of your billing.",
        ],
      },
      {
        heading: "What happens if you miss it",
        paragraphs: [
          "In the UAE, Cabinet Decision 173 of 2026 sets the penalty for failing to implement e-invoicing at AED 5,000 at first, then AED 5,000 a month, capped at AED 50,000 in any 12 consecutive months, with the clock running from your go-live date. In Saudi Arabia, ZATCA's published violations schedule starts the fine for failing to issue electronic invoices at SAR 5,000, and for deleting or amending an e-invoice after issuance at SAR 10,000.",
          "The operational consequence lands before any fine. In Saudi Arabia, an invoice that fails clearance cannot be sent to the buyer, so a broken integration stops billing on the day. In the UAE, an invoice that never passes through an accredited provider is not one your customer can process.",
        ],
      },
      {
        heading: "What to check in your ERP this week",
        paragraphs: [
          "Check which UAE phase and which ZATCA wave applies to you, and whether the notification or appointment behind it is done. Check whether your ERP produces PINT AE XML for the UAE and ZATCA-compliant XML with UUID, hash, and QR code for Saudi Arabia. Check that every device issuing invoices under your VAT number is onboarded to Fatoora, and that your UAE provider appointment is in place. Check that buyer VAT numbers in your master data are correct. Run one standard invoice and one credit note end to end through each flow, and confirm the responses. If any check fails, that is the work for this week — the deadlines will not move to fit it.",
        ],
      },
      {
        heading: "How to start",
        paragraphs: [
          "If you want a second pair of eyes on the ERP side — the format, the integration, or the checklist above — email info@qnvotech.com, or send your website URL through the free website audit at qnvotech.com/free-website-audit/ and mention e-invoicing.",
          "This article is general information about the two mandates, not tax advice. Rules change, and your own notification from ZATCA or the UAE Federal Tax Authority is the document that binds you — confirm your obligations with your tax advisor and the official FTA and ZATCA pages before acting.",
        ],
      },
    ],
  },
];

export function insightsNewestFirst(): Insight[] {
  return [...insights].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function publishedInsights(): Insight[] {
  return insightsNewestFirst().filter((item) => !item.draft);
}

export function getInsight(slug: string): Insight | undefined {
  return insights.find((item) => item.slug === slug);
}

export function insightForService(serviceSlug: string): Insight | undefined {
  return insightsForService(serviceSlug)[0];
}

/** Package §5 further-reading map: AI automation also links the AI agent article. */
const extraInsightSlugsByService: Record<string, string[]> = {
  "ai-automation": ["ai-agent-development-company"],
};

export function insightsForService(serviceSlug: string): Insight[] {
  const primary = publishedInsights().filter((item) => item.relatedServiceSlug === serviceSlug);
  const extras = (extraInsightSlugsByService[serviceSlug] ?? [])
    .map((slug) => getInsight(slug))
    .filter((item): item is Insight => item !== undefined && !item.draft);
  const seen = new Set<string>();
  return [...primary, ...extras].filter((item) => {
    if (seen.has(item.slug)) return false;
    seen.add(item.slug);
    return true;
  });
}

function countWords(value: string): number {
  const trimmed = value.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

export function insightWordCount(article: Insight): number {
  const introWords = (article.intro ?? []).reduce((sum, paragraph) => sum + countWords(paragraph), 0);
  const introBulletWords = (article.introBullets ?? []).reduce((sum, item) => sum + countWords(item), 0);
  const faqWords = (article.faqs ?? []).reduce(
    (sum, item) => sum + countWords(item.question) + countWords(item.answer),
    0,
  );
  function sectionWordCount(section: InsightSection): number {
    const headingWords = countWords(section.heading);
    const bodyWords = (section.paragraphs ?? []).reduce((sum, paragraph) => sum + countWords(paragraph), 0);
    const bulletWords = (section.bullets ?? []).reduce((sum, item) => sum + countWords(item), 0);
    const numberedWords = (section.numbered ?? []).reduce((sum, item) => sum + countWords(item), 0);
    const tableWords = section.table
      ? [...section.table.headers, ...section.table.rows.flat()].reduce((sum, cell) => sum + countWords(cell), 0)
      : 0;
    return headingWords + bodyWords + bulletWords + numberedWords + tableWords;
  }

  const sectionWords = article.sections.reduce((total, section) => total + sectionWordCount(section), 0);
  const outroWords = article.outro ? sectionWordCount(article.outro) : 0;
  return countWords(article.title) + introWords + introBulletWords + sectionWords + faqWords + outroWords;
}

export function insightReadingMinutes(article: Insight): number {
  return Math.max(1, Math.round(insightWordCount(article) / 200));
}

export function formatInsightDate(value: string): string {
  const date = new Date(`${value}T00:00:00.000Z`);
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(date);
}
