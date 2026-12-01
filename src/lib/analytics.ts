'use client';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    ttq?: { track: (...args: unknown[]) => void; page: () => void; identify?: (...args: unknown[]) => void };
    lintrk?: (...args: unknown[]) => void;
    snaptr?: (...args: unknown[]) => void;
    uetq?: unknown[] & { push: (...args: unknown[]) => void };
    clarity?: (...args: unknown[]) => void;
  }
}

export const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID || 'G-1FXMV3FTYL';
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || 'GTM-NMJ9MVNG';

/**
 * Paid-media pixels. Each one loads only when its ID is set in the deployment environment, so
 * nothing third-party runs until the account exists. See docs/DIGITAL_MARKETING_SETUP.md.
 */
export const MARKETING = {
  googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || '', // AW-XXXXXXXXX
  googleAdsLeadLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL || '', // conversion label
  googleAdsCallLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL || '', // click-to-call / WhatsApp label
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || '',
  tiktokPixelId: process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID || '',
  linkedinPartnerId: process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID || '',
  linkedinLeadConversionId: process.env.NEXT_PUBLIC_LINKEDIN_LEAD_CONVERSION_ID || '',
  snapPixelId: process.env.NEXT_PUBLIC_SNAP_PIXEL_ID || '',
  bingUetId: process.env.NEXT_PUBLIC_BING_UET_ID || '',
  clarityId: process.env.NEXT_PUBLIC_CLARITY_ID || '',
} as const;

/** Fire a structured GA4 + GTM dataLayer conversion/engagement event safely. */
export function trackEvent(eventName: string, params: Record<string, string | number | boolean> = {}) {
  if (typeof window === 'undefined') return;
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: eventName, ...params });
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
  } catch {}
}

export interface LeadConversion {
  /** Same ID is sent to Meta Pixel and the server-side Conversions API so Meta de-duplicates. */
  eventId: string;
  formId: string;
  topic: string;
  referenceCode?: string;
  syncedToOs: boolean;
  email?: string;
  phone?: string;
  /** Indicative AED value for bidding; lead value, not loan size. */
  value?: number;
}

/**
 * One call fires the lead conversion on every configured platform: GA4 `generate_lead`,
 * Google Ads (with enhanced conversions user data, hashed by gtag), Meta `Lead`, TikTok
 * `SubmitForm`, LinkedIn, Snapchat `SIGN_UP`, Microsoft UET and a Clarity tag.
 */
export function trackLead(c: LeadConversion) {
  if (typeof window === 'undefined') return;
  const value = c.value ?? 250;
  try {
    trackEvent('generate_lead', {
      form_id: c.formId,
      lead_topic: c.topic.slice(0, 100),
      lead_reference: c.referenceCode || '',
      synced_to_os: c.syncedToOs,
      event_id: c.eventId,
      value,
      currency: 'AED',
    });

    if (typeof window.gtag === 'function' && MARKETING.googleAdsId) {
      const userData: Record<string, string> = {};
      if (c.email) userData.email = c.email.trim().toLowerCase();
      if (c.phone) userData.phone_number = normalisePhone(c.phone);
      if (Object.keys(userData).length) window.gtag('set', 'user_data', userData);
      if (MARKETING.googleAdsLeadLabel) {
        window.gtag('event', 'conversion', {
          send_to: `${MARKETING.googleAdsId}/${MARKETING.googleAdsLeadLabel}`,
          value,
          currency: 'AED',
          transaction_id: c.eventId,
        });
      }
    }
    window.fbq?.('track', 'Lead', { content_name: c.topic.slice(0, 100), value, currency: 'AED' }, { eventID: c.eventId });
    window.ttq?.track('SubmitForm', { content_name: c.topic.slice(0, 100), value, currency: 'AED' }, { event_id: c.eventId });
    if (MARKETING.linkedinLeadConversionId) window.lintrk?.('track', { conversion_id: Number(MARKETING.linkedinLeadConversionId) });
    window.snaptr?.('track', 'SIGN_UP', { client_dedup_id: c.eventId });
    window.uetq?.push('event', 'submit_lead_form', { revenue_value: value, currency: 'AED' });
    window.clarity?.('set', 'lead', c.formId);
  } catch {
    /* never block the form on analytics */
  }
}

/** Contact-intent clicks (tel:, WhatsApp, mailto:) — counted as micro-conversions everywhere. */
export function trackContactClick(kind: 'click_to_call' | 'whatsapp_click' | 'email_click', href: string) {
  trackEvent(kind, { link_url: href.slice(0, 200), page_path: window.location.pathname });
  try {
    if (kind !== 'email_click' && typeof window.gtag === 'function' && MARKETING.googleAdsId && MARKETING.googleAdsCallLabel) {
      window.gtag('event', 'conversion', { send_to: `${MARKETING.googleAdsId}/${MARKETING.googleAdsCallLabel}` });
    }
    window.fbq?.('track', 'Contact', { method: kind });
    window.ttq?.track('Contact', { content_name: kind });
    window.snaptr?.('track', 'CUSTOM_EVENT_1', { description: kind });
  } catch {}
}

/** E.164-ish formatting for enhanced conversions (UAE default). */
export function normalisePhone(raw: string): string {
  const digits = raw.replace(/[^\d+]/g, '');
  if (digits.startsWith('+')) return digits;
  if (digits.startsWith('00')) return `+${digits.slice(2)}`;
  if (digits.startsWith('05')) return `+971${digits.slice(1)}`;
  if (digits.startsWith('971')) return `+${digits}`;
  return digits;
}

export function newEventId(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return `bw-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }
}
