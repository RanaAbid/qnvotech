import { NextRequest } from "next/server";
import { servePublicRootFile } from "@/lib/serve-public-root";

export const dynamic = "force-dynamic";

export function GET(request: NextRequest) {
  return servePublicRootFile(
    request,
    "og-default.png",
    "image/png",
    "public, max-age=86400, stale-while-revalidate=604800",
  );
}
