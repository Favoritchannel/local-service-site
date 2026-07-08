/**
 * Edge middleware — Accept-based markdown content negotiation.
 *
 * When a request prefers `text/markdown` (e.g. an AI agent fetching
 * a page for context), we rewrite to the pre-built `/_md/{path}.md`
 * variant. HTML stays default for browsers. Internal paths and
 * static assets pass through.
 */

import { NextResponse, type NextRequest } from "next/server";

export const config = {
  matcher: [
    "/",
    "/house-cleaning",
    "/upholstery-cleaning",
    "/about",
    "/contact",
    "/reviews",
    "/blog",
    "/blog/:slug",
    "/locations",
    "/locations/:city",
    "/services/:slug",
  ],
};

const STATIC_EXT = /\.(md|txt|json|xml|css|js|png|jpg|jpeg|webp|avif|svg|ico)$/i;
const BYPASS_PREFIX = [
  "/api",
  "/_next",
  "/.well-known",
  "/_md",
];

export default function middleware(request: NextRequest) {
  const accept = (request.headers.get("accept") || "").toLowerCase();
  // Only intercept if client asked for markdown explicitly.
  if (!accept.includes("text/markdown")) return NextResponse.next();

  const { pathname } = request.nextUrl;
  if (STATIC_EXT.test(pathname)) return NextResponse.next();
  if (BYPASS_PREFIX.some((p) => pathname === p || pathname.startsWith(p + "/"))) {
    return NextResponse.next();
  }

  // Map path → /_md variant
  const mdPath =
    pathname === "/" || pathname === ""
      ? "/_md/index.md"
      : `/_md${pathname.replace(/\/$/, "")}.md`;

  const target = request.nextUrl.clone();
  target.pathname = mdPath;
  return NextResponse.rewrite(target);
}
