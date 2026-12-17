import type { Faq } from "@/lib/data";

/**
 * Industry-page FAQs — visible copy and FAQPage schema must stay identical.
 * Service links for each industry live on the page FAQ section (not inside answers).
 */

export type IndustryFaqLink = { href: string; label: string };

/** In-FAQ-section service links (2–3) per industry — descriptive anchors, no keyword stuffing. */
export const industryFaqLinks: Record<string, IndustryFaqLink[]> = {
  "banking-fintech": [
    { href: "/services/ai-agent-development/", label: "AI agent development" },
    { href: "/services/cybersecurity-risk-management/", label: "cybersecurity and risk reviews" },
    { href: "/services/api-development-integration/", label: "API development and integration" },
  ],
  "ecommerce-retail": [
    { href: "/services/ecommerce-development/", label: "ecommerce development" },
    { href: "/services/shopify-development/", label: "Shopify development" },
    { href: "/services/technical-seo/", label: "technical SEO" },
  ],
  "travel-hospitality": [
    { href: "/services/web-development/", label: "web development" },
    { href: "/services/ai-automation/", label: "AI automation" },
    { href: "/services/api-development-integration/", label: "API and channel integrations" },
  ],
  "healthcare-pharmaceuticals": [
    { href: "/services/enterprise-software-development/", label: "enterprise software development" },
    { href: "/services/ai-agent-development/", label: "AI agent development" },
    { href: "/services/website-security-optimization/", label: "website security and optimization" },
  ],
  "medical-devices-diagnostics": [
    { href: "/services/enterprise-software-development/", label: "enterprise software development" },
    { href: "/services/database-management/", label: "database management" },
    { href: "/services/cybersecurity-risk-management/", label: "cybersecurity and risk" },
  ],
  "energy-oil-gas": [
    { href: "/services/iot-solutions/", label: "IoT solutions" },
    { href: "/services/erp-solutions/", label: "ERP solutions" },
    { href: "/services/data-backup-protection/", label: "data backup and protection" },
  ],
  telecoms: [
    { href: "/services/ai-automation/", label: "AI automation" },
    { href: "/services/api-development-integration/", label: "API development and integration" },
    { href: "/services/it-helpdesk-support/", label: "IT helpdesk and support" },
  ],
  "manufacturing-industrial": [
    { href: "/services/erp-solutions/", label: "ERP solutions" },
    { href: "/services/iot-solutions/", label: "IoT solutions" },
    { href: "/services/enterprise-software-development/", label: "enterprise software" },
  ],
  "logistics-supply-chain": [
    { href: "/services/erp-solutions/", label: "ERP solutions" },
    { href: "/services/api-development-integration/", label: "API development and integration" },
    { href: "/services/ai-automation/", label: "AI automation" },
  ],
  "education-elearning": [
    { href: "/services/web-development/", label: "web development" },
    { href: "/services/mobile-app-development/", label: "mobile app development" },
    { href: "/services/ai-agent-development/", label: "AI agent development" },
  ],
  "government-public-sector": [
    { href: "/services/website-security-optimization/", label: "website security and optimization" },
    { href: "/services/enterprise-software-development/", label: "enterprise software" },
    { href: "/services/technical-seo/", label: "technical SEO" },
  ],
  "gaming-entertainment": [
    { href: "/services/mobile-app-development/", label: "mobile app development" },
    { href: "/services/saas-development/", label: "SaaS development" },
    { href: "/services/cloud-devops/", label: "cloud and DevOps" },
  ],
  "saas-technology": [
    { href: "/services/saas-development/", label: "SaaS development" },
    { href: "/services/ai-agent-development/", label: "AI agent development" },
    { href: "/services/ui-ux-design/", label: "UI and UX design" },
  ],
};

export const industryFaqs: Record<string, Faq[]> = {
  "banking-fintech": [
    {
      question: "Can you build a customer onboarding / KYC workflow for a fintech product?",
      answer:
        "Yes, when you can describe the steps, data fields, approval roles and which systems must receive the result. A first release usually covers capture, document checks you authorize, decision queues and audit logs — not every edge case in one go. Fees and timeline belong in a written scope after discovery, not as a fixed package on this page.",
    },
    {
      question: "How do you handle security when building banking or payments software?",
      answer:
        "Security is part of the design: least privilege, logging, secrets handling and environments you authorize. We harden what is in scope and leave residual risk visible in handover notes. We do not sell compliance certificates or invent audit grades on this website; those stay with your assessors and policies.",
    },
    {
      question: "Can an AI agent help with support tickets or document checks in finance?",
      answer:
        "An agent can draft replies or flag incomplete packets when the task is bounded, the data source is approved and a person reviews high-impact actions. It should not silently move money or change KYC decisions without a written checkpoint. Scope names which tools the agent may call and what stays human-only.",
    },
    {
      question: "Can you integrate with payment gateways and third-party banking APIs?",
      answer:
        "When the provider offers a supported interface and you can issue credentials, we can connect the flows named in the agreement — with error handling and idempotent retries where needed. Unsupported or prohibited APIs are raised during scoping rather than assumed away. Partner rate limits remain outside our control.",
    },
    {
      question: "What does a first version (MVP) of a fintech product include?",
      answer:
        "A useful MVP proves one paid or regulated workflow end to end: accounts or roles, the core transaction path, basic admin views and logging you can operate. Nice-to-have channels and analytics wait for a later note. Final fees depend on the written scope after discovery.",
    },
  ],
  "ecommerce-retail": [
    {
      question: "Shopify, WooCommerce, or custom store — how do we choose?",
      answer:
        "Choose Shopify when you want a hosted storefront and app ecosystem you can operate. WooCommerce fits when WordPress editing and self-hosted control matter. Custom builds make sense when catalogue or checkout rules do not fit a theme safely. Platform choice is written into the scope after we map catalogue, payments and fulfilment — not guessed from a slogan.",
    },
    {
      question: "Can you connect our store with inventory, POS, or accounting systems?",
      answer:
        "Yes, for systems that offer a supported API or export and that you can authorize. Scope names which events sync (stock, orders, refunds) and who owns conflicts when channels disagree. Double entry is reduced only for the connections listed in the agreement, not for every tool in the back office.",
    },
    {
      question: "How can technical SEO help product pages get found on Google?",
      answer:
        "Technical SEO clears crawl and indexing barriers: titles, canonicals, structured data that matches visible content, sitemap hygiene and page weight on templates you control. It does not buy rankings or invent reviews. A free website audit can surface first issues before a paid fix pass.",
    },
    {
      question: "Can AI chat help answer product and order questions for shoppers?",
      answer:
        "A bounded agent can answer from approved catalogue and policy content, then hand off when the shopper needs a human. It should not invent stock, prices or refund promises. The written scope names the knowledge sources, escalation path and which actions stay staff-only.",
    },
    {
      question: "What should we fix first if our store is slow or not converting?",
      answer:
        "Start with measured blockers: checkout errors, mobile weight, payment failures and product pages that cannot be crawled. Theme or plugin debt comes next when it blocks campaigns. Conversion rates are not guaranteed on this site; we prioritize the fixes you authorize after looking at the live storefront.",
    },
  ],
  "travel-hospitality": [
    {
      question: "Can you build online booking for hotels, tours, or rentals?",
      answer:
        "Yes, when availability rules, rate sources and cancellation policies can be described clearly. A first release usually covers search, hold-or-book behaviour, payment providers you contract with and a staff view for exceptions. Inventory that changes mid-checkout needs failure handling written into the scope, not left as a surprise.",
    },
    {
      question: "How can automation help with guest messages and booking confirmations?",
      answer:
        "Automation can send confirmations, reminders and status updates from events your booking system already emits, with templates you approve. Guest exceptions and refunds should keep a human path. We document which messages are automatic and which queues need an operator, so support hours stay honest.",
    },
    {
      question: "Can the website connect to channel managers or payment gateways?",
      answer:
        "When partners expose supported APIs and you can authorize them, we integrate the channels named in the agreement with safe retries. OTA and channel constraints often force limits we cannot rewrite. Unsupported connectors are called out early rather than promised as unlimited marketplace coverage.",
    },
    {
      question: "How do we get more direct bookings instead of depending on marketplaces?",
      answer:
        "A clear booking path, consistent rates, fast pages and content guests can trust help direct channels compete — without inventing occupancy metrics. Technical SEO and site performance support discovery; marketplace fees and brand demand stay outside what software alone can promise.",
    },
    {
      question: "Can you build a multilingual website for international guests?",
      answer:
        "Yes, when you can supply or approve translations and name which locales go live first. Structure, hreflang and editorial roles belong in the scope so rates and offers stay consistent across languages. We do not invent translation volume or claim every language on day one.",
    },
  ],
  "healthcare-pharmaceuticals": [
    {
      question: "Can you build appointment booking and patient intake forms?",
      answer:
        "Yes, for clinics and providers that can define services, calendars, intake fields and who reviews submissions. A first release focuses on booking, reminders you authorize and staff queues — not a full EHR replacement unless named. We do not practice medicine or claim clinical outcomes on this website.",
    },
    {
      question: "How is patient data protected in software you build?",
      answer:
        "Protection starts with data classification, role-based access, encryption in transit, audit logs and environments you control. Scope lists which stores hold sensitive fields and who may export them. We harden what you authorize; certification and regulatory audits remain your responsibility with your assessors.",
    },
    {
      question: "Can an AI agent answer common patient questions and route urgent cases to staff?",
      answer:
        "An agent can answer from approved FAQs and route messages when urgency rules are written and a human owns escalation. It must not diagnose, prescribe or invent clinical advice. High-impact actions stay behind staff review unless a separate risk agreement says otherwise.",
    },
    {
      question: "Can you build clinic/pharmacy inventory and billing workflows?",
      answer:
        "When stock, pricing rules and billing hand-offs can be described, we can build or integrate the workflows named in scope — including approvals and basic reporting. Pharmacy and clinic claims processing with payers needs interfaces you can authorize. Revenue guarantees are not published here.",
    },
    {
      question: "Do you help with compliance requirements for healthcare software?",
      answer:
        "We can design software to support the controls, logging and access patterns your policies require, and document what was built. We do not sell HIPAA, ISO or similar certifications for QNVO, and we do not claim your organization becomes certified by hiring us. Certification and audits stay with you and accredited assessors.",
    },
  ],
  "medical-devices-diagnostics": [
    {
      question: "Can you build software for lab reports, device data, or diagnostics workflows?",
      answer:
        "Yes, for software around instruments and lab processes you authorize — report views, sample status, mapping and staff queues. Device certification itself is not sold on this site. Scope names which instruments or LIS paths are in and which stay vendor-only.",
    },
    {
      question: "How do you handle sensitive health data and access control?",
      answer:
        "Roles, least privilege, change history and separated validation environments are written into the agreement when required. Sensitive fields are limited to stores you approve. We do not invent clearance levels or clinical study results; access control follows the model you can operate after handover.",
    },
    {
      question: "Can you integrate devices or lab systems through APIs?",
      answer:
        "When vendors provide supported interfaces and credentials you can issue, we integrate the mappings named in scope with logging for who changed what. Proprietary consoles without APIs may need exports or a narrower bridge. Unsupported scraping of instruments is out of scope.",
    },
    {
      question: "Can dashboards help track samples, results, and turnaround time?",
      answer:
        "Dashboards work when events and timestamps already exist in systems of record you trust. A first release usually shows queues, aging and exceptions for the labs or sites in scope — not every KPI on a poster. Metrics are only as good as the data ownership behind them.",
    },
    {
      question: "What documentation and testing do you provide for regulated workflows?",
      answer:
        "Handover can include change notes, environment rules, test evidence for the paths named in the agreement and rollback steps where agreed. We do not claim device clearance, notified-body approval or that documentation alone makes a product regulated. Your quality process owns certification decisions.",
    },
  ],
  "energy-oil-gas": [
    {
      question: "Can you build dashboards for field operations and asset monitoring?",
      answer:
        "Yes, when asset lists, alarm rules and who may act on alerts are clear. Dashboards combine telemetry and work orders you authorize — without inventing production volumes or safety certifications. Field connectivity limits shape what “real time” can honestly mean in the written scope.",
    },
    {
      question: "How can IoT data be collected and shown in real time?",
      answer:
        "IoT paths need device identity, transport you can operate and stores for the readings that matter. We design collection and display for the sites and sensors named in scope, including offline or delayed updates when links drop. Safety-critical process control remains outside marketing claims on this page.",
    },
    {
      question: "Can ERP help with procurement, inventory, and maintenance scheduling?",
      answer:
        "ERP configuration can support purchase requests, stock and maintenance plans when processes and approvals are written down. Multi-site masters and cutover windows belong in discovery. Larger multi-site rollouts are quoted separately when the scope is larger than a tightly scoped starter engagement.",
    },
    {
      question: "How do you protect operational data with backup and access control?",
      answer:
        "Backup and restore drills, segmented access and logging are scoped for the systems you name — including who may authorize failover. OT and IT boundaries need explicit owners. We do not invent uptime percentages; residual risk stays visible when a control is out of scope.",
    },
    {
      question: "Can software work for teams across multiple sites?",
      answer:
        "Multi-site work needs shared identity, site-level permissions and networks that match how crews actually operate. A first release often starts with one region or asset class before wider rollout. Travel and connectivity constraints are written into the plan rather than assumed away.",
    },
  ],
  telecoms: [
    {
      question: "Can AI agents help with customer support and plan/billing questions?",
      answer:
        "Agents can answer from approved plan and policy content, then escalate billing disputes or outages to staff queues. They should not change subscriptions or invent credits without a written checkpoint. Scope names the knowledge base, CRM hooks and which actions stay human-only.",
    },
    {
      question: "Can you integrate with CRM, billing, or provisioning systems via API?",
      answer:
        "When those platforms expose supported APIs and you can authorize access, we connect the events named in the agreement with safe retries. Partner and BSS limits often define what is possible. Unsupported console-only steps are documented as manual until an interface exists.",
    },
    {
      question: "How can automation reduce repetitive helpdesk tickets?",
      answer:
        "Automation helps when the same ticket types have clear diagnoses and fixed next steps — password resets, plan lookups, status checks — with logging and ownership. Ambiguous network faults still need people. We measure ticket classes you share rather than promising headcount savings on this site.",
    },
    {
      question: "Can you build customer self-service portals?",
      answer:
        "Portals can expose account, usage and request flows tied to systems of record you authorize. A first release usually covers login, a few high-volume tasks and escalation. Carrier-grade availability claims are not invented here; capacity and support hours stay in the written scope.",
    },
    {
      question: "How do you handle high traffic and uptime for telecom portals?",
      answer:
        "We plan for observed load, caching, queues and monitoring on environments you operate — including load tests you authorize before a known campaign. Uptime percentages are not marketed as guarantees on this website unless a separate written SLA exists. Failures and partner outages remain part of residual risk.",
    },
  ],
  "manufacturing-industrial": [
    {
      question: "Can ERP help with production planning, inventory, and orders?",
      answer:
        "ERP can support planning, stock and order hand-offs when bills of material, warehouses and approvals are clear. Scope names which modules and sites go live first. Spreadsheet bridges are reduced only for processes rewritten into the system — not overnight for the whole plant.",
    },
    {
      question: "Can you connect machines/sensors to a monitoring dashboard?",
      answer:
        "When equipment exposes supported interfaces or gateways you can authorize, we collect readings into dashboards with device identity and alert ownership. Aging OT gear may limit what can be automated. Safety-critical control loops stay with the systems and vendors responsible for them.",
    },
    {
      question: "How can software reduce manual spreadsheets in a factory?",
      answer:
        "Replace the spreadsheet that hurts most first: quality checks, work orders or inventory moves — with roles and offline rules where the floor needs them. Success depends on operators adopting the new path. We do not invent OEE gains; we track whether the named workflow stops living in email.",
    },
    {
      question: "Can you build quality-check and maintenance workflows?",
      answer:
        "Yes, for checklists, defects, spare parts and maintenance schedules you can describe, including who signs off. Integration with ERP or MES is included only when named. Documentation for the paths in scope can be part of handover without claiming plant certifications.",
    },
    {
      question: "What is the smallest useful first step for digitising operations?",
      answer:
        "Pick one bottleneck with a clear owner — a work-order queue, a stock count or a quality log — and put it in a system people can use on the floor. Broader MES or ERP programmes follow once that path sticks. Tightly scoped starter engagements are confirmed in writing after discovery.",
    },
  ],
  "logistics-supply-chain": [
    {
      question: "Can you build shipment tracking and warehouse management software?",
      answer:
        "Yes, when statuses, locations and who may update them are defined. A first release often covers scan events, exception queues and a staff view — not every carrier nuance on day one. On-time delivery KPIs are not guaranteed on this website because partners and roads sit outside your software.",
    },
    {
      question: "How can automation help with dispatch, invoicing, and status updates?",
      answer:
        "Automation can create jobs from orders, push status emails or webhooks and prepare invoice drafts when rules are stable. Exceptions — damages, refusals, address failures — keep a human queue. We write which events are automatic so operations knows what to expect after hours.",
    },
    {
      question: "Can you integrate with carrier, maps, or accounting APIs?",
      answer:
        "Supported carrier, maps and accounting APIs can be connected for the flows named in scope, with retries that do not duplicate shipments. Partner quirks belong in discovery. If a carrier only offers EDI or portals, the bridge is designed honestly rather than promised as a full modern API.",
    },
    {
      question: "Can dashboards show delays, stock levels, and delivery performance?",
      answer:
        "Dashboards need trustworthy events from warehouse and transport systems you operate. We can show aging, exceptions and stock positions for sites in scope. Performance charts only appear when the underlying timestamps exist — we do not invent SLA scores for marketing.",
    },
    {
      question:         "Can drivers/field staff use it on mobile?",
      answer:
        "Mobile workflows can support scans, proofs of delivery and offline queues when connectivity is uneven in the field. Scope names platforms, offline rules and which actions sync when the device reconnects. Device ownership and app-store accounts stay with your organization unless the agreement says otherwise.",
    },
  ],
  "education-elearning": [
    {
      question: "Can you build an LMS or online course platform?",
      answer:
        "Yes, when courses, roles (learner, instructor, admin) and completion rules are clear. A first release usually covers enrolment, content modules and progress — not every social or marketplace feature. Licensed LMS tools can also be configured when that fits better than a custom build.",
    },
    {
      question: "Can students pay online and get certificates automatically?",
      answer:
        "Payment providers you contract with can unlock courses, and certificates can generate when completion rules pass. Refunds, chargebacks and manual overrides need clear staff paths so finance is not stuck. We do not invent enrolment numbers; certificate design, seal artwork and legal wording stay under your approval before anything goes live.",
    },
    {
      question: "Can an AI tutor/agent answer student questions from course material?",
      answer:
        "An agent can answer from approved course content with citations you require, then escalate graded or sensitive questions to instructors. It must not invent marks or academic policy. Scope lists which materials are in the knowledge set and what the agent must refuse.",
    },
    {
      question: "Can you build admission, attendance, and fee workflows for institutes?",
      answer:
        "Institute workflows for applications, attendance and fees can be built when forms, approvals and ledgers are described in plain language. Integrations with existing student information systems are included only when you can authorize access. Student data retention, exports and deletion follow the policy you name in the written agreement.",
    },
    {
      question: "How do we make course pages rank on Google?",
      answer:
        "Clear titles, structured pages, accessible templates and technical SEO on sites you control help discovery without inventing course rankings. Search positions are not guaranteed. A free website audit can highlight crawl, indexation and speed issues before any paid SEO fix work begins.",
    },
  ],
  "government-public-sector": [
    {
      question: "Can you build accessible citizen-service websites and portals?",
      answer:
        "Yes, with keyboard access, clear structure and content roles your team can operate. Accessibility deliverables are named in the scope when required by your standards. We do not invent contract vehicles or claim every jurisdiction’s checklist is met without testing the templates you approve.",
    },
    {
      question: "How do you approach security and data protection for public services?",
      answer:
        "We classify data, limit admin privilege, log sensitive actions and harden environments you authorize. Public services often need evidence of who changed what and when. Clearance levels and accredited certifications are not sold as badges on this website; residual risk and out-of-scope items stay documented in handover.",
    },
    {
      question: "Can forms, applications, and approvals be digitised end to end?",
      answer:
        "Digital forms can capture applications, route approvals and store status when owners and SLAs inside your organization are clear. Offline or paper fallbacks are scoped when citizens still need them. End-to-end means the path written in the agreement — not every legacy department overnight.",
    },
    {
      question: "How do you handle multilingual content for public information?",
      answer:
        "Locales go live when translations and reviewers exist for each language. Structure and navigation stay consistent so citizens are not sent to incomplete language trees or broken forms. We do not invent translation capacity; the agreement names which languages ship first and who signs off public content.",
    },
    {
      question: "What documentation and handover do you provide to public teams?",
      answer:
        "Handover can include access notes, environment diagrams, content editing guides and change logs for the systems in scope. Training sessions for editors or operators are included when named in the agreement. We do not claim security clearances or that documentation replaces your internal audit process.",
    },
  ],
  "gaming-entertainment": [
    {
      question: "Can you build game companion apps, leaderboards, or community platforms?",
      answer:
        "Yes, for companion experiences, leaderboards and community features around titles or events you control. A first release focuses on accounts, the core loop and moderation tools — not every social feature. Player counts and chart rankings are not promised on this page.",
    },
    {
      question: "How do you handle real-time features like chat and live scores?",
      answer:
        "Real-time paths use transports and scaling you can operate, with rate limits and abuse controls in the first conversation. Live scores and chat need clear ownership when feeds fail. Scope names which events are live versus refreshed on an interval.",
    },
    {
      question: "Can you build subscription or in-app purchase backends?",
      answer:
        "Backends can validate receipts, entitlements and subscription states for stores you operate, with webhooks and reconciliation jobs named in scope. Store policies, tax rules and payouts stay with Apple, Google or other distributors you contract with. Revenue forecasts and chart rankings are not published here.",
    },
    {
      question: "How can cloud setup handle traffic spikes at launch?",
      answer:
        "We plan autoscaling, caching and load tests you authorize before a known launch window. Spikes still depend on CDNs, app stores and third parties outside a single app. Uptime marketing numbers are not invented on this site; capacity plans stay tied to measured rehearsals you approve.",
    },
    {
      question: "Can AI help with moderation or player support?",
      answer:
        "AI can flag likely abuse or draft support replies from approved policies, with humans deciding bans, suspensions and refunds. It should not invent community rules or silence players without review. Scope lists which queues the model may touch and which actions always escalate to staff.",
    },
  ],
  "saas-technology": [
    {
      question: "Can you build a SaaS MVP with login, billing, and admin panel?",
      answer:
        "Yes — a first release usually proves the paid workflow with accounts, roles, a billing hook you can operate and admin views for support. Feature sprawl and secondary modules wait for later written notes. SaaS development is scoped in writing after discovery, not as an open-ended build.",
    },
    {
      question: "How do you add AI features to an existing SaaS product?",
      answer:
        "We bound the task, approve data sources and keep human review on high-impact writes or customer-facing claims. Agents or assist features plug into the product modules you name rather than becoming unsupervised operators. Accuracy or autonomous outcome guarantees are not published on this website.",
    },
    {
      question: "Can you improve onboarding and product UI/UX?",
      answer:
        "UI/UX work can clarify first-run flows, empty states and admin density when we can observe the current product and talk to owners. Changes ship against the screens in scope. We do not invent conversion lifts; success is whether users complete the named path.",
    },
    {
      question: "How do you handle multi-tenant data and roles?",
      answer:
        "Tenancy, permissions and admin powers are defined explicitly before build so one customer cannot see another’s data. Edge cases for invites, exports and support access belong in the agreement. Security questionnaire gaps are fixed with real controls, not invented scores.",
    },
    {
      question: "What should be in version 1 vs later releases?",
      answer:
        "Version 1 proves the subscriber can pay for and complete the core workflow with operable support tools. Integrations, analytics depth and secondary roles wait until that path is stable. A written non-goals list keeps silent expansion from looking like free work.",
    },
  ],
};

export function faqsForIndustry(slug: string): Faq[] {
  return industryFaqs[slug] ?? [];
}

export function faqLinksForIndustry(slug: string): IndustryFaqLink[] {
  return industryFaqLinks[slug] ?? [];
}
