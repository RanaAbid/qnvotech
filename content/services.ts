import type { Service } from "@/lib/data";
import { extendedServiceCatalog } from "@/content/services-extended";

const coreServiceCatalog: Service[] = [
  {
    slug: "enterprise-software-development",
    title: "Enterprise software",
    card: "Custom enterprise software development for defined workflows, portals and integrations with systems you already run.",
    seoTitle: "Enterprise Software Development Company | QNVO Technologies",
    description:
      "Custom enterprise software for internal tools, portals and integrations. QNVO Technologies — worldwide; fees agreed in writing.",
    h1: "Enterprise Software Development Company",
    summary:
      "Enterprise software development at QNVO Technologies means designing and building custom systems for a defined business workflow, such as an internal tool, a portal or a connection to software you already run. It is for teams that can describe who will use the system, what data it must hold and which existing products it must respect. Contact QNVO Technologies to discuss requirements. Starting at $50. Final fees and timelines are set in a project agreement. This page describes the shape of the work. It is not a fixed package or a product license.",
    problem:
      "Teams often run critical work across spreadsheets, email threads and systems that were never designed to share a process. People re-enter the same data, approvals get lost in inboxes, and nobody can see the status of a request without asking around. Reporting then depends on whoever last updated a file. Buying another generic product can leave the same gaps if the workflow itself was never written down — screens multiply while the hand-offs stay informal. A website mockup alone is also not enough: without permissions, exception paths and a clear owner for each system of record, software becomes another place where work stalls. The problem this service addresses is a defined process that needs software shaped around the users, the data and the systems you already run. The conversation starts with that process. It does not start with a catalogue of features, a percentage of efficiency or a timeline invented for marketing. Scope, fees and cutover remain written commitments, not assumptions from this page. When the product itself is sold as a multi-tenant subscription, see [SaaS development](/services/saas-development/) instead of treating it as a single-organization internal tool.",
    audience:
      "Operations, product and technology leads who need software shaped around a process they can describe in plain language. A useful first conversation names the users, the data involved, the systems that must connect and who will administer the result after handover. Finance, operations and IT sponsors can join when access, environments or compliance constraints matter. A finished specification is not required before that conversation. An engagement is a poor fit when nobody owns the process, when access to required systems cannot be authorized, or when the ask is an open-ended “build something modern” without users or outcomes.",
    deliverables: [
      "A written outline of the problem, users, permissions, non-goals and constraints for the first release",
      "An implementation plan tied to an agreed scope, environments and review checkpoints",
      "The application, portal or integration described in that scope — not an implied second product",
      "Interface notes for systems you authorize, including error handling and identifier expectations",
      "Handover notes the agreement calls for, such as access, environments, repositories and what was built",
      "A short operating note for the roles that will use or administer the system day to day",
      "A change log of material decisions so later enhancements do not rewrite history by accident",
    ],
    approach: [
      "Confirm the workflow in plain language before proposing screens, stacks or integrations",
      "Identify the data, permissions and existing systems the work depends on, including least privilege",
      "Separate must-have paths for the first release from later enhancements that need their own note",
      "Build in the review steps named in the agreement rather than on an assumed calendar",
      "Hand over only what the agreement includes — access, notes and operating guidance as scoped",
    ],
    process: [
      "Capture who starts the process, who approves each step, what “done” means and where exceptions land.",
      "List systems of record and whether access will be read-only, write or both, with an owner for each.",
      "Agree non-goals for the first release so silent expansion is harder to treat as free work.",
      "Confirm environments, credentials handling and who can approve production changes.",
      "Implement in reviewable increments against the written scope, with demos at the checkpoints named.",
      "Retest the happy path and at least one exception path before treating handover as complete.",
      "Transfer access, notes and the items named in the agreement — nothing more by implication.",
    ],
    technologies: [
      "TypeScript for application logic when a custom web application is in scope",
      "Next.js and React for server-rendered business interfaces when that stack fits the agreement",
      "Tailwind CSS for maintainable UI styling when included in the build",
      "HTTP APIs, webhooks or file exports you authorize for integrations with existing systems",
      "Environment-based configuration so secrets stay out of source, tickets and chat threads",
      "Structured logging and audit-friendly event notes when the agreement requires an operational trail",
    ],
    faqs: [
      {
        question: "Do you sell a ready-made enterprise product?",
        answer:
          "This page describes custom development and integration. QNVO Technologies does not publish a packaged product or a license here. Starting at $50. Final fees are set in the written scope. If a third-party product is part of the work, that choice is made with you and written into the scope. The Work page presents BMS and CSM as platform case studies; those are not sold as unnamed white-label packages on this service page.",
      },
      {
        question: "Can you work with the systems we already use?",
        answer:
          "Often, when those systems provide access such as an API, an export or a supported integration and you can authorize it. Access limits, rate limits and unsupported endpoints are raised during scoping rather than assumed away. If a system cannot be connected safely, the honest outcome may be a manual bridge, a narrower first release or a decision not to proceed until access exists.",
      },
      {
        question: "Do we need a finished specification before talking?",
        answer:
          "No. A conversation can start with users, data and the systems involved. A written scope still comes before build work is treated as agreed. Early notes from discovery are not a substitute for that agreement.",
      },
      {
        question: "What happens when requirements change mid-project?",
        answer:
          "Change is normal. Material changes should update the written agreement or an attached change note, including any effect on timeline and fees. Unspoken expansion is not an agreed deliverable. Small clarifications inside an existing acceptance path can stay inside the original scope when both sides agree they do not change the boundary.",
      },
      {
        question: "Will you host and support the system forever?",
        answer:
          "Hosting and ongoing support are separate from the first build unless the agreement says otherwise. Handover can include the access and notes named in scope so your team can operate what was delivered. A later support retainer, if any, is its own written engagement.",
      },
      {
        question: "Do you publish prices or typical project lengths here?",
        answer:
          "Starting at $50. Final fees and timelines depend on access, complexity and the written scope. A project quote belongs in the agreement.",
      },
    ],
    related: ["web-development", "erp-solutions", "saas-development", "ai-security-agents"],
    icon: "/icons/icon-enterprise-software.svg",
  },
  {
    slug: "ai-agent-development",
    title: "AI agent development",
    card: "AI agent development company services for bounded tasks — including voice and calling agents — with approved data and human review.",
    seoTitle: "AI Agent Pricing and Development | QNVO Technologies",
    metaDescription:
      "How much does an AI agent cost at QNVO? AI agent pricing is Discovery $50, Build $200, Operate $100/mo. Bounded tasks, approved data and human review.",
    description:
      "AI agent pricing and development for bounded tasks, voice agents and human review. Discovery $50 / Build $200 / Operate $100/mo. No accuracy guarantees.",
    h1: "AI Agent Pricing and AI Agent Development",
    summary:
      "AI agent development company services at QNVO Technologies mean software that can carry out a bounded task using instructions, approved data and tools you allow, then return a result a person can check — including text workflows and, when scoped, AI calling or voice agents that follow a scripted job with a clear hand-off to a human. It is for teams with a repeatable task, known inputs and a clear definition of done. Published pricing: Discovery $50, Build $200, Operate $100/month. QNVO Technologies does not claim an agent that runs a business on its own, does not guarantee accuracy and does not publish a required model vendor on this website. Fees and timelines belong in a written agreement after the task boundary is clear.",
    problem:
      "Organizations try AI agents when people spend time on repeatable work that still needs judgment at the end: drafting from approved sources, preparing a queue item, classifying a request, gathering facts before a human decides, or handling routine inbound calls with a scripted outcome. The risk is an unbounded agent with too much access and no review step. Wrong answers then look like finished work, especially when the agent can write to production systems, invent sources it was never given, or speak to a customer without an escape path to a person. Tool sprawl makes this worse: chat interfaces, tickets, voice channels and documents all become places where an incomplete answer can be copied forward. This AI agent development company engagement focuses on a bounded task, an allow-list of data and tools, sample evaluation cases and a person who reviews the result before it is used. Voice and calling agents follow the same rule: a defined job, approved knowledge, and a human hand-off when the call leaves the script. Model choice, if any, comes after that boundary is written — not before.",
    audience:
      "Teams that can point to a task with known inputs, allowed sources and a person who reviews the output before it affects customers, money or compliance records — including operations, support, sales follow-up, internal research and industry workflows in trading, professional services, ecommerce support and similar settings. Product, operations and risk owners should name what “good enough to try” means and what must never happen. An agent is a poor fit when the task is undefined, when nobody owns review, when write access or live calls are demanded on day one without a rollback plan, or when a wrong answer would be acted on with no human checkpoint.",
    deliverables: [
      "A written description of the task, inputs, limits, failure modes and review step",
      "An allow-list of data sources and tools the agent may use, plus explicit non-goals",
      "When in scope: voice or AI calling agent design — scripted job, escalation path and recording/consent notes you require",
      "An agent design that stays inside those limits, including least-privilege access notes",
      "An implementation of that design, if you agree a build scope after the boundary is clear",
      "Notes on how a person checks the result before it is used in a live process",
      "A simple failure path when a tool times out, a source is missing, a call fails or the answer is incomplete",
      "Sample evaluation cases used to judge readiness for a wider trial",
    ],
    approach: [
      "Define the task and the definition of done before choosing a model, vendor or orchestration tool",
      "List the data and actions the agent may use, and what it must not do under any prompt",
      "Keep a human checkpoint where the outcome matters to customers, money or compliance — including live call escalation for voice agents",
      "Treat evaluation cases and failure paths as part of the scope, not an afterthought",
      "Prefer read-only or draft outputs until review and rollback are agreed in writing",
      "Scope voice and calling agents as bounded scripts with approved knowledge — not open-ended conversation without an owner",
    ],
    contentSections: [
      {
        id: "ai-agent-pricing",
        heading: "How much does an AI agent cost at QNVO?",
        paragraphs: [
          "AI agent pricing at QNVO is published so you can budget before a call. How much an AI agent costs here starts with Discovery, then Build if the written scope is a fit, then Operate if you want ongoing updates. These are starter prices for a bounded workflow with human review — not a market average and not a quote for an unsupervised multi-agent programme.",
          "For published 2026 market ranges and cost drivers, read [how much an AI agent costs](/insights/ai-agent-development-cost/). Compare the same tiers on [pricing](/pricing/).",
        ],
        table: {
          headers: ["QNVO tier", "Published price", "What you get"],
          rows: [
            ["Discovery", "$50", "Written scope, data and tool boundaries, review checkpoints, and an honest fit check"],
            ["Build", "$200", "Agreed agent flows in staging, named tool wiring, and logging for review handoff"],
            ["Operate", "$100/month", "In-scope prompt and tool updates, monitoring of agreed failure cases, and a monthly summary"],
          ],
        },
      },
      {
        id: "ai-calling-voice-agents",
        heading: "AI Calling & Voice Agents",
        paragraphs: [
          "When the written scope includes voice, an AI calling or voice agent follows the same bounded-task rules as a text agent: a defined job, approved knowledge, and a clear hand-off to a person when the call leaves the script. It is not an open-ended autonomous caller, and this page does not guarantee call outcomes, conversion rates or accuracy.",
          "Typical use cases we discuss include routine inbound questions with a scripted answer path, appointment or callback scheduling within rules you set, and outbound follow-ups that stay inside a short approved script. Support, sales follow-up and operations teams often own these jobs — only when inputs, escalation and review are clear.",
          "Human handoff is part of the design: when the caller’s request is outside the script, when consent or recording rules require a person, or when a wrong answer would affect money or compliance, the agent escalates rather than improvising. Published AI agent tiers (Discovery $50, Build $200, Operate $100/month) are on /pricing/; final fees follow the written scope.",
        ],
        bullets: [
          "Scripted inbound or outbound jobs with approved knowledge only",
          "Escalation to a human when the call leaves the bounded path",
          "Consent, recording and channel rules named in the agreement before go-live",
        ],
      },
    ],
    process: [
      "Write the job in plain language: trigger, inputs, allowed tools, channel (text, ticket, or voice), non-goals and review owner.",
      "Confirm which systems may be read or updated, starting with the least privilege needed.",
      "Agree sample tasks — and sample call scripts when voice is in scope — used to judge readiness for a wider trial.",
      "Document how prompts, tools and sources will be versioned so changes are reviewable.",
      "Build only after the task boundary and review step are written down (Discovery $50 when that is the first paid step).",
      "Run the sample set, capture misses, and decide whether to widen, narrow or stop (Build $200 when implementation is agreed).",
      "Hand over configuration ownership, Operate $100/month when ongoing monitoring is scoped, and a way to disable the agent if something goes wrong.",
    ],
    technologies: [
      "Task and policy definitions owned by your team, stored outside opaque chat history when possible",
      "Approved data sources and tools reached only through access you authorize",
      "Voice or calling channels only when the agreement names the provider, consent and escalation path",
      "Human review states in a UI or ticket workflow when included in scope",
      "Logging of tool calls and review decisions when the agreement requires an audit trail",
      "Application interfaces built with TypeScript and Next.js when a custom review UI is in scope",
      "Environment-based secrets for any model or tool credentials — never pasted into tickets",
    ],
    faqs: [
      {
        question: "Will the agent make business decisions for us?",
        answer:
          "No. The service is scoped as software that prepares or carries out a defined task and returns something a person can review. Authority to act stays with your organization unless a separate agreement says otherwise. Marketing language about “autonomous AI” is not part of this engagement.",
      },
      {
        question: "Do you build AI calling or voice agents?",
        answer:
          "Yes, when the written scope names a bounded calling job, approved knowledge, consent or recording rules you require, and a human escalation path. Voice agents are not sold as open-ended autonomous callers on this page.",
      },
      {
        question: "How much does an AI agent cost?",
        answer:
          "At QNVO, published AI agent pricing is Discovery $50, Build $200, and Operate $100/month. Final fees follow the written scope. For 2026 market ranges and the cost of an AI agent beyond the starter tiers, read [how much an AI agent costs](/insights/ai-agent-development-cost/) and compare tiers on [pricing](/pricing/).",
      },
      {
        question: "What is AI agent pricing at QNVO?",
        answer:
          "AI agent pricing is Discovery $50 for a written scope, Build $200 for an agreed bounded agent, and Operate $100/month when ongoing monitoring is scoped. These are founding-stage starter prices, not a guarantee that every workflow fits those tiers.",
      },
      {
        question: "What does AI agent development cost at QNVO?",
        answer:
          "Published tiers are Discovery $50, Build $200, and Operate $100/month. Final fees follow the written scope. For market context and cost drivers, read [how much an AI agent costs](/insights/ai-agent-development-cost/) and compare tiers on Pricing.",
      },
      {
        question: "Do you guarantee accuracy?",
        answer:
          "No. Model output can be wrong or incomplete. The engagement is about the task design, the allowed data and the review step. It is not a promise of accuracy, savings, uptime or a particular model.",
      },
      {
        question: "Which AI model do you require?",
        answer:
          "This website does not mandate a model vendor or orchestration product. Model choice belongs in the written scope after the task, data limits and review step are clear.",
      },
      {
        question: "Can the agent write to production systems on day one?",
        answer:
          "Write access should wait until the review path and rollback plan are agreed. Early trials often stay read-only or produce drafts for a person to apply. Live calls without an escalation path are out of line with how this service is described.",
      },
      {
        question: "Is this the same as AI automation?",
        answer:
          "Related, not identical. An AI agent engagement centers on a bounded task with a reviewable result. AI automation centers on connecting documented process steps and system hand-offs. A project can include both only when the scope says so.",
      },
      {
        question: "Will you train a private model on our confidential data by default?",
        answer:
          "No default training claim is made on this page. Any use of your data with a model provider must be written into the agreement after you authorize it. Secrets and customer data stay out of tickets and chat threads.",
      },
    ],
    related: ["ai-security-agents", "ai-automation", "enterprise-software-development"],
    icon: "/icons/icon-ai-agents.svg",
    pricingLineId: "ai-agents",
  },
  {
    slug: "ai-security-agents",
    title: "AI security agents",
    card: "AI security agents that triage alerts, draft investigation notes and prepare compliance evidence — then wait for a person to review.",
    seoTitle: "AI Security Agents for Business | QNVO Technologies",
    metaDescription:
      "AI security agents for SMBs: alert triage, investigation drafts and compliance evidence, with human review. Discovery from $50.",
    description:
      "AI security agents for bounded alert triage, investigation summaries and compliance evidence drafting, with human review before any action. QNVO Technologies — worldwide.",
    h1: "AI Security Agent Services",
    summary:
      "AI security agent services at QNVO Technologies mean software that carries out a bounded security-support job — alert triage, investigation summaries, compliance evidence drafts, control-gap checks and handover notes — using tools and data you approve, then returns a draft a person must review. The agent never acts on systems, never closes alerts alone and never changes settings. Published AI tiers: Discovery $50, Build $200, Operate $100/month. This is not an autonomous SOC, not a breach guarantee and not 24/7 incident response.",
    problem:
      "Security and operations teams often face more alerts than they can read, while a full analyst bench stays out of reach and audit evidence is still assembled by hand. The risk is treating an unbounded agent as a substitute for judgment: closing alerts, changing settings or writing into production without a review step. This service addresses a narrower problem — preparing a first-pass draft from approved sources so a named person can decide what happens next. For published AI security cost — Discovery $50, Agent Build $200, Operate $100/mo — see the [AI security cost](/insights/ai-security-cost/) guide.",
    audience:
      "Small and mid-size organizations that already have approved tools, a repeatable review job and a person who owns the outcome. A poor fit when the ask is an autonomous SOC, a breach guarantee, 24/7 incident response, or write access with no rollback path.",
    deliverables: [
      "A written description of the bounded jobs, approved tools, review owner and non-goals",
      "Alert-triage drafts that rank and summarize — without closing alerts",
      "Threat investigation summaries for a person to accept, edit or discard",
      "Compliance evidence drafts assembled only from sources you authorize",
      "Control-gap notes that flag missing items without changing configurations",
      "Handover notes covering review, disable steps and staging ownership",
    ],
    approach: [
      "Define the bounded jobs and the human review step before choosing tools or a model",
      "Allow only approved tools and data, with access limited to the written scope",
      "Keep every output as a draft or summary — no autonomous action on systems",
      "Start with Discovery $50 and stop if the written scope does not make sense",
      "Build in staging, then Operate $100/month only under a written continue agreement",
    ],
    process: [
      "Name the jobs, inputs, review owner and what the agent must never do.",
      "List approved tools and data, starting with the least privilege needed.",
      "Write the Discovery scope ($50), including a stop if the job does not make sense.",
      "Build the agreed drafts and review hand-off in staging ($200 when a build is agreed).",
      "Hand over notes, access and a way to disable the agent.",
      "Continue with Operate $100/month only when a further written agreement says so.",
    ],
    technologies: [
      "Approved security, identity, ticketing or documentation tools you authorize",
      "Read-only or draft outputs until a person accepts the result",
      "Human review states in a queue, ticket or document the agreement names",
      "Logging of drafts and review decisions when the scope requires an audit trail",
      "Environment-based secrets — never pasted into tickets or chat threads",
    ],
    faqs: [
      {
        question: "Does this replace our security team?",
        answer:
          "No. The agent prepares drafts and summaries for a person to review. It does not replace analysts, owners or decision-makers, and it is not an autonomous SOC.",
      },
      {
        question: "What happens if the agent is wrong?",
        answer:
          "A wrong draft is expected to be possible. The reviewer accepts, edits or discards it. The agent does not close alerts, change settings or act on systems, so a bad summary should not become a live change by itself.",
      },
      {
        question: "What data can the agent see?",
        answer:
          "Only the tools and data named in the written scope and authorized by you. Access stays limited to that scope. Secrets and unrelated customer records stay out of tickets and chat threads.",
      },
      {
        question: "Can this help with an audit?",
        answer:
          "It can draft evidence packs and flag missing control notes from sources you approve. It does not guarantee an audit outcome, a certification or legal compliance. A person still owns what is submitted.",
      },
      {
        question: "How is this different from Website Security Optimization?",
        answer:
          "Website Security Optimization is an authorized review of a website’s headers, forms, dependencies and page weight. AI security agents draft alert, investigation and evidence work for human review. A project can include both only when the scope says so.",
      },
      {
        question: "What does it cost?",
        answer:
          "Published AI tiers are Discovery $50, Build $200, and Operate $100/month. Discovery comes first. If the written scope does not make sense, work can stop there. Final fees follow the agreement.",
      },
    ],
    related: ["ai-agent-development", "website-security-optimization", "enterprise-software-development"],
    icon: "/icons/icon-ai-security-agents.svg",
    pricingLineId: "ai-agents",
  },
  {
    slug: "ai-automation",
    title: "AI automation",
    card: "AI business process automation that connects documented steps so routine hand-offs need less manual copying between systems.",
    seoTitle: "AI Business Process Automation Services | QNVO Technologies",
    description:
      "AI automation for documented workflows and system hand-offs. QNVO Technologies connects steps you authorize — no savings guarantees.",
    h1: "AI Business Process Automation Services",
    summary:
      "AI automation means connecting a documented process so routine steps need less manual copying between systems. It is for teams that can describe the steps, the exceptions and who remains responsible for the result. Contact QNVO Technologies with the process you want to review. We do not promise a percentage of time or cost saved, do not mandate a single automation product on this website and do not treat an undocumented process as ready to automate. Scope and fees belong in a written agreement.",
    problem:
      "Many processes stall between tools: a form in one product, a ticket in another, and a spreadsheet that still reconciles both. People copy fields by hand, miss exceptions and cannot see where an item stopped. Status meetings replace a shared identifier. Adding AI without a written process usually spreads that confusion — an assistive step drafts text into the wrong queue or updates the wrong record because the hand-off was never defined. Vendors then get blamed for “automation” that was really an undocumented workflow. This service starts from documented steps, clear owners and hand-offs that can fail safely. Assistive AI belongs only where acceptance criteria are written. The goal is fewer fragile copies between systems you authorize, not a public claim of hours saved or a required tool logo on this page.",
    audience:
      "Operations teams with a process that is already written down, including what happens when a step fails and who owns each system involved. Process owners, system administrators and the people who still approve high-impact outcomes should be available during discovery. Automation of an unclear process usually spreads the confusion rather than removing it. The service is a poor fit when nobody can name exception owners, when API or export access cannot be granted, or when every step is expected to become fully automatic on day one without a risk discussion.",
    deliverables: [
      "A map of the current steps, exceptions, shared identifiers and responsible roles",
      "A proposal for which steps can be assisted, connected or left manual — with reasons",
      "Payload and identifier notes for each system hand-off in scope",
      "The automation described in an agreed scope, including pause and rollback expectations",
      "An exception path for items that cannot complete automatically",
      "A short operating note for the people who still own the outcome",
      "A pilot checklist covering happy-path and one common exception before volume expands",
    ],
    approach: [
      "Start from the process you run today, including exceptions and informal workarounds",
      "Separate steps a person must still approve from steps that can move automatically",
      "Connect systems only where access, identifiers and error handling are clear",
      "Place assistive AI only behind written acceptance criteria, not as decoration",
      "Leave room in the scope to pause or stop a step that behaves unexpectedly",
    ],
    process: [
      "Write the process as it runs today, not as people wish it ran, including shadow spreadsheets.",
      "Mark each step as manual, assistive AI or automatic hand-off, with an owner for each.",
      "Define shared identifiers so records stay aligned across systems when something retries.",
      "Agree who owns each system’s side of an integration change and how secrets are stored.",
      "Pilot the happy path and one common exception before expanding volume.",
      "Document how to pause or roll back a step that misbehaves, including who can disable it.",
      "Only then consider widening to additional queues, markets or system writes.",
    ],
    technologies: [
      "Documented process maps and exception queues owned by your team",
      "Integrations through APIs, webhooks or exports you authorize",
      "Assistive AI steps only where acceptance criteria are written into the scope",
      "Application or admin interfaces in TypeScript and Next.js when a custom control surface is in scope",
      "Environment configuration for credentials, never secrets in tickets or chat",
      "Operational logs for hand-offs when the agreement requires a trace of what moved",
    ],
    faqs: [
      {
        question: "Is automation the same as an AI agent?",
        answer:
          "They overlap, and they are not the same engagement. Automation here means connecting documented steps and system hand-offs. An AI agent engagement is for a bounded task with a reviewable result. A project can include both only when the scope says so.",
      },
      {
        question: "Which automation product do you require?",
        answer:
          "None is mandated on this website. Tool choice depends on the systems you already use and the access you can grant. The choice belongs in the written scope. Naming a preferred vendor or reseller claim here would require owner confirmation and is not invented on this page.",
      },
      {
        question: "Do you guarantee time or cost savings?",
        answer:
          "No. This page does not publish savings percentages, headcount claims or ROI models. Any measured result belongs only in permissioned reporting after a real process has been observed under an agreement that allows that measurement.",
      },
      {
        question: "What if our process is not written down yet?",
        answer:
          "Then discovery should start with documenting steps and owners. Automating an undocumented process usually creates more cleanup than relief. That documentation work can be part of an early engagement when the agreement says so; it is not skipped by adding AI labels to the conversation.",
      },
      {
        question: "Can every step be fully automatic?",
        answer:
          "Usually not. Approvals, exceptions and high-impact writes should keep a human checkpoint unless a separate risk discussion and agreement say otherwise. Fully automatic paths without an owner for failures are outside how this service is described.",
      },
      {
        question: "Will you reverse-engineer systems we cannot authorize?",
        answer:
          "No. Integrations stay within access you can grant through supported APIs, webhooks, exports or other channels you authorize. Unsupported scraping or credential sharing outside your policies is out of scope.",
      },
    ],
    related: ["ai-agent-development", "erp-solutions"],
    icon: "/icons/icon-ai-automation.svg",
  },
  {
    slug: "erp-solutions",
    title: "Custom ERP development services",
    card: "Custom ERP development services for finance, inventory or operations — configuration, integration and scoped custom work.",
    seoTitle: "ERP System Development Cost & Custom ERP | QNVO Technologies",
    metaDescription:
      "ERP system development cost at QNVO starts at $80. Custom ERP for finance, inventory and operations. ERP as a Product $200, Custom ERP Solutions $500, maintenance $100/mo.",
    description:
      "ERP system development cost starts at $80. Custom ERP development services for finance, inventory and operations. QNVO configures, integrates or custom-scopes the ERP you use or choose.",
    h1: "ERP System Development Cost and Custom ERP Services",
    summary:
      "Custom ERP development services at QNVO Technologies mean discussion, configuration and integration of enterprise resource planning workflows — finance, inventory, orders, warehouse or operations — in the ERP you use or choose. Integration is secondary to a clear process fit. Industries we commonly discuss include trading, distribution, manufacturing-style operations and professional services teams that can describe approvals, locations and master data. Published engagement models: ERP as a Service from $80, ERP as a Product from $200, and Custom ERP Solutions from $500, plus maintenance at $100/month. Final price depends on modules and scope agreed in writing. We do not claim a vendor partnership on this website. This page is how to hire QNVO; the planning guide lives at custom ERP development on Insights.",
    pricingLineId: "erp-solutions",
    problem:
      "Finance, inventory and operations teams often need the ERP to match how work actually runs: approvals, locations, item data, costing and hand-offs to other systems. Out-of-the-box screens can force workarounds that create bad data — duplicate items, informal approvals outside the system or reports that nobody trusts. Spreadsheets then become the real system of record. A full rebuild is not always the answer; unsupported custom forks can also make upgrades painful. Reporting requests sometimes get solved by changing core transactions when a cleaner reporting path would have been enough. Custom ERP development services here focus on the process first, then configuration and integration in the ERP you use or choose — without claiming a reseller relationship or a single required product. Cutover dates stay contingent on data readiness and access. For build-versus-buy planning before you hire, read the [custom ERP development guide](/insights/custom-erp-software-development/) and [ERP system development cost](/insights/erp-cost/).",
    audience:
      "Finance, operations and IT leads who can describe the process they need the ERP to support and who can grant access to the product they use or plan to use — across trading, distribution, manufacturing-style operations, project-based firms and similar industries with clear modules in mind (finance, inventory, orders, warehouse, reporting). Controllers, warehouse or project leads and administrators who will live with the configuration after go-live should be reachable during discovery. The service is a poor fit when no product is licensed or choosable, when master data has no owner, or when every historical transaction is assumed to migrate without a written rule set.",
    deliverables: [
      "A process summary tied to the ERP areas and modules actually in scope (finance, inventory, orders, warehouse, reporting as agreed)",
      "An engagement model choice in writing: Service, Product, or Custom — with what is out of scope",
      "A configuration or integration plan for the product you select, including environments",
      "Confirmed license constraints, roles and access limits before build work",
      "The agreed configuration, import, integration or custom module work — not an implied full-suite rollout",
      "Handover notes for the administrators you name, including what changed and why",
      "A cutover checklist when data movement is part of the scope, with rollback notes where agreed",
      "A written split between go-live hypercare, support/maintenance, and later enhancements",
    ],
    approach: [
      "Start with the business process, then the product screens, master data and reports",
      "Confirm license, environment and access limits before build work begins",
      "Prefer configuration, then supported extension, then replacement — and write which layer you chose",
      "Change configuration in the environment the agreement names, with a rehearsal when access allows",
      "Document what was changed so your administrators can support upgrades later",
      "Treat timeline as contingent on data readiness: weeks for tight configuration, longer for custom modules",
    ],
    process: [
      "Name the workflows in pain and the modules those workflows touch; leave others out of scope.",
      "Select the engagement model (Service $80, Product $200, or Custom $500 starter) and write what is excluded.",
      "Prefer configuration, then extension, then replacement — and write which layer you are choosing.",
      "Clean master data before treating any cutover date as firm.",
      "Rehearse imports and integrations in a non-production environment when access allows.",
      "Document configuration changes for administrators who will support the system after go-live.",
      "Separate go-live hypercare from maintenance ($100/month when scoped) and later enhancements in writing.",
    ],
    contentSections: [
      {
        id: "erp-system-development-cost",
        heading: "ERP system development cost breakdown",
        paragraphs: [
          "ERP system development cost is more than the software line. How much it costs to build an ERP system depends on configuration versus custom work, data readiness, integrations, training, and support. QNVO publishes starter prices from $80. Published 2026 market ranges for a full custom build are much higher; those ranges are explained on the cost guide and are not a QNVO quote.",
          "Read the full [ERP system development cost](/insights/erp-cost/) guide for market ranges, the six-part breakdown, and FAQs. Then return here to discuss a scoped engagement.",
        ],
        table: {
          headers: ["QNVO tier", "Published price", "What a starting point usually covers"],
          rows: [
            ["ERP as a Service", "From $80", "Starter ERP setup for a small operation, scoped in writing"],
            ["ERP as a Product", "From $200", "Product-style ERP package with a defined system boundary"],
            ["Custom ERP Solutions", "From $500", "Custom-scoped starting point when packages do not fit"],
            ["Maintenance", "$100/month", "Fixes, small changes, and an owner after launch when scoped"],
          ],
        },
      },
    ],
    technologies: [
      "The ERP product and modules you already license or choose in the written scope",
      "Vendor-supported configuration, imports and extension points for that product",
      "Integrations through APIs, files or middleware you authorize",
      "Adjacent custom interfaces in TypeScript and Next.js when an extension UI is agreed",
      "Documented admin procedures for roles, environments and rollback",
      "Non-production rehearsal environments when your license and access allow them",
    ],
    faqs: [
      {
        question: "How much does it cost to build an ERP system?",
        answer:
          "At QNVO, ERP system development cost starts at $80 for ERP as a Service, $200 for ERP as a Product, and $500 for Custom ERP Solutions, plus $100/month maintenance when scoped. Final fees depend on modules, data readiness and the written agreement. Published market ranges for larger custom builds are on the [ERP system development cost](/insights/erp-cost/) guide.",
      },
      {
        question: "What are custom ERP development services at QNVO?",
        answer:
          "Configuration, integration and scoped custom work for finance, inventory or operations workflows in the ERP you use or choose. This service page is how to hire QNVO. The Insights article is a planning guide for build versus buy — not a substitute for a written scope.",
      },
      {
        question: "Are you a reseller for a specific ERP?",
        answer:
          "This website does not claim a reseller agreement, a vendor partnership or a preferred product. If a project uses a named ERP, that product is the one you already have or the one you choose in the scope.",
      },
      {
        question: "What engagement models and prices do you publish?",
        answer:
          "ERP as a Service from $80, ERP as a Product from $200, and Custom ERP Solutions from $500, plus maintenance at $100/month. Final fees depend on modules, access, data readiness and the written scope. First three clients get 40% off any one service under the founding-client offer on the pricing page.",
      },
      {
        question: "How long does a typical engagement take?",
        answer:
          "Tight configuration can move in weeks once access and data are ready. Extensions and custom modules take longer and follow the written scope. Go-live dates are not promised before discovery.",
      },
      {
        question: "Do you migrate all historical transactions by default?",
        answer:
          "No. Migration scope lists which records move and which stay archived. Field mapping and cleanup rules belong in writing before cutover is treated as firm.",
      },
      {
        question: "What support and maintenance look like after go-live?",
        answer:
          "Hypercare around go-live is separated from later enhancements in writing. Ongoing maintenance is published at $100/month when you want an owner for fixes and small changes after launch.",
      },
      {
        question: "Where should I read about cost before hiring?",
        answer:
          "Use the [ERP system development cost](/insights/erp-cost/) guide for market ranges and custom ERP software development cost context, and the [custom ERP development guide](/insights/custom-erp-software-development/) for build-versus-buy. Then return here to discuss a scoped engagement.",
      },
    ],
    related: ["enterprise-software-development", "ai-automation"],
    icon: "/icons/icon-erp.svg",
  },
  {
    slug: "ecommerce-development",
    title: "Ecommerce development",
    card: "Ecommerce website development for catalogue structure, purchasing flow and connections to payment or shipping providers you already use.",
    seoTitle: "Ecommerce Website Development Company | QNVO Technologies",
    description:
      "Ecommerce development for catalogues, checkout and payments. QNVO Technologies builds stores you can operate after handover.",
    h1: "Ecommerce Website Development Company",
    summary:
      "Ecommerce development covers the website and purchasing flow for selling online: catalogue structure, product information, checkout considerations and connections you specify, such as payment or shipping providers you already use. It is for businesses that can describe what they sell, where they sell and how an order should be handled after payment. Contact QNVO Technologies to discuss the catalogue. We do not promise revenue, conversion rates or a required store platform on this website. Platform choice, providers and fees belong in a written scope.",
    problem:
      "Selling online fails in quiet ways when product data is unclear, variants are incomplete, checkout cannot record what operations needs, or payment and shipping providers are bolted on without an owner. Marketing may want campaign pages that engineering cannot maintain. Tax and shipping rules get guessed at launch and then create refunds. Catalogue migrations move fields without cleanup rules, so the new store inherits the same mess. This service focuses on catalogue structure, purchasing flow and the connections you can actually contract — payment, tax and shipping providers you already use or can sign with. It does so without promising sales volume, ranking positions or naming one required store platform on this website. Launch means the surfaces and providers in the agreement, not an implied marketplace expansion.",
    audience:
      "Teams that can explain the products, the markets they sell to, tax and shipping constraints they already know, and which payment provider they intend to use. Merchandising, operations and whoever will edit the catalogue after launch should be reachable. Legal or finance input helps when refunds, invoices or restricted goods matter. The service is a poor fit when nobody owns product data, when payment credentials cannot be provided in a non-production mode first, or when the ask is “build a store that will make revenue” without an offer and fulfilment path.",
    deliverables: [
      "A catalogue and page outline for the products, variants and content types in scope",
      "A storefront implementation of that outline on the platform named in the scope",
      "Connections to the payment, tax or shipping providers named in the scope, where those providers allow it",
      "Editorial guidance for the people who will add or update products after launch",
      "Handover notes for repository or admin access named in the agreement",
      "A launch checklist covering environments, payment modes and the URLs you authorize",
      "Redirect or migration notes when an existing catalogue or URL set is in scope",
    ],
    approach: [
      "Confirm what is sold, to whom, and what the order flow must record for operations",
      "Use the commerce platform and payment provider you can contract with and operate",
      "Keep product data editable by your team where the scope includes that responsibility",
      "Treat taxes, shipping, refunds and restricted goods as explicit scope items, not assumptions",
      "Build and test checkout in a non-production mode first when the provider allows it",
    ],
    process: [
      "List products, variants and the fields operations needs after an order is paid.",
      "Choose the store platform you can license and operate, then write it into the scope.",
      "Confirm payment, tax and shipping providers before treating checkout as agreed.",
      "Build catalogue and checkout paths in a non-production mode first when the provider allows it.",
      "Train or document how your team adds products without developer help, if that is in scope.",
      "Agree redirects and field mappings when migrating from an existing catalogue.",
      "Launch only the surfaces and providers named in the agreement.",
    ],
    technologies: [
      "The ecommerce platform you license and name in the written scope",
      "Payment, tax and shipping providers you already use or can contract with",
      "Server-rendered storefront pages when a custom web build is included",
      "TypeScript, Next.js and React when a custom storefront interface is the agreed approach",
      "Tailwind CSS for storefront styling when that stack is part of the build",
      "Admin and catalogue workflows your team can operate after handover",
    ],
    faqs: [
      {
        question: "Do you guarantee online sales?",
        answer:
          "No. The service is the storefront and the integrations in the agreement. Traffic, conversion and revenue depend on the offer, the market and work that may sit outside the scope. This page does not publish sales forecasts.",
      },
      {
        question: "Which store platform is required?",
        answer:
          "This website does not require one platform. The platform is chosen from what you can license and operate, and it is named in the scope before build work is treated as agreed. A preferred-platform claim or partnership badge is not invented here.",
      },
      {
        question: "Do you handle taxes and shipping rules automatically?",
        answer:
          "Only when those providers and rules are named in the scope. Tax and shipping are not assumed from a generic template. Cross-border rules especially need explicit confirmation.",
      },
      {
        question: "Can our team edit products after launch?",
        answer:
          "Yes when the scope includes admin handover and editable catalogue fields. Unlimited content redesign, photography or merchandising strategy is not implied by a storefront build alone.",
      },
      {
        question: "Will you migrate an existing catalogue?",
        answer:
          "Migration can be included when the source, field mapping and cleanup rules are written into the scope. It is not automatic with every storefront build. Incomplete source data remains your cleanup responsibility unless the agreement says otherwise.",
      },
      {
        question: "Do you promise search rankings for product pages?",
        answer:
          "No. Technical SEO for ecommerce URLs can be a related engagement when scoped separately. This ecommerce page does not guarantee rankings, traffic or a results position.",
      },
    ],
    related: ["shopify-development", "wordpress-development", "web-development", "technical-seo"],
    icon: "/icons/icon-ecommerce.svg",
  },
  {
    slug: "web-development",
    title: "Web development",
    card: "Business web development company services for server-rendered websites with clear navigation, accessibility and page speed.",
    seoTitle: "Web Development Company for Businesses | QNVO Technologies",
    metaDescription:
      "Web development company for business websites — SEO-friendly structure, accessibility and speed. Landing page from $50.",
    description:
      "Web development for business sites with SEO-friendly structure, accessibility and speed. QNVO Technologies — worldwide delivery.",
    h1: "Web Development Company for Businesses",
    summary:
      "Web development company services at QNVO Technologies mean planning and building a business website with server-rendered content, SEO-friendly structure, clear navigation and attention to accessibility and speed. It is for organizations that need a site people and search engines such as Google can read, with pages and forms you can operate after handover. Contact QNVO Technologies with the pages you need. This website describes the approach. It is not a client case study, a Lighthouse score promise, a Google ranking guarantee or an unlimited content engagement. Fees and timelines belong in a written agreement.",
    problem:
      "Businesses need a website visitors can read, navigate and trust: clear pages, working forms and content that is not locked inside files or animation alone. Many sites fail because structure was never decided, accessibility was skipped, metadata was copied from a template or performance was left for later. Forms arrive without spam controls or without an owner for the inbox. Redesigns sometimes migrate URLs without redirects, breaking both visitors and search. Teams then measure vanity scores while primary tasks — understanding a service, finding contact paths — still fail. This service plans and builds server-rendered business websites with navigation, metadata and handover you can operate. It does so without treating qnvotech.com as a client case study and without publishing a performance score in advance. The Work page presents BMS and CSM as platform case studies; those are separate from a marketing-site build described here. For published Next.js website cost — landing page $50, marketing site $150, product UI $300 — see the [Next.js website cost](/insights/nextjs-cost/) guide.",
    audience:
      "Organizations that can say who the site is for and which tasks a visitor should be able to complete, such as understanding a service or sending an enquiry. Marketing and engineering sponsors should agree who owns copy, who approves design and who will maintain the repository or CMS after launch. The service is a poor fit when nobody can list the pages, when hosting access cannot be granted, or when the brief is only “make it look premium” without audience or tasks.",
    deliverables: [
      "A page map and content outline for the URLs in scope, including navigation labels",
      "A responsive implementation of the agreed pages on the stack named in the agreement",
      "Metadata, headings and internal links for those pages",
      "Form handling for the enquiry paths named in the scope, including spam controls you authorize",
      "Accessibility and reduced-motion checks on the agreed templates",
      "A handover of the repository or hosting access named in the agreement",
      "Redirect notes when replacing an existing URL set is part of the scope",
    ],
    approach: [
      "Write the content structure before decorating the page or choosing motion",
      "Keep primary information in HTML rather than in animation, carousels or downloadable files alone",
      "Check keyboard use, labels, contrast and reduced-motion behavior on the agreed pages",
      "Measure performance on the pages in scope instead of claiming a score in advance",
      "Wire only the forms and third-party scripts you authorize, with an owner for each",
    ],
    process: [
      "Agree audiences, primary tasks and the page list before visual polish.",
      "Draft information architecture and content ownership for each URL.",
      "Implement server-rendered templates with clear headings and navigation.",
      "Wire forms and spam controls only for paths you authorize.",
      "Review keyboard use, labels, contrast and reduced motion on agreed pages.",
      "Check redirects and metadata when replacing an existing site.",
      "Hand over repository or hosting access and the documentation named in scope.",
    ],
    technologies: [
      "Next.js for App Router sites with trailing-slash URLs when that stack is chosen",
      "TypeScript and React for maintainable UI and server components",
      "Tailwind CSS for layout and brand styling",
      "Server-rendered HTML as the primary content delivery method",
      "Optional Cloudflare Turnstile on forms when you configure and authorize it",
      "Metadata, sitemap and robots patterns aligned with the URLs in scope",
    ],
    faqs: [
      {
        question: "Is this marketing site an example of client work?",
        answer:
          "No. qnvotech.com is the QNVO Technologies website. The Work page presents the BMS and CSM platforms as case studies. It does not present this site as client work, and it does not invent third-party testimonials for the build approach described here.",
      },
      {
        question: "Do you include copywriting?",
        answer:
          "Only when the scope says so. You can supply the copy, or a writing task can be described as its own deliverable. This page does not assume an unlimited content engagement or ongoing editorial retainer.",
      },
      {
        question: "Do you guarantee a Lighthouse score?",
        answer:
          "No. Performance is measured on the pages in scope. A score is an observation after work, not a promise published in advance. Hosting, images and third-party scripts you add later can change the result.",
      },
      {
        question: "Can you migrate an existing site?",
        answer:
          "Yes when URLs, redirects and content sources are written into the scope. Migration is not implied by a redesign request alone. Broken source content remains a cleanup task unless the agreement covers it.",
      },
      {
        question: "Will the site work without JavaScript?",
        answer:
          "Primary information should remain in HTML. Progressive enhancements can exist, but critical content and navigation should not depend on a single client script. Exact graceful-degradation behavior for each widget belongs in the scope when it matters.",
      },
      {
        question: "Do you host the site indefinitely as part of the build?",
        answer:
          "Hosting is included only when the agreement says so. Otherwise handover covers the repository or hosting access named in scope so your team can operate the site. Ongoing hosting or retainers are separate engagements.",
      },
    ],
    related: ["wordpress-development", "wix-development", "mobile-app-development", "ecommerce-development"],
    icon: "/icons/icon-web-development.svg",
    pricingLineId: "web-development",
  },
  {
    slug: "technical-seo",
    title: "Technical SEO",
    card: "Technical SEO for Google and search engines: crawl, metadata, structured data, internal links and page speed. Rankings are not guaranteed.",
    seoTitle: "Technical SEO Services for Google | QNVO Technologies",
    metaDescription:
      "Technical SEO for Google crawlability, metadata, structured data, links and speed. Audit from $50. No ranking guarantee.",
    description:
      "Technical SEO for Google crawlability, metadata, structured data, links and speed. QNVO Technologies — no ranking guarantees.",
    h1: "Technical SEO Services for Google",
    summary:
      "Technical SEO services for Google and other search engines make a website easier to crawl, understand and load. That includes indexation, metadata, structured data, internal links and performance on a domain you control — including Google Search Console properties you authorize. Published tiers: Audit $50, Fix pass $250, Monitor $100/month. It is for teams that already have a site or are building one and can grant access to templates and hosting. Contact QNVO Technologies about the domain you control. QNVO Technologies does not guarantee Google rankings, traffic or a results position, does not buy links and does not invent reviews or schema that visitors cannot see. Fees belong in a written agreement.",
    problem:
      "Search engines cannot help visitors if pages are blocked from crawling, duplicated without a clear canonical, missing meaningful metadata, trapped behind client-only rendering or too heavy to load. Teams often chase rankings while templates still send mixed signals: conflicting titles, thin placeholders, orphan URLs or sitemaps that list pages robots cannot fetch. Structured data sometimes describes prices, reviews or organizations that are not visible on the page. Link buying and unverified promotional claims create a different kind of risk and are outside this service. Technical SEO removes crawl and understanding barriers on a domain you authorize. It does not buy links, invent reviews, publish fake ratings or promise a results position. For how technical SEO audit price is set — QNVO tiers and market ranges — see the [technical SEO audit price](/insights/technical-seo-audit-cost/) guide. Content strategy and paid media are separate conversations unless the written scope adds them.",
    audience:
      "Marketing and engineering leads who can provide access to the site, the sitemap and the search-console property for the domain they own. Someone must be able to approve template or header changes and to confirm which environments may be edited. The work does not include buying links, publishing unverified claims or working on hosts you do not control. It is a poor fit when ownership of the domain is unclear or when the only request is “get us to page one” without access to fix templates.",
    deliverables: [
      "A review of crawl, indexation, metadata, structured data, internal links and relevant headers",
      "A prioritized list of changes, separated into what is agreed for implementation versus later backlog",
      "Implementation of the items named in the scope — not an implied full-site rewrite",
      "Canonical, robots and sitemap alignment for the URLs in scope",
      "Notes on how to recheck those items after release",
      "A short retest pass for the fixes that shipped",
      "Explicit residual issues that remain out of scope so they are not mistaken for guarantees",
    ],
    approach: [
      "Read the current templates and response headers before recommending tags",
      "Prefer one clear title, description and canonical per URL",
      "Add structured data only for content that is visible on the page",
      "Fix crawl and understanding barriers before cosmetic tag churn",
      "Treat rankings and traffic as outcomes we do not control and do not promise",
    ],
    process: [
      "Confirm domain ownership and the environments that may be changed.",
      "Crawl and review templates, headers, sitemaps and indexation signals.",
      "Prioritize fixes that unblock understanding before cosmetic tag edits.",
      "Implement only the items written into the scope.",
      "Recheck shipped URLs and record what changed.",
      "Leave rankings and traffic outside any guarantee language.",
      "Hand back a short retest note so your team can repeat checks after later releases.",
    ],
    technologies: [
      "Crawl and indexation review of the templates and headers you authorize",
      "Metadata, canonical tags and XML sitemaps for URLs in scope",
      "Structured data that matches visible page content only",
      "Next.js metadata and routing patterns when the site uses that stack",
      "Performance checks on page weight and server responses for pages in scope",
      "Robots and trailing-slash URL consistency when those patterns are part of the site",
    ],
    faqs: [
      {
        question: "Can you guarantee the first page of Google?",
        answer:
          "No. Technical SEO removes barriers that stop pages from being crawled and understood. It does not control the ranking algorithm, competitors or demand for a query. This page will not publish ranking promises.",
      },
      {
        question: "Do you write misleading schema or reviews?",
        answer:
          "No. Structured data on a QNVO engagement should match content a visitor can see. Invented reviews, ratings, prices or organization details are out of scope and are not added to make rich results appear.",
      },
      {
        question: "Do you buy backlinks?",
        answer:
          "No. Link buying and unverified promotional claims are outside this service. Internal linking on URLs you control can be in scope when the agreement says so; purchased links are not.",
      },
      {
        question: "Will you work on a site we do not control?",
        answer:
          "No. Access and authority for the domain must be clear. Work stays on hosts and properties you authorize. Discovering a related host is a reason to stop and ask, not a reason to continue without permission.",
      },
      {
        question: "Is content writing included?",
        answer:
          "Only when the scope adds a writing deliverable. Technical SEO alone does not include unlimited page copy, blog production or ongoing editorial calendars.",
      },
      {
        question: "Will you change production without a staging check?",
        answer:
          "Production edits need an approval path you control. When staging is available and representative, fixes should be verified there first. Exact environments belong in the written scope.",
      },
    ],
    related: ["digital-marketing", "web-development", "website-security-optimization"],
    icon: "/icons/icon-technical-seo.svg",
    pricingLineId: "technical-seo",
  },
  {
    slug: "website-security-optimization",
    title: "Website security and optimization",
    card: "Website security and performance optimization — headers, forms, dependencies and page weight on a site you authorize us to inspect.",
    seoTitle: "Website Security & Optimization | QNVO Technologies",
    description:
      "Website security and performance: headers, forms, dependencies and page weight on sites you authorize. Discuss hardening with QNVO.",
    h1: "Website Security & Optimization",
    summary:
      "Website security and optimization means reviewing how a site is exposed and how it performs, including transport, headers, form handling, dependencies and page weight, then agreeing what to change. It is for organizations that own a website and can provide review access to defined hosts and paths. Contact QNVO Technologies about the site you control. This is not a certification, a penetration-test badge, an uptime promise or a legal compliance guarantee. Scope and fees belong in a written agreement before fixes are treated as committed.",
    problem:
      "Public websites collect forms, load third-party scripts and expose headers that quietly weaken trust. Teams also ship pages that are heavier than they need to be: unoptimized assets, unused dependencies or scripts that block rendering. Forms may lack spam controls or send mail without rate limits. Staging and production sometimes share credentials in tickets. A full penetration test, a bug-bounty program or a legal compliance opinion is a different engagement with different authorization. This service reviews authorized surfaces — transport, headers, forms, dependencies and page weight — then fixes what the agreement includes. It does so without inventing a certification badge, without promising the site cannot be breached and without expanding into hosts that were never authorized. Residual risk that remains out of scope is written down so it is not mistaken for a clean bill of health.",
    audience:
      "Site owners and engineering leads who can share a staging environment or a defined production scope, and who can approve changes before they ship. Someone must own secrets handling and must be able to say which third-party scripts are required. The service is a poor fit when no authorization letter or agreement defines the hosts, when real personal data is the only test data available, or when the ask is a compliance certificate for a regulator without a separate legal engagement.",
    deliverables: [
      "A review of the agreed surfaces, such as headers, forms, dependencies or page weight",
      "Findings written so a developer can reproduce the issue, not only a severity label",
      "Fixes for the findings the agreement includes",
      "Hardening notes for forms and headers in scope",
      "A short retest note for those fixes",
      "Guidance on what remains outside the review and still needs a separate engagement",
      "An explicit list of hosts and paths that were in bounds for the review",
    ],
    approach: [
      "Limit the review to hosts and paths you authorize in writing",
      "Prefer concrete fixes over a generic score or marketing grade",
      "Keep secrets, tokens and customer data out of tickets and email threads",
      "Separate a website review from a formal audit, certification or legal opinion",
      "Stop and ask if a related host appears that was never authorized",
    ],
    process: [
      "Write the hosts, paths and environments that are in bounds before any probing begins.",
      "Review transport, headers, form handling, dependencies and page weight on those surfaces.",
      "Report findings with reproduction steps, not vague severity labels alone.",
      "Implement only the fixes named in the agreement.",
      "Retest those fixes and record residual risk that remains out of scope.",
      "Confirm spam controls and form paths still behave for legitimate visitors after hardening.",
      "Stop and ask if a related host appears that was never authorized.",
    ],
    technologies: [
      "HTTP security headers and transport checks on authorized hosts",
      "Form handling review, including spam controls such as honeypots and optional Turnstile when configured",
      "Dependency and page-weight review for the templates in scope",
      "Next.js and TypeScript application fixes when the site uses that stack",
      "Content-security and caching headers only where they fit the agreed architecture",
      "Environment-based secrets handling so credentials are not shared in tickets",
    ],
    faqs: [
      {
        question: "Is this a penetration test or a compliance certificate?",
        answer:
          "No. The service described here is a website review and the fixes you agree. A penetration test, a certification or a legal compliance opinion would need its own scope and is not claimed on this page. No badge on this website should be read as a formal audit result.",
      },
      {
        question: "Will you test systems you were not given?",
        answer:
          "No. Work stays on the environments and URLs in the agreement. Finding a related host is a reason to stop and ask, not a reason to continue without permission. Unauthorized scanning is out of scope.",
      },
      {
        question: "Do you guarantee the site cannot be breached?",
        answer:
          "No. No public website review can promise that. The engagement covers the surfaces and fixes written into the scope. Uptime, insurance and legal compliance are not implied.",
      },
      {
        question: "Can you review a staging site only?",
        answer:
          "Yes when staging is representative and access is authorized. Production changes still need their own approval path. Differences between staging and production should be called out so findings are not misapplied.",
      },
      {
        question: "Will you store customer data from our forms while testing?",
        answer:
          "Testing should avoid real personal data. Use staging or anonymized samples. Secrets and customer data stay out of tickets and email threads. If production form traffic must be observed, that needs explicit authorization and a data-handling note in the agreement.",
      },
      {
        question: "Do you publish vulnerability scores or letter grades on this page?",
        answer:
          "No. Findings belong in the engagement report for the hosts you authorized. Public grades, invented severity counts or marketing “A+ security” claims are not part of how this service is described.",
      },
    ],
    related: ["cybersecurity-risk-management", "web-development", "technical-seo", "ai-security-agents"],
    icon: "/icons/icon-security-optimization.svg",
  },
];

export const serviceCatalog: Service[] = [...coreServiceCatalog, ...extendedServiceCatalog];
