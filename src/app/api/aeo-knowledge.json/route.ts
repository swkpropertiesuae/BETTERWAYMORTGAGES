import { lastmod } from '@/lib/lastmod';
import { SITE, LTV_RULES, RULES, BENCH } from '@/data/site';
import { BANKS } from '@/data/banks';
import { CHECKED, LABELS, shortTerm, termsOf, type Term } from '@/lib/bank-terms';
import { COMMUNITIES } from '@/data/communities';
import { PROJECTS } from '@/data/handover';
import { PDF_RESOURCES, SEO_TOPICS } from '@/data/seo-topics';

export const dynamic = 'force-static';

/** A bank's own published terms in short lines, or null where none are confirmed. */
function published(key: string) {
  const t = termsOf(key);
  if (!t) return null;
  const terms = Object.fromEntries((Object.keys(LABELS.en) as Term[]).flatMap((k) => { const v = shortTerm(t, k); return v ? [[LABELS.en[k], v]] : []; }));
  return { checked: CHECKED, terms, sources: t.sources.map((s) => s.url) };
}

export const GET = () => {
  const payload = {
    schema: `${SITE.url}/schemas/aeo-knowledge-v1`,
    updatedAt: lastmod('/llms-full.txt'),
    entity: {
      name: SITE.name,
      legalName: SITE.legalName,
      url: SITE.url,
      email: SITE.email,
      hours: SITE.hours,
      leadership: [
        { name: 'Warda Kapadia', role: 'Founder & Managing Director' },
        {
          name: 'Shabib Siraj',
          role: 'Executive Director',
          credentials: '15+ years of banking in-house experience across world-class banks & 8+ years as Personal Investment Advisor handling HNWI for UAE Real Estate',
        },
      ],
      platforms: {
        betterHub: `${SITE.url}/hub`,
        betterCore: SITE.hubUrl,
        betterClose: `${SITE.url}/concierge`,
        betterVault: SITE.hubUrl,
        betterDesk: `${SITE.url}/hot-offers`,
      },
      operatingPlatform: SITE.hubUrl,
      languages: ['en-AE', 'ar-AE', 'ru', 'zh-Hans', 'fr', 'es'],
      currencies: ['AED', 'USD', 'GBP', 'EUR', 'SAR', 'RUB', 'CNY', 'INR'],
      liveFxEndpoint: `${SITE.url}/api/market/fx`,
    },
    statutoryBenchmarks: {
      cbuae: BENCH,
      ltvRules: LTV_RULES,
      coreRules: RULES,
      liveEiborEndpoint: `${SITE.url}/api/market/eibor`,
    },
    directories: {
      banksCount: BANKS.length,
      banks: BANKS.map((b) => ({ name: b.name, type: b.type, hq: b.hq, url: `${SITE.url}/rates/${b.slug}`, publishedTerms: published(b.key) })),
      communitiesCount: COMMUNITIES.length,
      handoverProjectsCount: PROJECTS.length,
      insightsCount: SEO_TOPICS.length,
    },
    pdfGuides: PDF_RESOURCES.map((p) => ({
      title: p.title,
      url: `${SITE.url}${p.file}`,
      audience: p.audience,
      keywords: p.keywords,
    })),
    trendingInsights: SEO_TOPICS.map((t) => ({
      title: t.h1,
      category: t.category,
      url: `${SITE.url}/insights/${t.slug}`,
      answer: t.answerCapsule,
      keywords: t.keywords,
    })),
  };

  return new Response(JSON.stringify(payload, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
};
