export type DemoUseCase = {
  id: string;
  title: string;
  problem: string;
  solution: string[];
  benefits: string[];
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
};

export const demoUseCaseBadge = "Demo Use Case — Example AI Solution";

export const demoUseCaseCaption =
  "Illustrative dashboard — example interface. Sample data shown for illustration only.";

export const demoUseCases: DemoUseCase[] = [
  {
    id: "customer-support",
    title: "AI Customer Support Agent",
    problem: "Businesses spend significant support-staff time answering repetitive customer questions.",
    solution: [
      "AI chatbot integrated with the website",
      "Knowledge base built from company documents and FAQs",
      "Context-aware responses using RAG (retrieval-augmented generation)",
      "Support ticket creation from conversations",
      "Human agent escalation when needed",
      "Full conversation history",
    ],
    benefits: [
      "Can automate answers to repetitive queries",
      "24/7 customer assistance",
      "Can reduce support-team workload",
    ],
    technologies: ["PHP", "Laravel", "MySQL", "OpenAI API", "Embeddings", "Vector Database", "RAG"],
    imageBase: "/images/use-cases/02-ai-customer-support-agent",
    imageFile: "public/images/use-cases/02-ai-customer-support-agent.jpg",
    width: 1470,
    height: 919,
    alt: "Illustrative dashboard for an example AI customer support agent",
    widths: [720, 1080, 1470],
    serviceHref: "/services/ai-agent-development/",
    serviceLabel: "Explore our AI agent development services",
    layout: "image-right",
    accent: "navy",
  },
  {
    id: "workflow-automation",
    title: "AI Business Workflow Automation",
    problem:
      "Businesses handle repetitive manual tasks across emails, customer requests, registrations, and data processing.",
    solution: [
      "AI-powered request classification",
      "Automated email processing",
      "Conditional workflow execution",
      "API integrations between existing systems",
      "Automatic database updates",
      "Automated notifications",
      "Human approval step for sensitive actions",
    ],
    benefits: [
      "Can automate repetitive processes",
      "Can connect different business systems",
      "Can reduce manual intervention",
    ],
    technologies: ["PHP", "Laravel", "MySQL", "OpenAI API", "n8n", "REST APIs", "Webhooks"],
    imageBase: "/images/use-cases/05-ai-business-workflow-automation",
    imageFile: "public/images/use-cases/05-ai-business-workflow-automation.jpg",
    width: 2309,
    height: 1299,
    alt: "Illustrative dashboard for an example AI business workflow automation solution",
    widths: [800, 1400, 2309],
    serviceHref: "/services/ai-automation/",
    serviceLabel: "Explore our AI automation services",
    layout: "image-left",
    accent: "plum",
  },
  {
    id: "invoice-processing",
    title: "AI Invoice & Document Processing",
    problem:
      "Businesses manually enter customer names, invoice numbers, dates, taxes, and amounts from invoices.",
    solution: [
      "PDF and image document upload",
      "AI-based document understanding",
      "Automatic data extraction",
      "Field validation and MySQL database storage",
      "Invoice reporting dashboard",
    ],
    benefits: ["Can reduce manual data entry", "Can speed up document processing", "Can improve data management"],
    technologies: ["PHP", "Laravel", "MySQL", "OCR", "OpenAI Vision API", "REST APIs"],
    imageBase: "/images/use-cases/04-ai-invoice-document-processing",
    imageFile: "public/images/use-cases/04-ai-invoice-document-processing.jpg",
    width: 1290,
    height: 860,
    alt: "Illustrative dashboard for an example AI invoice and document processing solution",
    widths: [720, 1080, 1290],
    serviceHref: "/services/enterprise-software-development/",
    serviceLabel: "Explore our enterprise software services",
    layout: "band",
    accent: "magenta",
  },
];
