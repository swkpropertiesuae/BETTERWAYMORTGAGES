'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Plus } from 'lucide-react';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';
import { HOME_COPY } from '@/data/home-copy';

/**
 * Clean, calm collapsible FAQ band shared across Home and /mortgages.
 * Uses native <button> / aria-expanded (no FAQPage JSON-LD injected on Home).
 */
export default function HomeFaqBand({ tinted = true }: { tinted?: boolean }) {
  const { locale } = useLocaleCurrency();
  const c = HOME_COPY[locale];
  const items = c.faq.items.slice(0, 5);
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section className={`pm-section ${tinted ? 'pm-section--tint' : ''}`} aria-labelledby="home-faq-title">
      <div className="wrap pm-split">
        <div className="pm-split__head">
          <h2 id="home-faq-title" className="pm-h2">
            {c.faq.title}
          </h2>
          <Link href="/get-started" className="pm-link mt-6">
            {c.hero.ctaPrimary}
            <ArrowRight size={15} aria-hidden="true" className="rtl:rotate-180" />
          </Link>
        </div>

        <div className="pm-faq">
          {items.map((item, idx) => {
            const open = openIdx === idx;
            return (
              <div key={item.q} className="pm-faq__item" data-open={open}>
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenIdx(open ? -1 : idx)}
                  className="pm-faq__btn"
                >
                  <span>{item.q}</span>
                  <span className={`pm-faq__ic ${open ? 'is-open' : ''}`} aria-hidden="true">
                    <Plus size={16} strokeWidth={2} />
                  </span>
                </button>
                {open && <p className="pm-faq__body">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
