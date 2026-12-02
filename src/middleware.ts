import { NextRequest, NextResponse } from "next/server";
import { HOME_ONLY_PREVIEW } from "@/config/siteConfig";

const STATIC_ASSET_EXTENSIONS =
  /\.(?:png|jpe?g|webp|gif|svg|ico|avif|css|js|mjs|map|woff2?|ttf|otf|eot|pdf|mp4|webm|ogg|json|xml|txt)$/i;

export function middleware(request: NextRequest) {
  if (!HOME_ONLY_PREVIEW) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;

  // Always allow the Homepage
  if (pathname === "/") {
    return NextResponse.next();
  }

  // Always allow API routes, Next.js internals, and static assets
  if (
    pathname === "/api" ||
    pathname.startsWith("/api/") ||
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/images/") ||
    pathname.startsWith("/pdf/") ||
    pathname.startsWith("/videos/") ||
    pathname === "/favicon.ico" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    STATIC_ASSET_EXTENSIONS.test(pathname)
  ) {
    return NextResponse.next();
  }

  // Temporarily redirect all inner page requests (direct URLs & nav clicks) to /
  const homeUrl = new URL("/", request.url);
  return NextResponse.redirect(homeUrl, 307);
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, robots.txt, sitemap.xml
     */
    "/((?!api|_next/static|_next/image|favicon\\.ico|robots\\.txt|sitemap\\.xml).*)",
  ],
};
