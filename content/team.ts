export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  focus: string;
  summary: string;
  location: string;
  linkedin: string;
  image: string;
  /** CSS object-position — keeps the face visible in cropped frames. */
  facePosition?: string;
  /** Founding / homepage strip (order matters). */
  featured?: boolean;
  skills: string[];
};

/**
 * Public team profiles sourced from the LinkedIn URLs and CV pages provided
 * for this site. Summaries stay factual — no invented client counts or awards.
 */
export const teamMembers: TeamMember[] = [
  {
    slug: "abid-nazir",
    name: "Abid Nazir",
    role: "Web Development Lead",
    focus: "Full-stack web & delivery",
    summary:
      "Full-stack web developer leading front-end and web delivery work. Experience spanning SPS web leadership, product-facing interfaces, and written scopes for custom software.",
    location: "Islamabad, Pakistan",
    linkedin: "https://www.linkedin.com/in/abid-nazir-94b489189/",
    image: "/team/abid-nazir.jpg",
    facePosition: "center 14%",
    featured: true,
    skills: ["Web development", "Front-end", "Custom software", "Team lead"],
  },
  {
    slug: "usama-khalid",
    name: "Usama Khalid",
    role: "Project Lead — AI & Full-Stack",
    focus: "AI automation & platform delivery",
    summary:
      "Senior software engineer leading AI automation and full-stack projects. Designs multi-step agent workflows with tool calling, validation, human approvals and secure API integrations.",
    location: "Punjab, Pakistan",
    linkedin: "https://www.linkedin.com/in/usama-khalid-673308143/",
    image: "/team/usama-khalid.jpg",
    facePosition: "center 24%",
    featured: true,
    skills: ["AI agents", "Full-stack", "APIs & security", "Team lead"],
  },
  {
    slug: "zeeshan-zulfiqar",
    name: "Zeeshan Zulfiqar",
    role: "Cloud & AI Practice Lead",
    focus: "Cloud, DevOps & agentic programs",
    summary:
      "Leads cloud growth and practice building across public cloud, hybrid cloud, DevOps and internal automation. Mentors AI-agent internship tracks and ships enterprise delivery work.",
    location: "Islamabad, Pakistan",
    linkedin: "https://www.linkedin.com/in/iam-zeeshan-zulfiqar/",
    image: "/team/zeeshan-zulfiqar.jpg",
    facePosition: "center 88%",
    featured: true,
    skills: ["Cloud", "DevOps", "IBM / Azure", "Agentic AI mentoring"],
  },
  {
    slug: "muhammad-shahbaz",
    name: "Muhammad Shahbaz",
    role: "Lead AI Developer",
    focus: "AI agents & product engineering",
    summary:
      "Builds AI agents, enterprise workflow automation and full-stack products. Leads digital AI coworker programs and has shipped voice, WhatsApp and multi-agent systems from idea to production.",
    location: "Islamabad, Pakistan",
    linkedin: "https://www.linkedin.com/in/shahbaz-shz32190/",
    image: "/team/muhammad-shahbaz.jpg",
    facePosition: "center 20%",
    skills: ["AI agents", "Next.js", "LLM orchestration", "Voice AI"],
  },
  {
    slug: "saira-maryum",
    name: "Saira Maryum",
    role: "Web Developer",
    focus: "PHP, HTML/CSS & product UI",
    summary:
      "Web developer with hands-on experience in PHP, HTML, CSS and Bootstrap-based interfaces. Builds and maintains production web surfaces with a practical delivery mindset.",
    location: "Lahore, Pakistan",
    linkedin: "https://www.linkedin.com/in/saira-maryum-2320a4168/",
    image: "/team/saira-maryum.jpg",
    facePosition: "center 22%",
    skills: ["PHP", "HTML/CSS", "Bootstrap", "Web UI"],
  },
  {
    slug: "ammar-zaib",
    name: "Ammar Zaib",
    role: "Senior Cloud & Infrastructure Engineer",
    focus: "Multi-cloud, Kubernetes & DR",
    summary:
      "Designs and runs scalable cloud and hybrid infrastructure across Azure, AWS and IBM Cloud. Strong focus on Terraform, Kubernetes, CI/CD, observability and disaster recovery.",
    location: "Rawalpindi, Pakistan",
    linkedin: "https://www.linkedin.com/in/ammar-zaib/",
    image: "/team/ammar-zaib.png",
    facePosition: "center 18%",
    skills: ["Azure / AWS / IBM", "Kubernetes", "Terraform", "Disaster recovery"],
  },
  {
    slug: "talha-kaleem",
    name: "Talha Kaleem",
    role: "IT / Cloud Support Engineer",
    focus: "Cloud support & Kubernetes ops",
    summary:
      "Certified Kubernetes Administrator supporting cloud platforms and day-to-day infrastructure operations. Brings practical IT and cloud-support experience across production environments.",
    location: "Islamabad, Pakistan",
    linkedin: "https://www.linkedin.com/in/talha-kaleem-067108171/",
    image: "/team/talha-kaleem.jpg",
    facePosition: "center 20%",
    skills: ["Kubernetes (CKA)", "Cloud support", "IBM Cloud", "Operations"],
  },
  {
    slug: "mubashir-naeem",
    name: "Mubashir Naeem",
    role: "Senior Cloud Engineer",
    focus: "DevOps, CI/CD & cloud platforms",
    summary:
      "Cloud and DevOps engineer focused on infrastructure automation, CI/CD and mentoring. Delivers multi-cloud operations work and leads DevOps internship tracks.",
    location: "Islamabad / remote",
    linkedin: "https://www.linkedin.com/in/mubashirnaeem/",
    image: "/team/mubashir-naeem.jpg",
    facePosition: "center 18%",
    skills: ["DevOps", "CI/CD", "Docker / K8s", "Cloud architecture"],
  },
  {
    slug: "amna-ijaz",
    name: "Amna Ijaz",
    role: "AI & Software Engineer",
    focus: "Agentic AI, blockchain & research",
    summary:
      "Software engineer working on AI tooling and agentic environments, with published research on blockchain-enabled smart contracts for healthcare and strong certification depth in watsonx and modern AI.",
    location: "Islamabad, Pakistan",
    linkedin: "https://www.linkedin.com/in/-amnaejaz/",
    image: "/team/amna-ijaz.jpg",
    facePosition: "center 22%",
    skills: ["Agentic AI", "Python", "Blockchain", "watsonx"],
  },
  {
    slug: "arslan-ijaz",
    name: "Arslan Ijaz",
    role: "Software & Data Engineer",
    focus: "AI products & data platforms",
    summary:
      "Computer Science graduate building AI-assisted healthcare and data products. Hands-on with deep learning for medical imaging, Snowflake data engineering and modern full-stack delivery.",
    location: "Rawalpindi, Pakistan",
    linkedin: "https://www.linkedin.com/in/arslan-ijaz-03806a294/",
    image: "/team/arslan-ijaz.jpg",
    facePosition: "35% 28%",
    skills: ["Machine learning", "Data engineering", "React / Nest", "Snowflake"],
  },
];

export function featuredTeam(limit = 3): TeamMember[] {
  const featured = teamMembers.filter((member) => member.featured);
  return (featured.length ? featured : teamMembers).slice(0, limit);
}
