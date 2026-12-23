// Server-only: signed requests from the website to Betterway OS (leads and live chat). Visitors only ever talk to the
// website; the OS is the one place where data is stored and checked.
import { createHmac } from 'node:crypto';
import { SITE } from '@/data/site';
import { clientIp } from '@/lib/api-guard';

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
  if (body !== undefined) {
    const bodySig = sign(body);
    if (bodySig) headers['x-betterway-signature'] = `sha256=${bodySig}`;
  }
  return headers;
}
