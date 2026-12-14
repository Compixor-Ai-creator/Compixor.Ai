import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { SITE_HOST } from '@/lib/config';

export function middleware(request: NextRequest) {
  const host = (request.headers.get('host') || '').toLowerCase();

  // Redirect old Vercel deployment domain to the canonical domain
  // (www <-> apex canonical redirect is handled in Vercel Domains settings to prevent loops)
  if (
    host === 'compixor-ai.vercel.app' ||
    host.endsWith('.compixor-ai.vercel.app')
  ) {
    const url = request.nextUrl.clone();
    url.protocol = 'https';
    url.host = SITE_HOST;
    url.port = '';
    return NextResponse.redirect(url, 308);
  }

  const response = NextResponse.next();
  const requestId = request.headers.get('x-request-id') || crypto.randomUUID();
  response.headers.set('X-Request-ID', requestId);
  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except internal static assets and files with extensions:
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico, robots.txt, sitemap.xml, manifest.json, and any *.* asset
     */
    '/((?!_next/static|_next/image|favicon\\.ico|robots\\.txt|sitemap\\.xml|manifest\\.json|.*\\..*).*)',
  ],
};
