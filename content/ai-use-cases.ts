export type AiUseCase = {
  id: string;
  title: string;
  navLabel: string;
  problem: string;
  howItWorks: string[];
  helpsWith: string[];
  technologies: string[];
  imageBase: string;
  imageFile: string;
  width: number;
  height: number;
  alt: string;
  widths: number[];
  serviceHref: string;
  serviceLabel: string;
  layout: "image-right" | "image-left" | "band";
  accent: "navy" | "plum" | "magenta";
  privacy?: boolean;
  imageHold?: "missing" | "spelling";
};

export const aiUseCaseBadge = "Client Project — Delivered Under QNVO Team Leadership · Client Confidential";

export const aiUseCaseCaption =
  "Dashboard view — sample data shown; client details withheld for confidentiality.";

export const aiUseCaseNote =
  "These AI solutions were designed and delivered under QNVO Technologies' team leadership. Client names and identifying details are withheld for confidentiality.";

export const aiUseCases: AiUseCase[] = [
  {
    id: "customer-support",
    title: "AI Customer Support Agent",
    navLabel: "Support",
    problem: "Businesses spend significant support-staff time answering repetitive customer questions.",
    howItWorks: [
      "AI chatbot integrated with the website",
      "Knowledge base built from company documents and FAQs",
      "Context-aware responses using RAG (retrieval-augmented generation)",
      "Support ticket creation from conversations",
      "Human agent escalation when needed",
      "Full conversation history",
    ],
    helpsWith: [
      "Automating answers to repetitive queries",
      "24/7 customer assistance",
      "Reducing support-team workload",
    ],
    technologies: ["PHP", "Laravel", "MySQL", "OpenAI API", "Embeddings", "Vector Database", "RAG"],
    imageBase: "/images/use-cases/02-ai-customer-support-agent",
    imageFile: "public/images/use-cases/02-ai-customer-support-agent.jpg",
    width: 1470,
    height: 919,
    alt: "AI customer support agent dashboard",
    widths: [720, 1080, 1470],
    serviceHref: "/services/ai-agent-development/",
    serviceLabel: "Explore our AI agent development services",
    layout: "image-right",
    accent: "navy",
  },
  {
    id: "workflow-automation",
    title: "AI Business Workflow Automation",
    navLabel: "Workflow",
    problem:
      "Businesses handle repetitive manual tasks across emails, customer requests, registrations, and data processing.",
    howItWorks: [
      "AI-powered request classification",
      "Automated email processing",
      "Conditional workflow execution",
      "API integrations between existing systems",
      "Automatic database updates",
      "Automated notifications",
      "Human approval step for sensitive actions",
    ],
    helpsWith: [
      "Automating repetitive processes",
      "Connecting different business systems",
      "Reducing manual intervention",
    ],
    technologies: ["PHP", "Laravel", "MySQL", "OpenAI API", "n8n", "REST APIs", "Webhooks"],
    imageBase: "/images/use-cases/05-ai-business-workflow-automation",
    imageFile: "public/images/use-cases/05-ai-business-workflow-automation.jpg",
    width: 2309,
    height: 1299,
    alt: "AI business workflow automation dashboard",
    widths: [800, 1400, 2309],
    serviceHref: "/services/ai-automation/",
    serviceLabel: "Explore our AI automation services",
    layout: "image-left",
    accent: "plum",
  },
  {
    id: "invoice-processing",
    title: "AI Invoice & Document Processing",
    navLabel: "Invoices",
    problem: "Businesses manually enter customer names, invoice numbers, dates, taxes, and amounts from invoices.",
    howItWorks: [
      "PDF and image document upload",
      "AI-based document understanding",
      "Automatic data extraction",
      "Field validation and MySQL database storage",
      "Invoice reporting dashboard",
    ],
    helpsWith: ["Reducing manual data entry", "Speeding up document processing", "Improving data management"],
    technologies: ["PHP", "Laravel", "MySQL", "OCR", "OpenAI Vision API", "REST APIs"],
    imageBase: "/images/use-cases/04-ai-invoice-document-processing",
    imageFile: "public/images/use-cases/04-ai-invoice-document-processing.jpg",
    width: 1290,
    height: 860,
    alt: "AI invoice and document processing dashboard",
    widths: [720, 1080, 1290],
    serviceHref: "/services/ai-automation/",
    serviceLabel: "Explore our AI automation services",
    layout: "band",
    accent: "magenta",
  },
  {
    id: "recruitment-screening",
    title: "AI Recruitment & CV Screening System",
    navLabel: "Recruitment",
    problem:
      "Recruitment teams manually review hundreds of CVs, comparing candidate skills and experience against job requirements — a slow, inconsistent process.",
    howItWorks: [
      "AI-powered CV parsing",
      "Automatic skills and experience extraction",
      "Job description matching",
      "Candidate compatibility scoring",
      "AI-generated interview questions",
      "Candidate ranking dashboard",
    ],
    helpsWith: [
      "Reducing manual CV screening effort",
      "Making candidate evaluation consistent",
      "Speeding up the recruitment workflow",
    ],
    technologies: ["PHP", "Laravel", "MySQL", "OpenAI API", "PDF Parser", "REST APIs"],
    imageBase: "/images/use-cases/01-ai-recruitment-cv-screening",
    imageFile: "public/images/use-cases/01-ai-recruitment-cv-screening.jpg",
    width: 2000,
    height: 1152,
    alt: "AI recruitment and CV screening dashboard",
    widths: [800, 1400, 2000],
    serviceHref: "/services/ai-automation/",
    serviceLabel: "Explore our AI automation services",
    layout: "image-right",
    accent: "plum",
    imageHold: "spelling",
  },
  {
    id: "seo-content",
    title: "AI SEO Content Automation",
    navLabel: "SEO content",
    problem: "Website owners manually prepare regular SEO-friendly articles, metadata, and optimized content.",
    howItWorks: [
      "AI article generation",
      "Keyword-based content suggestions",
      "SEO title and meta description generation",
      "Internal linking recommendations",
      "WordPress REST API integration",
      "Automatic draft publishing",
    ],
    helpsWith: [
      "A faster content creation workflow",
      "Centralized SEO content management",
      "Less repetitive manual work",
    ],
    technologies: ["Core PHP", "WordPress", "MySQL", "OpenAI API", "WordPress REST API"],
    imageBase: "/images/use-cases/03-ai-seo-content-automation",
    imageFile: "public/images/use-cases/03-ai-seo-content-automation.jpg",
    width: 2048,
    height: 1190,
    alt: "AI SEO content automation dashboard",
    widths: [800, 1400, 2048],
    serviceHref: "/services/technical-seo/",
    serviceLabel: "Explore our technical SEO services",
    layout: "image-left",
    accent: "magenta",
  },
  {
    id: "product-recommendation",
    title: "AI Product Recommendation Engine",
    navLabel: "Recommendations",
    problem: "Customers struggle to find products matching their requirements and budget in large product catalogs.",
    howItWorks: [
      "Natural language product search",
      "AI-based customer preference analysis",
      "Personalized recommendations",
      "Similar product suggestions",
      "Budget-based filtering",
      "Product database integration",
    ],
    helpsWith: [
      "Better product discovery",
      "A personalized shopping experience",
      "Helping customers reach the right product faster",
    ],
    technologies: ["PHP", "Laravel", "MySQL", "OpenAI API", "Embeddings", "Vector Search"],
    imageBase: "/images/use-cases/06-ai-product-recommendation-engine",
    imageFile: "public/images/use-cases/06-ai-product-recommendation-engine.jpg",
    width: 1920,
    height: 1080,
    alt: "AI product recommendation engine dashboard",
    widths: [800, 1400, 1920],
    serviceHref: "/services/ecommerce-development/",
    serviceLabel: "Explore our ecommerce development services",
    layout: "band",
    accent: "navy",
  },
  {
    id: "matrimonial-matchmaking",
    title: "AI Matrimonial Matchmaking System",
    navLabel: "Matchmaking",
    problem:
      "On traditional matrimonial platforms, users manually browse hundreds of profiles, and finding suitable matches for their preferences is difficult.",
    howItWorks: [
      "AI-based partner preference understanding",
      "Profile compatibility scoring",
      "Education, profession and location matching",
      "Match recommendations",
      "Explanation of matching factors",
      "Privacy-controlled profile access",
    ],
    helpsWith: [
      "Easier discovery of relevant profiles",
      "An improved profile search experience",
      "Less time spent searching",
    ],
    technologies: ["PHP", "Laravel", "MySQL", "OpenAI API", "Embeddings", "Vector Search"],
    imageBase: "/images/use-cases/07-ai-matrimonial-matchmaking",
    imageFile: "public/images/use-cases/07-ai-matrimonial-matchmaking.jpg",
    width: 619,
    height: 381,
    alt: "AI matrimonial matchmaking dashboard",
    widths: [619],
    serviceHref: "/services/enterprise-software-development/",
    serviceLabel: "Explore our enterprise software services",
    layout: "image-right",
    accent: "magenta",
    privacy: true,
  },
  {
    id: "social-media-automation",
    title: "AI Social Media Marketing Automation",
    navLabel: "Social media",
    problem:
      "Businesses manually manage regular content, captions, hashtags, and posting schedules across multiple social media platforms.",
    howItWorks: [
      "AI-based post generation",
      "Caption and hashtag generation",
      "Promotional image generation",
      "Content calendar and scheduled publishing",
      "Social media API integrations",
      "Engagement reporting",
    ],
    helpsWith: [
      "A faster content creation workflow",
      "Centralized social media management",
      "Less manual publishing effort",
    ],
    technologies: ["PHP", "Laravel", "MySQL", "OpenAI API", "Image Generation API", "Meta Graph API"],
    imageBase: "/images/use-cases/08-ai-social-media-marketing-automation",
    imageFile: "public/images/use-cases/08-ai-social-media-marketing-automation.jpg",
    width: 1536,
    height: 1024,
    alt: "AI social media marketing automation dashboard",
    widths: [768, 1200, 1536],
    serviceHref: "/services/digital-marketing/",
    serviceLabel: "Explore our digital marketing services",
    layout: "image-left",
    accent: "navy",
  },
];
