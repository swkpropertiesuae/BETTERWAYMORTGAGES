// Server-only relay from the website to Betterway OS for the client portal, partner portal and online applications.
// Visitors only ever talk to the website; the OS stays the single place data is stored and checked.
import { createHmac } from 'node:crypto';
import { SITE } from '@/data/site';
import { clientIp } from '@/lib/api-guard';

/** Session cookies the OS sets for clients and partners. Only these are passed through, in either direction. */
export const OS_SESSION_COOKIES = ['bw_client_portal_session', 'bw_partner_session'] as const;

/** The OS refuses requests that skip Cloudflare unless they carry this shared secret (BW_CLOUDFLARE_EDGE_SECRET on both sides). */
export function osEdgeHeader(): Record<string, string> {
  const secret = process.env.BW_CLOUDFLARE_EDGE_SECRET?.trim();
  return secret ? { 'x-betterway-edge-secret': secret } : {};
}

export function osBaseUrl(): string {
  return (process.env.BW_OS_INTERNAL_URL || SITE.osUrl).replace(/\/$/, '');
}

function sign(value: string): string | null {
  const secret = process.env.BW_INTAKE_HMAC_SECRET?.trim();
  return secret ? createHmac('sha256', secret).update(value).digest('hex') : null;
}

/** Cookie header carrying only the OS session cookies from the visitor's request. */
export function osCookieHeader(req: Request): string {
  const raw = req.headers.get('cookie') || '';
  return raw
    .split(';')
    .map((c) => c.trim())
    .filter((c) => OS_SESSION_COOKIES.some((name) => c.startsWith(`${name}=`)))
    .join('; ');
}

/** Headers that let the OS apply rate limits and lockouts per visitor (signed, so the OS can trust them). */
export function relayHeaders(req: Request, body?: string): Record<string, string> {
  const headers: Record<string, string> = { Accept: 'application/json', ...osEdgeHeader() };
  const ip = clientIp(req);
  const ts = String(Date.now());
  const ipSig = /^[0-9a-fA-F:.]+$/.test(ip) ? sign(`${ip}|${ts}`) : null;
  if (ipSig) {
    headers['x-betterway-client-ip'] = ip;
    headers['x-betterway-relay-ts'] = ts;
    headers['x-betterway-relay-sig'] = ipSig;
  }
  const ua = req.headers.get('user-agent');
  if (ua) headers['x-betterway-client-ua'] = ua.slice(0, 240);
  const cookie = osCookieHeader(req);
  if (cookie) headers.cookie = cookie;
  if (body !== undefined) {
    const bodySig = sign(body);
    if (bodySig) headers['x-betterway-signature'] = `sha256=${bodySig}`;
  }
  return headers;
}

/** Copies the OS reply to the visitor: status, JSON body and only the OS session cookies. Never cached. */
export async function relayResponse(res: Response): Promise<Response> {
  const out = new Headers({ 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  for (const c of res.headers.getSetCookie?.() ?? []) {
    if (OS_SESSION_COOKIES.some((name) => c.startsWith(`${name}=`))) out.append('Set-Cookie', c);
  }
  const retry = res.headers.get('retry-after');
  if (retry) out.set('Retry-After', retry);
  // Statuses that may not carry a body (Response throws if given one).
  if (res.status === 204 || res.status === 205 || res.status === 304) {
    return new Response(null, { status: res.status, headers: out });
  }
  const text = await res.text();
  let body = text;
  try {
    JSON.parse(text);
  } catch {
    body = JSON.stringify({ error: res.ok ? 'Unexpected reply.' : 'Our system is not reachable right now. Please try again shortly.' });
  }
  return new Response(body, { status: res.status >= 500 ? 502 : res.status, headers: out });
}

export function relayUnavailable(): Response {
  return Response.json(
    { error: `Our system is not reachable right now. Please try again shortly, or call ${SITE.phone}.` },
    { status: 503, headers: { 'Cache-Control': 'no-store' } },
  );
}

/** Forwards one request to the OS with a timeout. */
export async function relayToOs(
  req: Request,
  osPath: string,
  init: { method: 'GET' | 'POST'; body?: string | FormData; signBody?: boolean; timeoutMs?: number },
): Promise<Response> {
  const isText = typeof init.body === 'string';
  const headers = relayHeaders(req, isText && init.signBody ? (init.body as string) : undefined);
  if (isText) headers['Content-Type'] = 'application/json';
  try {
    const res = await fetch(`${osBaseUrl()}${osPath}`, {
      method: init.method,
      headers,
      body: init.body,
      cache: 'no-store',
      redirect: 'manual',
      signal: AbortSignal.timeout(init.timeoutMs ?? 15000),
    });
    return await relayResponse(res);
  } catch {
    return relayUnavailable();
  }
}
