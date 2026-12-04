/**
 * Client reviews from Fiverr + Freelancer marketplace work delivered by QNVO Technologies.
 * Quotes are word-for-word from QNVO_Client_Reviews_For_Cursor.md (2026-12-05).
 * Do not invent reviews, gig titles, or reviewer photos.
 */

export type ClientReview = {
  id: string;
  authorName: string;
  authorCountry: string;
  rating: number;
  /** Gig / project title — omit from UI when undefined */
  projectTitle?: string;
  body: string;
  postedLabel: string;
  /** Approximate ISO date for schema only */
  datePublished: string;
  skills?: string[];
  note?: string;
  duration?: string;
  source: "fiverr" | "freelancer";
  sourceLabel: string;
  /** Public path under /reviews/avatars/ — omit for initials fallback */
  avatarSrc?: string;
};

export const fiverrAggregate = {
  ratingValue: 4.9,
  reviewCount: 8,
  bestRating: 5,
  worstRating: 1,
} as const;

export const freelancerAggregate = {
  ratingValue: 5,
  reviewCount: 3,
  bestRating: 5,
  worstRating: 1,
} as const;

/** Combined published marketplace reviews on this site */
export const reviewAggregate = {
  ratingValue: Number((((fiverrAggregate.ratingValue * 8) + (freelancerAggregate.ratingValue * 3)) / 11).toFixed(1)),
  reviewCount: 11,
  bestRating: 5,
  worstRating: 1,
} as const;

export const clientReviews: ClientReview[] = [
  {
    id: "f1-mhaseebadil",
    authorName: "mhaseebadil",
    authorCountry: "Pakistan",
    rating: 5,
    body: "Great experience. Professional, easy to communicate with, and delivered the work before the deadline. Highly recommended!",
    postedLabel: "5 months ago",
    datePublished: "2026-07-01",
    duration: "2 days",
    source: "fiverr",
    sourceLabel: "Fiverr",
    avatarSrc: "/reviews/avatars/mhaseebadil.png",
  },
  {
    id: "f2-sbarrow313-a",
    authorName: "sbarrow313",
    authorCountry: "United States",
    rating: 5,
    projectTitle: "Full Stack Web Applications",
    body: "I would highly recommend them",
    postedLabel: "9 months ago",
    datePublished: "2026-03-01",
    duration: "3 days",
    note: "Ongoing collaboration",
    source: "fiverr",
    sourceLabel: "Fiverr",
  },
  {
    id: "f3-sbarrow313-b",
    authorName: "sbarrow313",
    authorCountry: "United States",
    rating: 5,
    body: "I would definitely work with them again.",
    postedLabel: "9 months ago",
    datePublished: "2026-03-01",
    duration: "8 days",
    note: "Ongoing collaboration",
    source: "fiverr",
    sourceLabel: "Fiverr",
  },
  {
    id: "f4-peargentinocn",
    authorName: "peargentinocn",
    authorCountry: "Brazil",
    rating: 5,
    body: "Excelente profissional! Irei trabalhar com ele mais vezes!",
    postedLabel: "1 year ago",
    datePublished: "2025-12-01",
    duration: "2 days",
    source: "fiverr",
    sourceLabel: "Fiverr",
    avatarSrc: "/reviews/avatars/peargentinocn.png",
  },
  {
    id: "f5-andreaswalsdorf",
    authorName: "andreaswalsdorf",
    authorCountry: "Germany",
    rating: 4.7,
    body: "Gutes miteinander. Gute Kommunikation. Gut Gelöst und alles zur Vollen Zufriedenheit gelöst. Gerne beauftrage ich erneut beiBedarf.",
    postedLabel: "1 year ago",
    datePublished: "2025-12-01",
    duration: "8 days",
    source: "fiverr",
    sourceLabel: "Fiverr",
    avatarSrc: "/reviews/avatars/andreaswalsdorf.png",
  },
  {
    id: "f6-aazazraza",
    authorName: "aazazraza",
    authorCountry: "United Kingdom",
    rating: 5,
    projectTitle: "Full Stack Web Applications",
    body: "Great experience! The project was completed on time, and the quality exceeded my expectations. Communication was very smooth. Highly recommend!",
    postedLabel: "1 year ago",
    datePublished: "2025-12-01",
    duration: "5 days",
    source: "fiverr",
    sourceLabel: "Fiverr",
    avatarSrc: "/reviews/avatars/aazazraza.png",
  },
  {
    id: "f7-rdifiver",
    authorName: "rdifiver",
    authorCountry: "United States",
    rating: 5,
    body: "fast and attentive, thank you",
    postedLabel: "3 years ago",
    datePublished: "2023-12-01",
    duration: "2 days",
    source: "fiverr",
    sourceLabel: "Fiverr",
  },
  {
    id: "f8-fentsolution",
    authorName: "fentsolution",
    authorCountry: "United States",
    rating: 4.3,
    body: "He got the job done. I am happy to have the designs. Thank you for your time.",
    postedLabel: "3 years ago",
    datePublished: "2023-12-01",
    source: "fiverr",
    sourceLabel: "Fiverr",
  },
  {
    id: "r1-mateusz",
    authorName: "Mateusz",
    authorCountry: "United Kingdom",
    rating: 5,
    projectTitle: "Change player on the website",
    body: "5 stars for trying.",
    postedLabel: "About 4 years ago",
    datePublished: "2022-01-01",
    skills: ["PHP", "JavaScript", "HTML", "Node.js", "AngularJS"],
    source: "freelancer",
    sourceLabel: "Freelancer",
  },
  {
    id: "r2-marco",
    authorName: "Marco",
    authorCountry: "Italy",
    rating: 5,
    projectTitle: "URGENT! issue on Mysql",
    body: "very kind and collaborative coder, he goes far beyond initial request",
    postedLabel: "About 4 years ago",
    datePublished: "2022-01-01",
    skills: ["PHP", "Linux", "SQL", "MySQL", "Database Administration"],
    source: "freelancer",
    sourceLabel: "Freelancer",
  },
  {
    id: "r3-waylon",
    authorName: "Waylon",
    authorCountry: "Spain",
    rating: 5,
    projectTitle: "Add to Cart Button in Prestashop product list page for mobile",
    body: "Finish a good job. Delivered on time.",
    postedLabel: "About 6 years ago",
    datePublished: "2020-01-01",
    skills: ["PHP", "CSS", "eCommerce", "Prestashop", "HTML"],
    source: "freelancer",
    sourceLabel: "Freelancer",
  },
];

/**
 * Initials from first + last name (1 letter each).
 * Single token / handle → first 2 letters.
 */
export function initialsFor(name: string): string {
  const parts = name.trim().split(/[\s._-]+/).filter(Boolean);
  if (!parts.length) return "QN";
  if (parts.length === 1) {
    const token = parts[0]!;
    return token.slice(0, 2).toUpperCase();
  }
  return `${parts[0]![0] ?? ""}${parts[1]![0] ?? ""}`.toUpperCase();
}
