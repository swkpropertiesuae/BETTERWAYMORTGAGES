'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';
import { HOME_COPY } from '@/data/home-copy';
import { waLink } from '@/data/site';

/**
 * Closing call to action for the platform pages (BetterHub, BetterCore, downloads).
 * Same navy close as the home page, with four proof points underneath. Localised in six languages.
 */
export default function FlagshipCta() {
  const { ext, locale } = useLocaleCurrency();
  const fc = HOME_COPY[locale].final;

  return (
    <section className="pm-close" aria-labelledby="flagship-cta-title">
      <div className="wrap pm-close__inner">
        <h2 id="flagship-cta-title" className="pm-close__title">
          {fc.title}
        </h2>
        <p className="pm-close__sub">{fc.sub}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/contact" className="pm-btn pm-btn--light">
            {ext.flagshipCta.primaryCta}
            <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
          </Link>
          <a
            href={waLink('Hi Betterway Mortgages, I would like a 1-on-1 UAE mortgage comparison.')}
            rel="noopener"
            className="pm-btn pm-btn--outline-light"
          >
            <WhatsAppIcon size={17} brand />
            {ext.flagshipCta.whatsappCta}
          </a>
        </div>
        <dl className="pm-exp__facts pm-close__facts">
          {ext.flagshipCta.cards.map(([metric, label]) => (
            <div key={metric}>
              <dt className="num">{metric}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
