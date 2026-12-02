'use client';

import { SITE } from '@/data/site';
import { getAttribution } from '@/lib/attribution';
import { newEventId, trackLead } from '@/lib/analytics';
import { buildOsLeadPayload, createLocalEnquiryReference, type WebsiteEnquiryInput } from '@/lib/os-interconnect';

export interface LeadResult {
  ok: boolean;
  syncedToOs: boolean;
  referenceCode: string;
  assignedAdvisor?: { name: string; designation: string; email: string };
  osPortalUrl: string;
}

/**
 * The single client entry point for every website form that creates a lead.
 * Posts to /api/os/leads (which signs and forwards to Betterway OS), attaches marketing
 * attribution + page context, and fires the cross-platform lead conversion once.
 *
 * @param formId stable identifier used in OS reporting and analytics, e.g. "contact-form".
 * @param opts.conversion false to skip the paid-media lead conversion (default true).
 */
export async function sendLeadToOs(
  fields: Record<string, unknown>,
  formId: string,
  opts: { conversion?: boolean } = {},
): Promise<LeadResult> {
  const eventId = newEventId();
  const name = String(fields.contactName ?? fields.name ?? '');
  const phone = String(fields.contactPhone ?? fields.phone ?? '');
  const email = String(fields.contactEmail ?? fields.email ?? '');
  const topic = String(fields.topic ?? 'Website Mortgage Enquiry');

  const body = {
    ...fields,
    formId,
    eventId,
    source: fields.source ?? formId,
    sourcePage: fields.sourcePage ?? window.location.pathname,
    pageUrl: window.location.href,
    pageTitle: document.title,
    locale: document.documentElement.lang || 'en',
    consent: true,
    attribution: getAttribution(),
  };

  let result: LeadResult = {
    ok: false,
    syncedToOs: false,
    referenceCode: createLocalEnquiryReference(name, phone),
    osPortalUrl: SITE.osPortalUrl,
  };

  try {
    const res = await fetch('/api/os/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok) {
      result = {
        ok: true,
        syncedToOs: Boolean(data.syncedToOs),
        referenceCode: data.referenceCode || result.referenceCode,
        assignedAdvisor: data.assignedAdvisor,
        osPortalUrl: SITE.osPortalUrl,
      };
    }
  } catch {
    /* explicit unsynced result below */
  }

  // Non-customer submissions (e.g. job applications) still reach the OS but are not reported as ad conversions.
  if (result.ok && opts.conversion !== false) {
    trackLead({ eventId, formId, topic, referenceCode: result.referenceCode, syncedToOs: result.syncedToOs, email, phone });
  }
  return result;
}

/** Typed wrapper used by the contact, calculator and consultation forms. */
export function submitWebsiteLeadToOs(input: WebsiteEnquiryInput, formId = 'website-enquiry'): Promise<LeadResult> {
  return sendLeadToOs({ ...buildOsLeadPayload(input) }, formId);
}
