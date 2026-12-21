import { Cta } from "@/components/Cta";
import { StructuredData } from "@/components/JsonLd";
import { WatchFilm, type WatchChapter } from "@/components/WatchFilm";
import { pageMetadata, videoObjectNode, webPageNode, breadcrumbNode } from "@/lib/seo";
import { siteUrl } from "@/lib/site";
import { contactHref } from "@/lib/contact-links";
import "@/app/services-film.css";

const title = "QNVO Services Film | QNVO Technologies";
const description =
  "Watch the 55-second QNVO Technologies services film: service tracks, products, written scope, and how a project conversation starts.";

const filmUrl = `${siteUrl}/videos/qnvo-services-film.mp4`;
const posterUrl = `${siteUrl}/images/qnvo-services-film.jpg`;

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Services film", path: "/watch/" },
];

const chapters: WatchChapter[] = [
  {
    label: "Opening",
    time: 0,
    lines: [
      "Big promises are easy. Clear scope is rare.",
      "QNVO Technologies. Technology services for Web and Cloud.",
    ],
  },
  {
    label: "Service tracks",
    time: 9.4,
    lines: [
      "Automate. AI agents, AI automation, Machine learning.",
      "Build. Web, Ecommerce, Enterprise software, ERP.",
      "Secure. Cloud and DevOps, Cybersecurity, Backup.",
      "Grow. Technical SEO, Digital marketing.",
    ],
  },
  {
    label: "One team",
    time: 15.1,
    lines: ["One team. Five service tracks.", "The film then shows the line “23 service areas.”"],
  },
  {
    label: "Products",
    time: 25.6,
    lines: [
      "A QNVO Link screen: bounded tasks, approved data, a person reviewing the result.",
      "Our own products, including a WhatsApp voice screen.",
      "Eight products of our own.",
    ],
  },
  {
    label: "Written scope",
    time: 31.8,
    lines: [
      "Delivery starts with Discover, then a written scope. Clarity before code.",
      "No invented client lists. No ranking guarantees. Just what’s agreed.",
      "Fees, timelines and deliverables belong in a written agreement.",
      "Your sector, for teams in the United States, United Kingdom, Middle East and Pakistan.",
      "What you’re building. Services and products.",
    ],
  },
  {
    label: "Close",
    time: 50.2,
    lines: ["Discuss your project. qnvotech.com · info@qnvotech.com. A message starts a conversation, not a quote."],
  },
];

const transcriptLines = chapters.flatMap((chapter) => chapter.lines);

export const metadata = pageMetadata({
  title,
  description,
  path: "/watch/",
});

export default function WatchPage() {
  return (
    <>
      <StructuredData
        data={[
          breadcrumbNode(crumbs),
          webPageNode({
            name: "QNVO services film",
            description,
            path: "/watch/",
          }),
          videoObjectNode({
            name: "QNVO Technologies services film",
            description:
              "A 55-second film from QNVO Technologies covering service tracks, its own products, written scope, and how a project conversation starts.",
            path: "/watch/",
            contentUrl: filmUrl,
            thumbnailUrl: posterUrl,
            uploadDate: "2026-12-21",
            duration: "PT55S",
            embedUrl: `${siteUrl}/watch/`,
            transcript: transcriptLines.join(" "),
          }),
        ]}
      />
      <WatchFilm chapters={chapters} />
      <Cta contactHref={contactHref({ topic: "services" })} />
    </>
  );
}
