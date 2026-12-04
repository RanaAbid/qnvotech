import type { Metadata } from "next";
import { notFound } from "next/navigation";

/** Team page temporarily unpublished — restore the previous page content when ready to show again. */
export const metadata: Metadata = {
  title: "Page Not Found on This Site | QNVO Technologies",
  robots: { index: false, follow: false },
};

export default function TeamPage() {
  notFound();
}
