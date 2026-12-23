'use client';

import { SITE } from '@/data/site';

/**
 * Marketing attribution capture (first touch + last touch).
 *
 * Every lead posted to Betterway OS carries where the visitor came from: UTM tags, ad click IDs
 * (Google, Meta, Microsoft, TikTok, LinkedIn, Snapchat), first landing page and referrer. This lets
 * the OS report cost-per-lead by campaign without relying on cookies set by third-party pixels.
 *
 * Storage is localStorage only (no cookie is set by this module); it is wrapped in try/catch so
 * private windows and blocked storage simply produce an empty attribution object.
 */

export const ATTRIBUTION_PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'utm_id',
  'gclid',
  'gbraid',
  'wbraid',
  'fbclid',
  'msclkid',
  'ttclid',
  'li_fat_id',
  'sccid',
  'agent',
  'ref',
] as const;

export type AttributionParam = (typeof ATTRIBUTION_PARAMS)[number];

export interface Touch {
  params: Partial<Record<AttributionParam, string>>;
  landingPage: string;
  referrer: string;
  at: string;
}

export interface Attribution {
  firstTouch?: Touch;
  lastTouch?: Touch;
  /** Meta browser/click IDs, read from the pixel's own first-party cookies when present. */
  fbp?: string;
  fbc?: string;
}

const FT_KEY = 'bw_attr_ft';
const LT_KEY = 'bw_attr_lt';
const TTL_MS = 90 * 24 * 60 * 60 * 1000;

function read(key: string): Touch | undefined {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return undefined;
    const t = JSON.parse(raw) as Touch;
    if (!t?.at || Date.now() - new Date(t.at).getTime() > TTL_MS) return undefined;
    return t;
  } catch {
    return undefined;
  }
}

function write(key: string, t: Touch) {
  try {
    window.localStorage.setItem(key, JSON.stringify(t));
  } catch {
    /* storage blocked */
  }
}

/** Pure parser, exported for tests. */
export function parseTouch(href: string, referrer: string, now = new Date()): Touch {
  const url = new URL(href);
  const params: Touch['params'] = {};
  for (const p of ATTRIBUTION_PARAMS) {
    const v = url.searchParams.get(p);
    if (v) params[p] = v.slice(0, 200);
  }
  let ref = '';
  try {
    if (referrer && new URL(referrer).host !== url.host) ref = referrer.slice(0, 300);
  } catch {
    /* ignore malformed referrer */
  }
  return { params, landingPage: `${url.pathname}${url.search}`.slice(0, 300), referrer: ref, at: now.toISOString() };
}

/** True when the touch carries campaign information worth overwriting last-touch with. */
export function isCampaignTouch(t: Touch): boolean {
  return Object.keys(t.params).length > 0 || Boolean(t.referrer);
}

/** Call once per page view. Stores first touch once and refreshes last touch on campaign visits. */
export function captureAttribution() {
  if (typeof window === 'undefined') return;
  const touch = parseTouch(window.location.href, document.referrer);
  if (!read(FT_KEY)) write(FT_KEY, touch);
  if (isCampaignTouch(touch) || !read(LT_KEY)) write(LT_KEY, touch);
}

/**
 * The Hub is another address, so a partner's code from an earlier visit (?ref=BWP-...) is added to the link when somebody
 * goes there to apply. Without it the partner would lose the referral.
 */
export function withPartnerCode(href: string, ref: string | undefined): string {
  const url = new URL(href);
  if (!href.startsWith(SITE.hubUrl) || url.searchParams.get('for') !== 'client' || url.searchParams.has('ref')) return href;
  if (!ref || !/^BWP-[A-Z0-9]{3,12}$/i.test(ref)) return href;
  url.searchParams.set('ref', ref.toUpperCase());
  return url.toString();
}

export function carryPartnerCode(e: Event) {
  const link = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
  if (link?.href.startsWith(SITE.hubUrl)) link.href = withPartnerCode(link.href, read(LT_KEY)?.params.ref ?? read(FT_KEY)?.params.ref);
}

function cookie(name: string): string | undefined {
  try {
    const m = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
    return m ? decodeURIComponent(m[1]) : undefined;
  } catch {
    return undefined;
  }
}

export function getAttribution(): Attribution {
  if (typeof window === 'undefined') return {};
  const lastTouch = read(LT_KEY);
  const fbclid = lastTouch?.params.fbclid;
  return {
    firstTouch: read(FT_KEY),
    lastTouch,
    fbp: cookie('_fbp'),
    fbc: cookie('_fbc') || (fbclid ? `fb.1.${Date.now()}.${fbclid}` : undefined),
  };
}
