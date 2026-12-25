// The date each page last really changed, for the sitemaps, the article data and IndexNow. Search engines stop
// trusting a sitemap whose dates move without a change, so edit a line here only when that section's text, links or
// figures change. The first matching line wins. Pages that carry a dated figure take the figure's own date.
import eibor from '@/data/eibor-snapshot.json';
import exchange from '@/data/exchange-rates.json';
import prices from '@/data/area-prices.json';
import records from '@/data/project-records.json';
import villas from '@/data/villa-prices.json';

const latest = (...days: string[]) => days.sort()[days.length - 1];

const CHANGED: [prefix: string, day: string][] = [
  ['/rates/eibor-live-tracker', latest('2026-12-24', eibor.latest.date)],
  ['/areas', latest('2026-12-25', prices.dataThrough, villas.dataThrough)],
  ['/ar/areas', latest('2026-12-25', prices.dataThrough, villas.dataThrough)],
  ['/ar/rates', '2026-12-25'],
  ['/ar/calculators', '2026-12-25'],
  ['/ar/mortgages', '2026-12-25'],
  ['/insights', '2026-12-25'],
  ['/get-started', '2026-12-25'],
  ['/llms', '2026-12-25'],
  ['/handover', latest('2026-12-25', records.dataThrough)],
  ['/advisory', '2026-12-10'],
  ['/rates', '2026-12-25'],
  ['/mortgages/non-resident-', latest('2026-12-25', prices.dataThrough, exchange.date)],
  ['/mortgages', '2026-12-25'],
  ['/affordability', '2026-12-25'],
  ['/calculators/golden-visa-mortgage-calculator', '2026-12-25'],
  ['/calculators/buyout-refinance-savings', '2026-12-25'],
  ['/docs/', '2026-12-02'],
  ['/hot-offers', '2026-12-18'],
];
const REST = '2026-12-24';

export const lastmod = (path: string) => CHANGED.find(([prefix]) => path.startsWith(prefix))?.[1] ?? REST;
