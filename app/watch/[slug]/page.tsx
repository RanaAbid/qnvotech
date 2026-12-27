import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta } from "@/components/Cta";
import { StructuredData } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Container } from "@/components/ui";
import { extraWatchVideoBySlug, extraWatchVideoSlugs } from "@/content/watch-videos";
import { breadcrumbNode, pageMetadata, videoObjectNode, webPageNode } from "@/lib/seo";
import { absoluteUrl, siteUrl } from "@/lib/site";
import { contactHref } from "@/lib/contact-links";
import type { Metadata } from "next";
import "@/app/services-film.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return extraWatchVideoSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const video = extraWatchVideoBySlug(slug);
  if (!video) return {};
  const posterUrl = `${siteUrl}${video.thumbnailPath}`;
  const filmUrl = `${siteUrl}${video.contentPath}`;
  const meta = pageMetadata({
    title: video.seoTitle,
    description: video.description,
    path: video.path,
  });
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: "video.other",
      url: absoluteUrl(video.path),
      videos: [
        {
          url: filmUrl,
          secureUrl: filmUrl,
          type: "video/mp4",
          width: video.width,
          height: video.height,
        },
      ],
      images: [
        {
          url: posterUrl,
          width: video.width,
          height: video.height,
          alt: video.thumbnailAlt,
        },
      ],
    },
    twitter: {
      ...meta.twitter,
      card: "summary_large_image",
      images: [{ url: posterUrl, alt: video.thumbnailAlt }],
    },
  };
}

export default async function ExtraWatchPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const video = extraWatchVideoBySlug(slug);
  if (!video) notFound();

  const filmUrl = `${siteUrl}${video.contentPath}`;
  const posterUrl = `${siteUrl}${video.thumbnailPath}`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services film", path: "/watch/" },
    { name: video.title, path: video.path },
  ];

  return (
    <>
      <link rel="preload" as="image" href={video.thumbnailPath} fetchPriority="high" />
      <StructuredData
        data={[
          breadcrumbNode(crumbs),
          webPageNode({
            name: video.title,
            description: video.description,
            path: video.path,
          }),
          videoObjectNode({
            name: video.title,
            description: video.description,
            path: video.path,
            contentUrl: filmUrl,
            thumbnailUrl: posterUrl,
            uploadDate: video.uploadDate,
            duration: video.durationIso,
            embedUrl: filmUrl,
            transcript: video.transcript.join(" "),
          }),
        ]}
      />
      <div className="watch-film">
        <section className="services-film watch-stage" aria-labelledby="watch-title">
          <Container>
            <Breadcrumbs items={crumbs} />
            <div className="watch-stage-head">
              <div>
                <h1 id="watch-title" className="watch-stage-title">
                  {video.heading}
                </h1>
                <p className="watch-stage-lede">{video.lede}</p>
              </div>
              <p className="watch-stage-meta">
                <span>{video.durationLabel}</span>
                <span>Watch page</span>
              </p>
            </div>
            <div id="watch-player" className="watch-stage-player">
              <div className="product-demo">
                <div className="product-demo-frame">
                  <video
                    className="product-demo-video"
                    controls
                    playsInline
                    preload="metadata"
                    poster={video.thumbnailPath}
                    width={video.width}
                    height={video.height}
                    aria-label={video.title}
                  >
                    <source src={video.contentPath} type="video/mp4" />
                  </video>
                </div>
                <p className="product-demo-caption">{video.title}</p>
              </div>
            </div>
          </Container>
        </section>
        <section className="watch-script" aria-labelledby="watch-script-title">
          <Container>
            <h2 id="watch-script-title">On-screen text</h2>
            <p className="watch-note">
              These lines follow the video in order. They describe what appears on screen. They are not a client list, a
              quote, or a ranking promise.
            </p>
            <ul>
              {video.transcript.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <h2 id="watch-note-title">About this video</h2>
            <p className="watch-note">{video.note}</p>
            <p className="watch-note">
              Related page:{" "}
              <Link href={video.relatedHref} className="font-semibold text-blue underline decoration-blue/40 underline-offset-[0.18em]">
                {video.relatedLabel}
              </Link>
              . The services film is on the{" "}
              <Link href="/watch/" className="font-semibold text-blue underline decoration-blue/40 underline-offset-[0.18em]">
                services film page
              </Link>
              .
            </p>
          </Container>
        </section>
      </div>
      <Cta contactHref={contactHref({ topic: "services" })} />
    </>
  );
}
