export type LegalSection = {
  heading: string;
  paragraphs: string[];
};

export type LegalDocument = {
  title: string;
  /** Short status line shown under the page title area (optional). */
  updated: string;
  sections: LegalSection[];
};

export const privacyPolicy: LegalDocument = {
  title: "Privacy Policy",
  updated: "Last updated: 6 December 2026",
  sections: [
    {
      heading: "Who we are",
      paragraphs: [
        "QNVO Technologies operates the website at qnvotech.com. This policy explains how personal information is handled when you use this website or contact us through it.",
        "For privacy questions, email info@qnvotech.com.",
      ],
    },
    {
      heading: "Information we collect",
      paragraphs: [
        "When you use the contact form, free website audit form, consultation form, or email us, we receive the details you choose to send. That typically includes your name, email address, organization (if provided), region, country, service interest, and message text.",
        "Our forms include a honeypot field and Cloudflare Turnstile checks to reduce spam and automated abuse. Those checks may process a verification token and limited technical signals needed to decide whether a submission is human.",
        "When you request a page, our hosting and security systems may process technical data such as IP address, browser type, device type, referring URL, requested path, and approximate time of the request. This helps keep the site available, diagnose faults, and limit abuse.",
      ],
    },
    {
      heading: "How we use information",
      paragraphs: [
        "We use enquiry details to respond to your message, understand the project context you describe, and continue a conversation when that is appropriate. A form submission starts a conversation; it is not a contract, quote, or guarantee of work.",
        "We use technical and security data to operate, protect, and improve the website, including rate limiting, fraud and spam prevention, and basic reliability monitoring.",
        "If you accept analytics cookies, we use aggregated measurement tools to understand how pages are used so we can improve content and navigation. See the Cookie Policy for details.",
      ],
    },
    {
      heading: "Legal bases",
      paragraphs: [
        "Where privacy law requires a lawful basis, we rely on: (1) our legitimate interests in operating a business website, answering enquiries, and securing the service; (2) steps taken at your request before a possible contract when you ask about services; and (3) consent for non-essential cookies and analytics where consent is required.",
        "You may withdraw cookie consent at any time using the cookie preferences control described in the Cookie Policy. Withdrawing consent does not affect the lawfulness of processing that already happened.",
      ],
    },
    {
      heading: "Cookies and similar technologies",
      paragraphs: [
        "Essential storage may be used for security, load balancing, abuse prevention, and remembering your cookie preference.",
        "Optional analytics technologies — Google Analytics 4 and Microsoft Clarity — load only if you accept analytics cookies. Clarity keeps default input masking on so form field contents are not recorded in session replays.",
        "Full details, purposes, and how to change your choice are in the Cookie Policy at /cookies/.",
      ],
    },
    {
      heading: "Sharing and processors",
      paragraphs: [
        "We do not sell personal information. We use service providers that process data on our behalf to host the site, deliver email, verify forms (Cloudflare Turnstile), and — only with consent — measure site usage (Google Analytics and Microsoft Clarity).",
        "Those providers receive only what is needed for their role. They may process data outside your country. Where required, we rely on appropriate safeguards offered by those providers for international transfers.",
      ],
    },
    {
      heading: "Retention",
      paragraphs: [
        "Enquiry messages and related email threads are kept for as long as needed to handle the conversation and for ordinary business records, then deleted or archived when no longer required.",
        "Server and security logs are retained for a limited operational period needed for troubleshooting and abuse prevention.",
        "Cookie preference choices are stored in your browser until you clear site data or change the preference. Analytics identifiers follow the retention settings of Google Analytics and Microsoft Clarity when those tools are enabled.",
      ],
    },
    {
      heading: "Your rights",
      paragraphs: [
        "Depending on where you live, you may have rights to access, correct, delete, or restrict personal information we hold about you, or to object to certain processing, or to withdraw consent.",
        "To make a request, email info@qnvotech.com and describe what you need. We may ask for enough information to confirm your identity before acting on a request.",
        "You may also have the right to complain to a data protection authority in your country or region.",
      ],
    },
    {
      heading: "Children",
      paragraphs: [
        "This website is aimed at business audiences. We do not knowingly collect personal information from children for marketing or account creation on this site.",
      ],
    },
    {
      heading: "Changes",
      paragraphs: [
        "We may update this policy when our practices or the website change. The “Last updated” date at the top of this page will change when we do. Continued use of the site after an update means the revised policy applies to later visits.",
      ],
    },
  ],
};

export const termsOfUse: LegalDocument = {
  title: "Terms of Use",
  updated: "Last updated: 6 December 2026",
  sections: [
    {
      heading: "Agreement to these terms",
      paragraphs: [
        "By using qnvotech.com you agree to these Terms of Use. If you do not agree, do not use the website.",
        "These terms cover use of the public website only. Any project work is governed by a separate written agreement between you and QNVO Technologies.",
      ],
    },
    {
      heading: "What this website is for",
      paragraphs: [
        "This website describes QNVO Technologies services at a general level — including software, AI, cloud, security, web, ecommerce, CMS platforms, technical SEO, and related digital work.",
        "Page content is informational. Visiting a page, submitting a form, or starting an email conversation does not create a contract, quote, delivery date, ranking guarantee, uptime commitment, or other commercial obligation.",
        "Fees, timelines, deliverables, and acceptance criteria belong only in a written agreement when both parties choose to proceed.",
      ],
    },
    {
      heading: "Acceptable use",
      paragraphs: [
        "You may browse public pages and contact us for legitimate business enquiries.",
        "You must not attempt unauthorized access, disrupt the site, probe for vulnerabilities without permission, submit malware, scrape the site in a way that harms performance, or use forms for spam, phishing, or unlawful content.",
        "We may block access or ignore submissions that appear abusive or automated.",
      ],
    },
    {
      heading: "Intellectual property",
      paragraphs: [
        "The QNVO Technologies name, logo, site design, and original text are protected by copyright and related rights.",
        "You may link to public pages and quote short excerpts for ordinary reference with attribution. You may not copy the site design, logo, or substantial text for commercial reuse without prior written permission.",
      ],
    },
    {
      heading: "Third-party sites and tools",
      paragraphs: [
        "The website may link to third-party sites or load third-party tools (for example form verification or, with consent, analytics). Those services have their own terms and privacy practices. QNVO Technologies is not responsible for third-party content or policies.",
      ],
    },
    {
      heading: "Disclaimer",
      paragraphs: [
        "The website is provided on an “as is” and “as available” basis. We aim to keep information accurate and the site available, but we do not warrant that every page is complete, current, or uninterrupted.",
        "Service descriptions can change. Nothing on this site is legal, financial, or professional advice for your specific situation.",
      ],
    },
    {
      heading: "Limitation of liability",
      paragraphs: [
        "To the fullest extent permitted by law, QNVO Technologies is not liable for indirect, incidental, special, consequential, or punitive damages, or for loss of profits, data, or business opportunity, arising from use of this website or reliance on its content.",
        "Nothing in these terms excludes liability that cannot be excluded under applicable law.",
        "Client project liability, warranties, and indemnities — if any — are defined only in a separate written services agreement.",
      ],
    },
    {
      heading: "Governing law",
      paragraphs: [
        "These website terms are governed by the laws of Pakistan, without regard to conflict-of-law rules.",
        "Courts in Pakistan have non-exclusive jurisdiction over disputes arising from use of this website, unless mandatory consumer or local law in your country requires otherwise.",
      ],
    },
    {
      heading: "Contact",
      paragraphs: [
        "Questions about these terms: info@qnvotech.com.",
      ],
    },
  ],
};

export const accessibilityStatement: LegalDocument = {
  title: "Accessibility Statement",
  updated: "Last updated: 6 December 2026",
  sections: [
    {
      heading: "Our commitment",
      paragraphs: [
        "QNVO Technologies wants qnvotech.com to be usable by as many people as possible, including people who use keyboards, screen readers, magnification, or reduced-motion preferences.",
        "We design and build toward WCAG 2.2 Level AA, using WCAG 2.1 Level AA as a practical baseline. That includes semantic headings, keyboard-reachable navigation, visible focus styles, readable contrast, descriptive links, labeled form fields, and a reduced-motion path for decorative animation.",
      ],
    },
    {
      heading: "Measures we take",
      paragraphs: [
        "Public pages use structured HTML headings and landmarks so assistive technologies can move through content.",
        "Interactive controls are tested for keyboard use. Skip links help move past repeated navigation.",
        "Forms include associated labels and validation messages that explain what needs correcting.",
        "We avoid relying on color alone to convey meaning where practical.",
      ],
    },
    {
      heading: "Known limitations",
      paragraphs: [
        "Some third-party embeds (for example CAPTCHA or analytics widgets, when enabled) are controlled by their vendors and may not fully match our own accessibility practices.",
        "Complex interactive components are improved over time. If something blocks a task, tell us — we treat accessibility reports as defects to fix.",
        "This statement describes our intent and current approach. It is not a claim that every page has completed an independent formal audit on a specific date.",
      ],
    },
    {
      heading: "Compatibility",
      paragraphs: [
        "The site is intended to work with current major browsers and common assistive technologies. Older browsers may receive a usable but less polished experience.",
      ],
    },
    {
      heading: "Feedback",
      paragraphs: [
        "If you find a barrier, email info@qnvotech.com. Include the page URL, what you were trying to do, and the assistive technology or browser you use if you know it. Please do not include passwords or other sensitive secrets in the report.",
        "We aim to reply to accessibility reports within a few business days and to prioritize fixes that block primary tasks such as reading service information or contacting us.",
      ],
    },
  ],
};

export const cookiePolicy: LegalDocument = {
  title: "Cookie Policy",
  updated: "Last updated: 6 December 2026",
  sections: [
    {
      heading: "What this policy covers",
      paragraphs: [
        "This Cookie Policy explains how qnvotech.com uses cookies and similar technologies, and how you can control them.",
        "It sits alongside the Privacy Policy. For privacy questions, email info@qnvotech.com.",
      ],
    },
    {
      heading: "What cookies are",
      paragraphs: [
        "Cookies are small text files stored on your device. Similar technologies include local storage and pixels used for the same kinds of purposes — remembering a choice, securing a form, or measuring traffic.",
        "We group them as essential or analytics (optional).",
      ],
    },
    {
      heading: "Essential cookies and storage",
      paragraphs: [
        "These are needed for the site to work securely and for basic preferences. They do not require consent under most cookie rules because the service cannot function properly without them.",
        "Examples on this site include: storing your cookie preference (so we do not ask on every page load), Cloudflare Turnstile tokens used to verify form submissions, and short-lived technical storage used by the hosting or security layer.",
        "Essential technologies are not used to build marketing profiles.",
      ],
    },
    {
      heading: "Analytics cookies (optional)",
      paragraphs: [
        "If you choose “Accept analytics”, we enable:",
        "Google Analytics 4 (Measurement ID configured for QNVO Technologies) — to understand which pages are visited, approximate geography, device type, and navigation patterns. Advertising storage features stay off in our default configuration.",
        "Microsoft Clarity — for aggregated heatmaps and session recordings that help us spot usability problems. Clarity’s default input masking stays on so text typed into forms is not captured in recordings.",
        "These tools set or read cookies and similar identifiers only after you accept. If you choose essential only, they do not load.",
      ],
    },
    {
      heading: "How long they last",
      paragraphs: [
        "Your cookie preference is stored in the browser (local storage) until you clear site data or change the preference.",
        "Analytics cookies follow the retention periods set by Google Analytics and Microsoft Clarity for the QNVO Technologies properties. Session-oriented items expire when the browser session ends; longer-lived analytics identifiers may persist for months unless you clear them.",
      ],
    },
    {
      heading: "How to change your choice",
      paragraphs: [
        "Use “Cookie preferences” in the website footer to open the banner again and switch between accepting analytics or essential-only.",
        "You can also clear cookies and site data in your browser settings. Browser controls vary by product; check your browser’s help pages for “cookies” or “site data”.",
        "Blocking all cookies may stop some security checks or preference memory from working correctly.",
      ],
    },
    {
      heading: "Updates",
      paragraphs: [
        "We may update this Cookie Policy when tools or practices change. The “Last updated” date will change when we do.",
      ],
    },
  ],
};
