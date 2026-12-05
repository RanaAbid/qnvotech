import { contactServiceLabel, contactServiceValues } from "@/lib/contact-options";
import { productBySlug } from "@/content/products";
import { getIndustry } from "@/content/industries";

export type ContactPrefill = {
  serviceInterest: string;
  message: string;
  contextLabel: string;
};

type ContactLinkInput = {
  service?: string;
  product?: string;
  industry?: string;
  /** Free-form page context: technologies, pricing, partners, reviews, about, process, case-studies, faq, resources, insights */
  topic?: string;
};

const serviceValues = new Set(contactServiceValues());

const topicCopy: Record<string, { label: string; message: string }> = {
  technologies: {
    label: "Technologies",
    message: "I am writing from the Technologies page. I would like to discuss tools and stack choices for a project.",
  },
  pricing: {
    label: "Pricing",
    message: "I am writing after reviewing the Pricing page. I would like to discuss scope and next steps for a project.",
  },
  partners: {
    label: "Partners",
    message: "I am writing from the Partners page about a possible partnership or referral conversation.",
  },
  reviews: {
    label: "Reviews",
    message: "I am writing after reading client reviews. I would like to discuss a similar project.",
  },
  about: {
    label: "About",
    message: "I am writing from the About page. I would like to discuss working with QNVO Technologies.",
  },
  process: {
    label: "How we deliver",
    message: "I am writing after reading How we deliver. I would like to discuss a project and the delivery process.",
  },
  "case-studies": {
    label: "Case studies",
    message: "I am writing after reading the case studies. I would like to discuss a similar engagement.",
  },
  faq: {
    label: "FAQ",
    message: "I am writing from the FAQ page. I have a question about working with QNVO Technologies.",
  },
  resources: {
    label: "Resources",
    message: "I am writing from the Resources page. I would like to discuss a project.",
  },
  insights: {
    label: "Insights",
    message: "I am writing after reading an insights article. I would like to discuss this topic for our team.",
  },
  products: {
    label: "Products",
    message: "I am writing from the Products page. I would like to discuss product access or a related project.",
  },
  services: {
    label: "Services",
    message: "I am writing from the Services catalogue. I would like to discuss which service fits our needs.",
  },
  industries: {
    label: "Industries",
    message: "I am writing from the Industries page. I would like to discuss work for our sector.",
  },
};

function firstParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0]?.trim() ?? "";
  return value?.trim() ?? "";
}

/** Build /contact/ with context query params for form prefill. */
export function contactHref(input: ContactLinkInput = {}): string {
  const params = new URLSearchParams();
  if (input.service) params.set("service", input.service);
  if (input.product) params.set("product", input.product);
  if (input.industry) params.set("industry", input.industry);
  if (input.topic) params.set("topic", input.topic);
  const query = params.toString();
  return query ? `/contact/?${query}` : "/contact/";
}

export function resolveContactPrefill(
  searchParams: Record<string, string | string[] | undefined> | URLSearchParams,
): ContactPrefill {
  const get = (key: string) =>
    searchParams instanceof URLSearchParams ? (searchParams.get(key)?.trim() ?? "") : firstParam(searchParams[key]);

  const service = get("service");
  const productSlug = get("product");
  const industrySlug = get("industry");
  const topic = get("topic");

  let serviceInterest = "";
  let message = "";
  let contextLabel = "";

  if (service && serviceValues.has(service)) {
    serviceInterest = service;
    const label = contactServiceLabel(service);
    contextLabel = label;
    message = `I am interested in ${label}. Please review whether this service fits what we need and tell me the next step.`;
  }

  if (productSlug) {
    const product = productBySlug(productSlug);
    if (product) {
      contextLabel = product.name;
      if (!serviceInterest) serviceInterest = "general";
      message = `I am writing about ${product.name}. I would like to discuss access, fit for our team, or a related project.`;
    }
  }

  if (industrySlug) {
    const industry = getIndustry(industrySlug);
    if (industry) {
      contextLabel = industry.title;
      if (!serviceInterest) serviceInterest = "general";
      message = `I am writing about the ${industry.title} industry page. Here is our sector context and what is not working today:`;
    }
  }

  if (!message && topic && topicCopy[topic]) {
    contextLabel = topicCopy[topic].label;
    message = topicCopy[topic].message;
    if (!serviceInterest) serviceInterest = "general";
  }

  return { serviceInterest, message, contextLabel };
}
