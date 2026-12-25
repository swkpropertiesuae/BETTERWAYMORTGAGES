// What the official records say about each off-plan project page: registered sales and, for projects in the current
// register, how much is built and the planned completion. The figures sit in src/data/project-records.json,
// rebuilt with scripts/update-project-records.mjs; the handover sums are worked out here.
import data from '@/data/project-records.json';
import { DEVELOPERS, PROJECTS, type Project } from '@/data/handover';
import { depositPct, incomeFor, TERM_YEARS } from '@/lib/area-costs';
import { cashToClose, emi, ILLUSTRATIVE_RATE } from '@/lib/math';

export type SizePrice = { home: string; price: number; sales: number; sqm: number };
export type Sale = { date: string; home: string; ready: boolean; sqm: number; price: number };
export type Register = {
  company: string;
  /** Percent built. */
  built: number;
  units: number;
  started: string;
  planned: string;
  completed?: string;
};
/** One building or phase, as the Land Department records it. */
export type ProjectRecord = {
  name: string;
  url: string;
  /** Registered sales in 12 months, and how many of them were of finished homes. */
  sales: number;
  ready: number;
  total: number;
  first: string;
  /** Median price of the homes sold in 12 months. Absent where the Land Department records the homes as plots. */
  price?: number;
  priced?: number;
  sqft?: number;
  low?: number;
  high?: number;
  sizes?: SizePrice[];
  recent: Sale[];
  register?: Register;
};

export const RECORD_SOURCE = {
  name: data.source,
  url: data.sourceUrl,
  licence: data.licence,
  licenceUrl: data.licenceUrl,
  through: data.dataThrough,
} as const;

const RECORDS = data.projects as unknown as Record<string, ProjectRecord[]>;
export const projectRecords = (slug: string): ProjectRecord[] => RECORDS[slug] ?? [];

const middle = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2);
};
/** Villas and townhouses are often registered by plot, without a published median: take the middle of the latest sales
 *  of the last two years, when there are at least five. */
const latestVillas = (r: ProjectRecord) => r.recent.filter((s) => s.home.startsWith('Villa') && Date.parse(RECORD_SOURCE.through) - Date.parse(s.date) < 730 * 86_400_000);

export type Typical = { record: ProjectRecord; price: number; sales: number; basis: 'median' | 'latest' };
export function typicalPrice(r: ProjectRecord): Typical | null {
  if (r.price && r.priced) return { record: r, price: r.price, sales: r.priced, basis: 'median' };
  const villas = latestVillas(r);
  return villas.length >= 5 ? { record: r, price: middle(villas.map((s) => s.price)), sales: villas.length, basis: 'latest' } : null;
}
/** The figure the page leads with: the building with the most priced sales, a published median before our own. */
export function headline(slug: string): Typical | null {
  const all = projectRecords(slug).flatMap((r) => typicalPrice(r) ?? []);
  return all.sort((a, b) => Number(b.basis === 'median') - Number(a.basis === 'median') || b.sales - a.sales)[0] ?? null;
}

/** How the last 12 months of sales were registered. Off-plan means before completion, ready means a finished home.
 *  Unknown where villas are registered by plot, because a plot always counts as ready, or where fewer than five sold. */
export type SoldAs = 'off-plan' | 'ready' | 'both' | 'unknown';
export function soldAs(records: ProjectRecord[]): SoldAs {
  const clear = records.filter((r) => !r.recent.some((s) => s.home.includes('by plot')));
  const sales = clear.reduce((n, r) => n + r.sales, 0);
  const ready = clear.reduce((n, r) => n + r.ready, 0);
  if (clear.length < records.length || sales < 5) return 'unknown';
  return ready === 0 ? 'off-plan' : ready === sales ? 'ready' : 'both';
}

/** How much a bank can lend an expat resident on a finished first home. */
export const maxLoanPct = (price: number) => 100 - depositPct(price);

/** Paying the last part of the price at handover with a mortgage, as an expat resident with a first home. */
export function handoverCost(price: number, leftPct: number) {
  const owed = (price * leftPct) / 100;
  const loan = Math.min(owed, (price * maxLoanPct(price)) / 100);
  // The 4% was paid when the off-plan contract was registered; the title deed, mortgage and office costs are left.
  const { fees } = cashToClose({ price, downPct: 100 - (loan / price) * 100, offPlanHandover: true });
  return { owed, loan, topUp: owed - loan, fees, cash: owed - loan + fees, monthly: emi(loan, ILLUSTRATIVE_RATE, TERM_YEARS), income: incomeFor(loan) };
}

export const developerOf = (p: Project) => DEVELOPERS.find((d) => d.slug === p.dev)!;

/** The projects closest in price: by other developers, the comparison a buyer makes next, or by the same one. */
export function similarProjects(slug: string, count = 3, sameDeveloper = false) {
  const own = headline(slug);
  const me = PROJECTS.find((p) => p.slug === slug);
  if (!own || !me) return [];
  return PROJECTS.filter((p) => p.slug !== slug && (p.dev === me.dev) === sameDeveloper)
    .flatMap((project) => {
      const typical = headline(project.slug);
      return typical ? [{ project, typical }] : [];
    })
    .sort((a, b) => Math.abs(Math.log(a.typical.price / own.price)) - Math.abs(Math.log(b.typical.price / own.price)))
    .slice(0, count);
}

/** 2026-12-07 → December 2026 */
export const monthYear = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));

export type ProjectRow = { project: Project; developer: string; typical: Typical | null; sales: number; soldAs: SoldAs };
/** One project on one line, for the developer pages and the overview. */
export function projectRow(project: Project): ProjectRow {
  const records = projectRecords(project.slug);
  return { project, developer: developerOf(project).name, typical: headline(project.slug), sales: records.reduce((n, r) => n + r.sales, 0), soldAs: soldAs(records) };
}

const byPriceUp = (a: ProjectRow, b: ProjectRow) => (a.typical?.price ?? Infinity) - (b.typical?.price ?? Infinity);
export const projectRows = (projects: Project[] = PROJECTS) => projects.map(projectRow).sort(byPriceUp);

/** The overview's groups. AED 5M is where the Central Bank's limit on a first home drops from 80% to 70% for expats. */
export const PRICE_BANDS = [
  { id: 'under-2m', title: 'Typical home under AED 2M', from: 0, to: 2_000_000 },
  { id: '2m-to-3m', title: 'AED 2M to 3M', from: 2_000_000, to: 3_000_000 },
  { id: '3m-to-5m', title: 'AED 3M to 5M', from: 3_000_000, to: 5_000_001 },
  { id: 'above-5m', title: 'Above AED 5M', from: 5_000_001, to: Infinity },
] as const;
export const inBand = (rows: ProjectRow[], b: (typeof PRICE_BANDS)[number]) => rows.filter((r) => r.typical && r.typical.price >= b.from && r.typical.price < b.to);
