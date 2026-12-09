import { NextResponse, type NextRequest } from 'next/server';

// One canonical origin for search engines: https, no www.
// betterwaymortgages.com stays live (see src/data/site.ts) but gets the same cleanup.
const OWN_HOSTS = /(^|\.)betterwaymortgages\.(ae|com)$/i;

export function middleware(request: NextRequest) {
  const host = (request.headers.get('host') || '').split(':')[0].toLowerCase();
  if (!OWN_HOSTS.test(host)) return NextResponse.next();

  const proto = (request.headers.get('x-forwarded-proto') || request.nextUrl.protocol.replace(':', '')).split(',')[0].trim();
  const bareHost = host.replace(/^www\./, '');
  if (proto === 'https' && bareHost === host) return NextResponse.next();

  const url = new URL(request.url);
  url.protocol = 'https:';
  url.host = bareHost;
  url.port = '';
  return NextResponse.redirect(url, 301);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image).*)'],
};
