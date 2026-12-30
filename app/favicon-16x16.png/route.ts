import { NextRequest } from "next/server";
import { servePublicRootFile } from "@/lib/serve-public-root";

export const dynamic = "force-dynamic";

export function GET(request: NextRequest) {
  return servePublicRootFile(request, "favicon-16x16.png", "image/png", "public, max-age=31536000, immutable");
}
