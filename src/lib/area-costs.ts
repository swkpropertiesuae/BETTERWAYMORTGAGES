// What a typical home in each Dubai community costs with a mortgage. Prices are registered Dubai Land Department
// sales (src/data/area-prices.json); every other figure is worked out here with the same sums as the calculators.
import data from '@/data/area-prices.json';
import { COMMUNITIES, type Community } from '@/data/communities';
import { cashToClose, emi, ILLUSTRATIVE_RATE, STRESS_RATE } from '@/lib/math';

export type BedPrice = { beds: number; price: number; sales: number };
export type AreaPlace = {
  /** The place the figures cover, as the Land Department records it. */
  label: string;
  dldArea: string;
  url: string;
  /** Median price of the apartments sold, AED. */
  price: number;
  sales: number;
  sqft?: number;
  /** The middle half of sales fell between these two prices. */
  low?: number;
  high?: number;
  beds: BedPrice[];
  /** Median new apartment lease, AED a year. Present only where the community is (nearly) the whole Land Department area. */
  rent?: number;
  leases?: number;
};

const AREAS = data.areas as Record<string, AreaPlace[]>;

export const PRICE_SOURCE = {
  name: data.source,
  url: data.sourceUrl,
  licence: data.licence,
  licenceUrl: data.licenceUrl,
  /** Last registered sale covered, YYYY-MM-DD. The window is the 12 months up to it. */
  through: data.dataThrough,
} as const;

export const areaPlaces = (slug: string): AreaPlace[] => AREAS[slug] ?? [];

export const TERM_YEARS = 25;
/** CBUAE caps for an expat resident's first home: 80% of the value up to AED 5M, 70% above. */
export const depositPct = (price: number) => (price > 5_000_000 ? 30 : 20);

/** Most banks start at AED 15,000 a month for expatriates (the FAQ on the home page says the same). */
export const START_INCOME = 15_000;
/** The monthly income a bank looks for: the stress-tested instalment within half of it, at most seven years' pay, and
 *  never below the salary most banks start at. */
export const incomeFor = (loan: number) => Math.max(START_INCOME, Math.ceil(Math.max(emi(loan, STRESS_RATE, TERM_YEARS) * 2, loan / 84) / 100) * 100);

/** Buying at this price as an expat resident with a first home, over 25 years at the site's example rate. */
export function homeCost(price: number) {
  const downPct = depositPct(price);
  const cash = cashToClose({ price, downPct });
  return { downPct, cash, monthly: emi(cash.loan, ILLUSTRATIVE_RATE, TERM_YEARS), income: incomeFor(cash.loan) };
}

/** Every place with registered prices, cheapest first. Two community pages cover two places each. */
export const pricedPlaces = (): { community: Community; place: AreaPlace }[] =>
  COMMUNITIES.flatMap((community) => areaPlaces(community.slug).map((place) => ({ community, place }))).sort((a, b) => a.place.price - b.place.price);

/** The communities whose typical price is closest to this one. */
export function similarlyPriced(slug: string, count = 4) {
  const own = areaPlaces(slug)[0];
  if (!own) return [];
  return pricedPlaces()
    .filter((x) => x.community.slug !== slug && x.place === areaPlaces(x.community.slug)[0])
    .sort((a, b) => Math.abs(Math.log(a.place.price / own.price)) - Math.abs(Math.log(b.place.price / own.price)))
    .slice(0, count)
    .sort((a, b) => a.place.price - b.place.price);
}

/** 2026-12-21 → 21 December 2026, or 21 ديسمبر 2026. */
export const longDate = (iso: string, lang: 'en' | 'ar' = 'en') =>
  new Intl.DateTimeFormat(lang === 'ar' ? 'ar-AE-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
