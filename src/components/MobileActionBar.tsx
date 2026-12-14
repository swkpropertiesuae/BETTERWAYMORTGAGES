'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Calculator, Phone } from 'lucide-react';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import { SITE, waLink } from '@/data/site';
import { trackContactClick, trackEvent } from '@/lib/analytics';
import type { LocaleCode } from '@/data/i18n';

const LABELS: Record<LocaleCode, { wa: string; calc: string; call: string; nav: string }> = {
  en: { wa: 'WhatsApp', calc: 'Calculate EMI', call: 'Call', nav: 'Quick actions' },
  ar: { wa: 'واتساب', calc: 'احسب القسط', call: 'اتصل', nav: 'إجراءات سريعة' },
  ru: { wa: 'WhatsApp', calc: 'Рассчитать', call: 'Позвонить', nav: 'Быстрые действия' },
  zh: { wa: 'WhatsApp', calc: '计算月供', call: '致电', nav: '快捷操作' },
  fr: { wa: 'WhatsApp', calc: 'Mensualité', call: 'Appeler', nav: 'Actions rapides' },
  es: { wa: 'WhatsApp', calc: 'Calcular cuota', call: 'Llamar', nav: 'Acciones rápidas' },
};

/**
 * Phones only: WhatsApp, the mortgage calculator and a call button in the thumb zone on every page.
 * It steps aside while a form field has focus (the on-screen keyboard needs the room) and leaves a spacer
 * so the footer is never covered.
 */
export default function MobileActionBar() {
  const { locale } = useLocaleCurrency();
  const t = LABELS[locale] ?? LABELS.en;
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const isField = (el: EventTarget | null) =>
      el instanceof HTMLElement && (el.matches('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, select') || el.isContentEditable);
    const onIn = (e: FocusEvent) => setTyping(isField(e.target));
    const onOut = () => setTyping(false);
    document.addEventListener('focusin', onIn);
    document.addEventListener('focusout', onOut);
    return () => {
      document.removeEventListener('focusin', onIn);
      document.removeEventListener('focusout', onOut);
    };
  }, []);

  const calcHref = locale === 'ar' ? '/ar/calculators/mortgage-calculator' : '/calculators/mortgage-calculator';
  const wa = waLink();

  return (
    <>
      <div className="bw-mbar-spacer" aria-hidden="true" />
      <nav className="bw-mbar" data-hidden={typing} aria-label={t.nav}>
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="bw-mbar__btn bw-mbar__btn--wa"
          onClick={() => trackContactClick('whatsapp_click', wa)}
        >
          <WhatsAppIcon size={18} />
          <span>{t.wa}</span>
        </a>
        <Link href={calcHref} className="bw-mbar__btn" onClick={() => trackEvent('mobile_bar_calculator_click', { page_path: window.location.pathname })}>
          <Calculator size={18} strokeWidth={2} aria-hidden="true" />
          <span>{t.calc}</span>
        </Link>
        <a href={SITE.phoneHref} className="bw-mbar__btn" onClick={() => trackContactClick('click_to_call', SITE.phoneHref)}>
          <Phone size={18} strokeWidth={2} aria-hidden="true" />
          <span>{t.call}</span>
        </a>
      </nav>
    </>
  );
}
