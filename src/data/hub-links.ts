import { SITE } from './site.ts';

/**
 * The Betterway Hub is the one place where clients and partners apply and sign in. The website links to it and has no
 * forms or accounts of its own.
 */
export function hubLink(who: 'client' | 'partner', act: 'apply' | 'signin' | 'ask'): string {
  return `${SITE.hubUrl}/?for=${who}&do=${act}`;
}

export const HUB = {
  clientApply: hubLink('client', 'apply'),
  clientSignIn: hubLink('client', 'signin'),
  partnerApply: hubLink('partner', 'apply'),
  partnerSignIn: hubLink('partner', 'signin'),
} as const;
