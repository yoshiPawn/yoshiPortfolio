import { NextResponse, type NextRequest } from "next/server";
import { works } from "@/data/works";

const knownSlugs = new Set(works.map((w) => w.slug));

/**
 * Work detail pages stream their content, so an unknown slug would otherwise be
 * answered with "200 + noindex". Checking here returns a real 404 status.
 */
export function proxy(request: NextRequest) {
  const slug = decodeURIComponent(request.nextUrl.pathname.split("/")[2] ?? "");
  if (slug && !knownSlugs.has(slug)) {
    return NextResponse.rewrite(new URL("/__record-not-found", request.url));
  }
}

export const config = {
  matcher: "/works/:slug",
};
