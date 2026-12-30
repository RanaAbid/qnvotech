import { NextRequest } from "next/server";
import { servePublicRootFile } from "@/lib/serve-public-root";

export const dynamic = "force-dynamic";

export function GET(request: NextRequest) {
  return servePublicRootFile(request, "llms.txt", "text/plain; charset=utf-8", "public, max-age=0, must-revalidate");
}
