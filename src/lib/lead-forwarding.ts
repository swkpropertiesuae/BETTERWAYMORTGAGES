// Server-only helpers for /api/os/leads: backup delivery and server-side ad conversions.
import { createHash } from 'node:crypto';
import { SITE } from '@/data/site';

const sha256 = (v: string) => createHash('sha256').update(v).digest('hex');

/**
 * When Betterway OS cannot be reached, POST the same signed payload to BW_LEAD_FALLBACK_WEBHOOK_URL
 * (e.g. a Zapier / Make catch hook that e-mails info@ and writes a sheet row). Returns true on 2xx.
 */
export async function forwardToFallback(rawBody: string, headers: Record<string, string>): Promise<boolean> {
  const url = process.env.BW_LEAD_FALLBACK_WEBHOOK_URL;
  if (!url) return false;
  const safeHeaders: Record<string, string> = {};
  for (const [k, v] of Object.entries(headers)) {
    const lower = k.toLowerCase();
    // No Betterway signature or edge header may leave for a third-party webhook, or it could be replayed to the OS.
    if (lower.startsWith('x-betterway-') || lower === 'cookie' || lower === 'authorization') continue;
    safeHeaders[k] = v;
  }
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { ...safeHeaders, 'x-betterway-fallback': '1' },
      body: rawBody,
      signal: AbortSignal.timeout(4500),
    });
    return res.ok;
  } catch {
    return false;
  }
}

interface LeadForMeta {
  contactEmail?: string;
  contactPhone: string;
  contactName: string;
  eventId?: string;
  pageUrl?: string;
  topic?: string;
  userAgent?: string;
  country?: string;
  attribution?: { fbp?: string; fbc?: string };
}

/** Normalised phone digits with UAE default country code, as Meta requires before hashing. */
export function metaPhone(raw: string): string {
  let d = raw.replace(/\D/g, '');
  if (d.startsWith('00')) d = d.slice(2);
  else if (d.startsWith('05')) d = `971${d.slice(1)}`;
  return d;
}

/**
 * Meta Conversions API `Lead` event, de-duplicated against the browser Pixel by event_id.
 * Runs only when META_PIXEL_ID (or NEXT_PUBLIC_META_PIXEL_ID) and META_CAPI_ACCESS_TOKEN are set.
 * Personal data is SHA-256 hashed before it leaves the server.
 */
export async function sendMetaLeadEvent(lead: LeadForMeta, ip: string): Promise<void> {
  const pixelId = process.env.META_PIXEL_ID || process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const token = process.env.META_CAPI_ACCESS_TOKEN;
  if (!pixelId || !token) return;
  const [first, ...rest] = lead.contactName.trim().toLowerCase().split(/\s+/);
  const user_data: Record<string, unknown> = {
    ph: [sha256(metaPhone(lead.contactPhone))],
    fn: first ? [sha256(first)] : undefined,
    ln: rest.length ? [sha256(rest.join(' '))] : undefined,
    em: lead.contactEmail ? [sha256(lead.contactEmail.trim().toLowerCase())] : undefined,
    country: lead.country ? [sha256(lead.country.toLowerCase())] : undefined,
    client_ip_address: ip !== 'unknown' ? ip : undefined,
    client_user_agent: lead.userAgent,
    fbp: lead.attribution?.fbp,
    fbc: lead.attribution?.fbc,
  };
  const payload = {
    data: [
      {
        event_name: 'Lead',
        event_time: Math.floor(Date.now() / 1000),
        event_id: lead.eventId,
        action_source: 'website',
        event_source_url: lead.pageUrl || SITE.url,
        user_data,
        custom_data: { content_name: lead.topic, currency: 'AED', value: 250 },
      },
    ],
    ...(process.env.META_CAPI_TEST_EVENT_CODE ? { test_event_code: process.env.META_CAPI_TEST_EVENT_CODE } : {}),
  };
  try {
    await fetch(`https://graph.facebook.com/v21.0/${encodeURIComponent(pixelId)}/events?access_token=${encodeURIComponent(token)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(3000),
    });
  } catch {
    /* ad reporting must never fail a lead */
  }
}
