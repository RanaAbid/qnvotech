/**
 * Dedicated watch pages for videos that also appear as supporting media elsewhere.
 * Google indexes a video only when the watch page's main purpose is that single video.
 */

export type WatchVideo = {
  slug: string;
  path: string;
  title: string;
  seoTitle: string;
  description: string;
  heading: string;
  lede: string;
  note: string;
  relatedHref: string;
  relatedLabel: string;
  contentPath: string;
  thumbnailPath: string;
  thumbnailAlt: string;
  durationSeconds: number;
  durationIso: string;
  durationLabel: string;
  uploadDate: string;
  width: number;
  height: number;
  transcript: string[];
};

export const extraWatchVideos: WatchVideo[] = [
  {
    slug: "process",
    path: "/watch/process/",
    title: "QNVO process reel",
    seoTitle: "QNVO Process Reel | QNVO Technologies",
    description:
      "Watch the 6-second QNVO process reel: a person typing at a dual-monitor workstation. The same clip sits behind the homepage process steps.",
    heading: "Watch the process reel",
    lede: "Six seconds of a workstation reel. The homepage uses this clip behind the written process steps. The live delivery page is /how-we-deliver/.",
    note: "This page exists so the reel can be watched on its own. It is not a client case, a ranking claim, or a substitute for a written scope.",
    relatedHref: "/how-we-deliver/",
    relatedLabel: "How we deliver",
    contentPath: "/videos/process-ambient.mp4",
    thumbnailPath: "/images/process-ambient.jpg",
    thumbnailAlt: "Hands typing at a dual-monitor workstation at dusk",
    durationSeconds: 6.04,
    durationIso: "PT6.04S",
    durationLabel: "0:06",
    uploadDate: "2026-11-11T00:00:00+00:00",
    width: 1280,
    height: 720,
    transcript: [
      "No spoken narration and no on-screen titles.",
      "Hands type on a keyboard in front of two monitors showing charts and code.",
      "A city skyline at dusk sits behind the desk.",
    ],
  },
  {
    slug: "qnvo-chat",
    path: "/watch/qnvo-chat/",
    title: "WhatsApp texts and calls walkthrough",
    seoTitle: "WhatsApp Walkthrough Video | QNVO Technologies",
    description:
      "Watch the 35-second walkthrough currently embedded on the QNVO Chat page: WhatsApp texts, a live call, and a Link inbox with operator takeover.",
    heading: "Watch the WhatsApp walkthrough",
    lede: "Thirty-five seconds of on-screen titles and product frames, including Texts. Calls. One AI., a WhatsApp call, and a Link inbox. The QNVO Chat product page embeds the same file.",
    note: "On-screen product frames are a walkthrough, not a customer recording, a quote, or a promise of results. Access and scope are discussed with QNVO Technologies.",
    relatedHref: "/products/qnvochat/",
    relatedLabel: "QNVO Chat product page",
    contentPath: "/videos/qnvo-chat-demo.mp4",
    thumbnailPath: "/images/qnvo-chat-demo.jpg",
    thumbnailAlt: "Walkthrough frame showing a WhatsApp call and Link AI transcript",
    durationSeconds: 34.6,
    durationIso: "PT34.6S",
    durationLabel: "0:35",
    uploadDate: "2026-11-24T00:00:00+00:00",
    width: 1920,
    height: 1080,
    transcript: [
      "Opening titles: Texts. Calls. One AI. Link · on your WhatsApp. Two phones show a WhatsApp chat and a WhatsApp call.",
      "01 — AI messaging on WhatsApp. Replies in seconds. Answers customers in the same WhatsApp chat, on your number.",
      "02 — AI voice calls. Ask. Confirm. It calls. A ChatGPT prompt reads: Call Daniel and confirm his Friday pickup time.",
      "03 — Live on WhatsApp. A real call. Real answers. Link AI says the samples are ready and asks what time works on Friday.",
      "04 — One shared memory. The call carries into the chat. Friday after 2 PM.",
      "05 — Link inbox. Every chat and call. One inbox. Pause AI is available on the conversation.",
      "End card: Link by Qnvotech. Your AI. One WhatsApp call away. AI messaging, AI voice calls, transcripts in one inbox. Join the beta. qnvotech.com.",
    ],
  },
];

export function extraWatchVideoBySlug(slug: string): WatchVideo | undefined {
  return extraWatchVideos.find((video) => video.slug === slug);
}

export function extraWatchVideoSlugs(): string[] {
  return extraWatchVideos.map((video) => video.slug);
}
