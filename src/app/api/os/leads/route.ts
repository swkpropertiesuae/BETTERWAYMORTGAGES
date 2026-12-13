import { NextResponse } from 'next/server';
import { SITE } from '@/data/site';
import { clientIp, createRateLimiter, isAllowedOrigin, tooLarge } from '@/lib/api-guard';
import { createLocalEnquiryReference } from '@/lib/os-interconnect';
import { forwardToFallback, sendMetaLeadEvent } from '@/lib/lead-forwarding';
import { relayHeaders } from '@/lib/os-relay';

const MAX_BODY_BYTES = 16_384;
const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 15;
const checkRateLimit = createRateLimiter(MAX_REQUESTS_PER_WINDOW, RATE_WINDOW_MS);

function cleanStr(val: unknown, maxLen: number): string {
  if (typeof val !== 'string' && typeof val !== 'number') return '';
  return String(val)
    .replace(/[\u0000-\u001f\u007f<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

/** Multi-line free text (notes): same as cleanStr but keeps line breaks. */
function cleanText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0009\u000b-\u001f\u007f<>]/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, maxLen);
}

function cleanNum(val: unknown, min: number, max: number): number | undefined {
  if (val === undefined || val === null || val === '') return undefined;
  const n = Number(val);
  if (!Number.isFinite(n)) return undefined;
  return Math.min(max, Math.max(min, n));
}

const ATTR_KEYS = [
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id',
  'gclid', 'gbraid', 'wbraid', 'fbclid', 'msclkid', 'ttclid', 'li_fat_id', 'sccid', 'agent', 'ref',
] as const;

function cleanTouch(val: unknown) {
  if (!val || typeof val !== 'object') return undefined;
  const t = val as Record<string, unknown>;
  const rawParams = (t.params && typeof t.params === 'object' ? t.params : {}) as Record<string, unknown>;
  const params: Record<string, string> = {};
  for (const k of ATTR_KEYS) {
    const v = cleanStr(rawParams[k], 200);
    if (v) params[k] = v;
  }
  return {
    params,
    landingPage: cleanStr(t.landingPage, 300) || undefined,
    referrer: cleanStr(t.referrer, 300) || undefined,
    at: cleanStr(t.at, 40) || undefined,
  };
}

/** Marketing attribution (UTM + ad click IDs) captured by src/lib/attribution.ts. */
function cleanAttribution(val: unknown) {
  if (!val || typeof val !== 'object') return undefined;
  const a = val as Record<string, unknown>;
  return {
    firstTouch: cleanTouch(a.firstTouch),
    lastTouch: cleanTouch(a.lastTouch),
    fbp: cleanStr(a.fbp, 120) || undefined,
    fbc: cleanStr(a.fbc, 200) || undefined,
  };
}

export async function POST(req: Request) {
  try {
    if (!isAllowedOrigin(req)) {
      return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
    }
    if (tooLarge(req, MAX_BODY_BYTES)) {
      return NextResponse.json({ error: 'Payload exceeds allowed size.' }, { status: 413 });
    }
    const ip = clientIp(req);

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a minute before trying again.' },
        { status: 429, headers: { 'Retry-After': '60' } },
      );
    }

    const contentLength = Number(req.headers.get('content-length') || 0);
    if (contentLength > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'Payload exceeds allowed size.' }, { status: 413 });
    }

    const rawText = await req.text();
    if (rawText.length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'Payload exceeds allowed size.' }, { status: 413 });
    }

    const body = JSON.parse(rawText) as Record<string, unknown>;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json({ error: 'Invalid enquiry payload.' }, { status: 400 });
    }

    // Silent honeypot check for automated spam bots
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, syncedToOs: false, referenceCode: 'BW-RECEIVED' }, { status: 202 });
    }

    const contactName = cleanStr(body.contactName ?? body.name, 120);
    const contactPhone = cleanStr(body.contactPhone ?? body.phone, 32);
    const contactEmail = cleanStr(body.contactEmail ?? body.email, 160);

    if (contactName.length < 2 || !/^[+\d][\d\s\-()]{6,26}$/.test(contactPhone)) {
      return NextResponse.json(
        { error: 'Please provide a valid full name and UAE or international phone number.' },
        { status: 400 },
      );
    }

    if (contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
      return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 });
    }

    // Allow-listed sanitized payload forwarded to Betterway OS (never forwards arbitrary raw client keys)
    const sanitized = {
      contactName,
      contactPhone,
      contactEmail: contactEmail || undefined,
      source: cleanStr(body.source, 64) || 'betterway-web',
      formId: cleanStr(body.formId, 64) || undefined,
      eventId: cleanStr(body.eventId, 64) || undefined,
      topic: cleanStr(body.topic ?? body.goal, 120) || undefined,
      goal: cleanStr(body.goal, 120) || undefined,
      advisor: cleanStr(body.advisor, 120) || undefined,
      residency: cleanStr(body.residency, 64) || undefined,
      community: cleanStr(body.community, 120) || undefined,
      agencyName: cleanStr(body.agencyName, 140) || undefined,
      reraOrn: cleanStr(body.reraOrn, 48) || undefined,
      reraBrn: cleanStr(body.reraBrn, 48) || undefined,
      partnerRef: cleanStr(body.partnerRef, 80) || undefined,
      slot: cleanStr(body.slot ?? body.preferredSlot, 64) || undefined,
      notes: cleanText(body.notes, 1000) || undefined,
      propertyPriceAed: cleanNum(body.propertyPriceAed ?? body.propertyValue ?? body.price, 100_000, 500_000_000),
      monthlyIncomeAed: cleanNum(body.monthlyIncomeAed ?? body.income, 1_000, 50_000_000),
      downPaymentPct: cleanNum(body.downPaymentPct, 5, 95),
      sourcePage: cleanStr(body.sourcePage, 300) || undefined,
      pageUrl: cleanStr(body.pageUrl, 500) || undefined,
      pageTitle: cleanStr(body.pageTitle, 200) || undefined,
      locale: cleanStr(body.locale, 12) || undefined,
      consent: body.consent === true,
      attribution: cleanAttribution(body.attribution),
      userAgent: cleanStr(req.headers.get('user-agent'), 300) || undefined,
      country: cleanStr(req.headers.get('cf-ipcountry'), 4) || undefined,
      receivedAt: new Date().toISOString(),
    };

    const rawBody = JSON.stringify(sanitized);
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...relayHeaders(req, rawBody),
    };

    const candidateEndpoints = [
      process.env.BW_OS_INTERNAL_URL ? `${process.env.BW_OS_INTERNAL_URL.replace(/\/$/, '')}/api/v1/intake/leads` : null,
      process.env.NODE_ENV === 'development' ? 'http://localhost:3001/api/v1/intake/leads' : null,
      SITE.osLeadIntakeUrl,
    ].filter((u, idx, arr): u is string => Boolean(u) && arr.indexOf(u) === idx);

    for (const url of candidateEndpoints) {
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers,
          body: rawBody,
          signal: AbortSignal.timeout(4500),
        });
        if (res.ok) {
          const data = await res.json().catch(() => ({}));
          if (sanitized.formId !== 'careers-interest') await sendMetaLeadEvent(sanitized, ip);
          return NextResponse.json({
            ok: true,
            syncedToOs: true,
            leadId: data.leadId,
            referenceCode: data.referenceCode || createLocalEnquiryReference(contactName, contactPhone),
            assignedAdvisor: data.assignedAdvisor || {
              name: 'Betterway Advisory Desk',
              designation: 'Mortgage Specialist',
              email: SITE.email,
            },
            osPortalUrl: SITE.osPortalUrl,
          });
        }
      } catch {
        /* try next endpoint */
      }
    }

    // Betterway OS unreachable: hand the lead to the backup webhook (Zapier/Make/email relay) so it is never lost.
    // Strip internal OS edge-auth and session headers before forwarding to any third-party fallback URL.
    const { 'x-betterway-edge-secret': _edgeSecret, cookie: _cookie, ...fallbackHeaders } = headers;
    void _edgeSecret;
    void _cookie;
    const backedUp = await forwardToFallback(rawBody, fallbackHeaders);
    if (sanitized.formId !== 'careers-interest') await sendMetaLeadEvent(sanitized, ip);

    // Honest 202 response: never misrepresent an unsynced submission as persisted in Betterway OS
    return NextResponse.json(
      {
        ok: true,
        syncedToOs: false,
        backedUp,
        referenceCode: createLocalEnquiryReference(contactName, contactPhone),
        assignedAdvisor: {
          name: 'Betterway Advisory Desk',
          designation: 'Mortgage Specialist',
          email: SITE.email,
        },
        osPortalUrl: SITE.osPortalUrl,
      },
      { status: 202 },
    );
  } catch {
    return NextResponse.json(
      { error: 'Unable to process your enquiry. Please check your details and try again.' },
      { status: 400 },
    );
  }
}
