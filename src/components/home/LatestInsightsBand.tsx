'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BookOpen } from 'lucide-react';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';
import { SEO_TOPICS } from '@/data/seo-topics';
import type { LocaleCode as Locale } from '@/data/i18n';

const FEATURED_SLUGS = [
  'dubai-mortgage-rates-2026-guide',
  'best-mortgage-broker-dubai-2026',
  'islamic-home-finance-dubai-ijara-murabaha',
  'golden-visa-mortgage-dubai-2-million-aed',
] as const;

const COPY: Record<Locale, { title: string; sub: string; all: string; read: string }> = {
  en: {
    title: 'Latest Dubai mortgage insights & guides',
    sub: 'Clear, CBUAE-grounded briefings on EIBOR fixings, Islamic home finance, Golden Visa mortgages, and closing costs.',
    all: 'Explore all 36 guides',
    read: 'Read guide',
  },
  ar: {
    title: 'أحدث أدلة ومقالات التمويل العقاري في دبي',
    sub: 'شروحات موثقة وفق قواعد المصرف المركزي حول مؤشر EIBOR والتمويل الإسلامي والإقامة الذهبية وتكاليف الشراء.',
    all: 'تصفح جميع الأدلة (36)',
    read: 'اقرأ الدليل',
  },
  ru: {
    title: 'Актуальные гиды по ипотеке в Дубае',
    sub: 'Разборы ставок EIBOR, исламского финансирования, Золотой визы и всех расходов при покупке недвижимости.',
    all: 'Все 36 гидов',
    read: 'Читать гид',
  },
  zh: {
    title: '迪拜按揭深度指南与政策洞察',
    sub: '基于阿联酋央行规则的 EIBOR 利率、伊斯兰按揭、黄金签证按揭及过户费用深度解读。',
    all: '浏览全部36篇指南',
    read: '阅读指南',
  },
  fr: {
    title: 'Derniers guides & analyses immobilières à Dubaï',
    sub: 'Analyses claires sur l’EIBOR, le financement islamique, le Golden Visa et les frais d’acquisition aux Émirats.',
    all: 'Voir les 36 guides',
    read: 'Lire le guide',
  },
  es: {
    title: 'Guías y análisis hipotecarios en Dubái',
    sub: 'Informes claros sobre el EIBOR, financiación islámica, Golden Visa y gastos de compra según normativa CBUAE.',
    all: 'Explorar las 36 guías',
    read: 'Leer guía',
  },
};

export default function LatestInsightsBand() {
  const { locale } = useLocaleCurrency();
  const L = COPY[locale];
  const topics = FEATURED_SLUGS.map((slug) => SEO_TOPICS.find((t) => t.slug === slug)).filter(
    (t): t is (typeof SEO_TOPICS)[number] => Boolean(t),
  );

  return (
    <section className="pm-section" aria-labelledby="insights-home-title">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 id="insights-home-title" className="pm-h2">
              {L.title}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#566275]">{L.sub}</p>
          </div>
          <Link href="/insights" className="pm-link">
            {L.all}
            <ArrowRight size={15} aria-hidden="true" className="rtl:rotate-180" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((topic) => (
            <Link key={topic.slug} href={`/insights/${topic.slug}`} className="pm-insight-card group">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#1d3b5c]">
                  <BookOpen size={13} aria-hidden="true" />
                  {topic.category}
                </span>
                <h3 className="mt-3.5 font-display text-[19px] font-semibold leading-snug tracking-[-0.02em] text-[#0e2238]">
                  {topic.h1}
                </h3>
                <p className="mt-2.5 line-clamp-3 text-[14px] leading-relaxed text-[#566275]">{topic.answerCapsule}</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0e2238] transition-colors group-hover:text-[#a97c35]">
                {L.read}
                <ArrowUpRight size={15} aria-hidden="true" className="rtl:-scale-x-100" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
