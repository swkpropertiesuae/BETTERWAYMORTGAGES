// What villas and townhouses sold for, community by community (src/data/villa-prices.json, rebuilt with
// scripts/update-villa-prices.mjs). The Land Department often registers a villa by its plot, so no median is published
// for them: the typical price here is the middle of the latest registered sales, up to ten for each phase.
import data from '@/data/villa-prices.json';
import { homeCost, longDate, TERM_YEARS } from '@/lib/area-costs';
import type { FigureCard, FigureTable } from '@/lib/mortgage-figures';
import { money, type Lang } from '@/lib/bank-terms';
import { ILLUSTRATIVE_RATE } from '@/lib/math';

export type VillaGroup = { en: string; ar: string; price: number; low: number; high: number; sales: number };
export type VillaSale = { date: string; name: string; price: number };

const AREAS = data.areas as Record<string, { groups: VillaGroup[]; latest: VillaSale[] }>;
export const VILLA_SOURCE = { name: data.source, url: data.sourceUrl, licence: data.licence, licenceUrl: data.licenceUrl, through: data.dataThrough } as const;

export const villaGroups = (slug: string): VillaGroup[] => AREAS[slug]?.groups ?? [];
export const latestVillaSales = (slug: string): VillaSale[] => AREAS[slug]?.latest ?? [];
/** The group a page leads with: the one with the most sales behind its price. */
export const leadVilla = (slug: string): VillaGroup | undefined => [...villaGroups(slug)].sort((a, b) => b.sales - a.sales)[0];

/** Group names that say what the homes are and not where: these need the community beside them. */
const UNPLACED = new Set(['Townhouse phases', 'Frond villas']);
export const villaPlace = (g: VillaGroup, community: string, lang: Lang = 'en') =>
  !UNPLACED.has(g.en) ? g[lang] : lang === 'ar' ? `${g.ar} في ${community}` : `the ${g.en.toLowerCase()} of ${community}`;

const r100 = (n: number) => Math.round(n / 100) * 100;

/** The panel beside the heading of a community that has villa prices and no apartment price. */
export function villaCard(g: VillaGroup, community: string, lang: Lang = 'en'): FigureCard {
  const ar = lang === 'ar';
  const c = homeCost(g.price);
  const about = (n: number) => money(r100(n), lang);
  return {
    label: `${ar ? 'سعر المنزل المعتاد في' : 'Typical home price in'} ${villaPlace(g, community, lang)}`,
    value: about(g.price),
    meta: ar ? `آخر ${g.sales} عملية بيع مسجلة حتى ${longDate(VILLA_SOURCE.through, 'ar')}` : `Latest ${g.sales} registered sales to ${longDate(VILLA_SOURCE.through)}`,
    rows: [
      [ar ? 'النقد المطلوب: الدفعة الأولى والرسوم' : 'Cash to buy it, deposit and fees', about(c.cash.total)],
      [ar ? 'القسط الشهري' : 'Monthly payment', about(c.monthly)],
      [ar ? 'الدخل الذي يطلبه البنك شهرياً' : 'Income a bank looks for, a month', about(c.income)],
    ],
  };
}

/** One row per part of the community: price, the middle half of sales, and what it takes to buy. */
export function villaTable(slug: string, title: string, lang: Lang = 'en'): FigureTable {
  const ar = lang === 'ar';
  const about = (n: number) => money(r100(n), lang);
  const short = (n: number) => (n / 1e6).toFixed(2).replace(/\.?0+$/, '');
  return {
    title,
    head: ar ? ['المجمّع', 'السعر المعتاد', 'نصف المبيعات بين', 'النقد المطلوب', 'القسط الشهري', 'الدخل المطلوب'] : ['Community', 'Typical price', 'Half of sales between', 'Cash needed', 'Monthly payment', 'Income needed'],
    rows: villaGroups(slug).map((g) => {
      const c = homeCost(g.price);
      return { name: ar ? g.ar : g.en, cells: [about(g.price), ar ? `${short(g.low)} و${short(g.high)} مليون درهم` : `AED ${short(g.low)} and ${short(g.high)} million`, about(c.cash.total), about(c.monthly), about(c.income)] };
    }),
    note: ar
      ? `السعر المعتاد هو أوسط آخر المبيعات المسجلة خلال 12 شهراً، حتى عشر عمليات لكل مرحلة، من البناء الجاهز وقيد الإنشاء. بقية الأرقام من حساباتنا لوافد مقيم يشتري مسكنه الأول على ${TERM_YEARS} سنة بنسبة مثال ${ILLUSTRATIVE_RATE}%.`
      : `Typical means the middle of the latest registered sales of the last 12 months, up to ten for each phase, finished or still being built. The other figures are our own sums for an expat resident buying a first home over ${TERM_YEARS} years at a ${ILLUSTRATIVE_RATE}% example rate.`,
  };
}

/** The latest registered sale of up to five phases. */
export function latestTable(slug: string, title: string, lang: Lang = 'en'): FigureTable {
  const ar = lang === 'ar';
  return {
    title,
    head: ar ? ['المشروع كما في السجل', 'تاريخ التسجيل', 'سعر البيع'] : ['Project, as registered', 'Registered on', 'Sold for'],
    rows: latestVillaSales(slug).map((s) => ({ name: s.name, cells: [longDate(s.date, lang), money(s.price, lang)] })),
  };
}
