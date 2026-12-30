import { NextRequest } from "next/server";
import { servePublicRootFile } from "@/lib/serve-public-root";

export const dynamic = "force-dynamic";

export function GET(request: NextRequest) {
  return servePublicRootFile(request, "android-chrome-512x512.png", "image/png", "public, max-age=31536000, immutable");
}
