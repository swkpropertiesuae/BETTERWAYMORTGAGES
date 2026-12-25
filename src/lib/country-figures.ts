// The sums on the pages for buyers abroad (/mortgages/non-resident-[country]): what typical Dubai homes cost in the buyer's
// own currency, what a weaker currency does to the payment, and when our office is open on their clock.
import rates from '@/data/exchange-rates.json';
import { COUNTRIES, type Country } from '@/data/countries';
import type { Faq } from '@/data/products';
import { OFFICE_HOURS } from '@/data/site';
import { longDate, PRICE_SOURCE, pricedPlaces } from '@/lib/area-costs';
import { DIRHAMS_PER_DOLLAR, purchase, type FigureTable } from '@/lib/mortgage-figures';

/** Currencies held at a fixed rate to the US dollar by their central bank. */
export const FIXED: Record<string, number> = { USD: 1, SAR: 3.75, QAR: 3.64, BHD: 0.376, OMR: 0.3845, JOD: 0.709 };
const MARKET = rates.perDollar as Record<string, number>;
export const RATES_DATE: string | null = rates.date;
export const RATES_SOURCE = { name: rates.source, url: rates.sourceUrl };

export const isFixed = (code: string) => code in FIXED;
export const perDollar = (code: string): number | undefined => FIXED[code] ?? MARKET[code];
/** The currencies we can show for a country; US dollars when we have no rate for its own. */
export const shownIn = (c: Country) => { const known = c.fx.filter((x) => perDollar(x)); return known.length ? known : ['USD']; };

const SIGN: Record<string, string> = { USD: '$', GBP: '£', EUR: '€', INR: '₹', CAD: 'CA$', AUD: 'A$', SGD: 'S$', HKD: 'HK$', BRL: 'R$', CNY: 'CN¥', ZAR: 'R' };
/** Three figures are enough for an amount that moves every day. */
const round3 = (n: number) => Number(n.toPrecision(3));
export function inCurrency(aed: number, code: string) {
  const n = round3((aed / DIRHAMS_PER_DOLLAR) * perDollar(code)!);
  const sign = SIGN[code] ?? `${code} `;
  if (code === 'INR' && n >= 1e7) return `${sign}${+(n / 1e7).toFixed(2)} crore`;
  if (code === 'INR' && n >= 1e5) return `${sign}${+(n / 1e5).toFixed(2)} lakh`;
  return sign + (n >= 1e6 ? `${+(n / 1e6).toFixed(2)} million` : n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2 }));
}

const SHARE = 60;
const aed = (n: number, step = 1) => `AED ${(Math.round(n / step) * step).toLocaleString('en-US')}`;

/** Three places at a low, middle and high price. Each country gets its own three. */
export function placesFor(c: Country) {
  const all = pricedPlaces();
  const third = Math.floor(all.length / 3);
  const i = COUNTRIES.indexOf(c);
  const round = Math.floor(i / third);
  return [i, i + 2 + 3 * round, i + 4 + 5 * round].map((n, k) => all[k * third + (n % third)]);
}

const rateNote = (codes: string[]) => {
  const fixed = codes.filter((x) => isFixed(x) && x !== 'USD');
  const moving = codes.filter((x) => !isFixed(x));
  return [
    fixed.length ? `${fixed.join(' and ')} ${fixed.length > 1 ? 'are' : 'is'} converted at the official fixed rate.` : '',
    moving.length && RATES_DATE ? `${moving.join(' and ')} ${moving.length > 1 ? 'are' : 'is'} converted at the European Central Bank’s rates of ${longDate(RATES_DATE)}. Your bank’s rate will differ.` : '',
  ].filter(Boolean).join(' ');
};

export function countryTable(c: Country): FigureTable {
  const codes = shownIn(c);
  const [code] = codes;
  const several = codes.length > 1;
  return {
    title: `What three Dubai homes cost from ${c.place}`,
    intro: `Typical registered apartment prices, with a ${SHARE}% loan. The cash is your 40% deposit and the purchase costs.`,
    head: several
      ? ['Place', 'Typical price', 'Cash you need', ...codes.map((x) => `Cash in ${x}`), 'Payment a month']
      : ['Place', 'Typical price', `Price in ${code}`, 'Cash you need', `Cash in ${code}`, `Payment a month in ${code}`],
    rows: placesFor(c).map(({ community, place }) => {
      const p = purchase(place.price, SHARE);
      return {
        name: place.label,
        href: `/areas/${community.emirate}/${community.slug}`,
        cells: several
          ? [aed(place.price, 1000), aed(p.total, 1000), ...codes.map((x) => inCurrency(p.total, x)), aed(p.monthly, 10)]
          : [aed(place.price, 1000), inCurrency(place.price, code), aed(p.total, 1000), inCurrency(p.total, code), inCurrency(p.monthly, code)],
      };
    }),
    note: `Median prices registered with the Dubai Land Department to ${longDate(PRICE_SOURCE.through)}, from ${PRICE_SOURCE.name}. Payments use a 4.25% example rate over 25 years. The bank’s set-up fee is extra. ${rateNote(codes)}`.trim(),
  };
}

const orList = (xs: string[]) => (xs.length > 2 ? `${xs.slice(0, -1).join(', ')} or ${xs.at(-1)}` : xs.join(' or '));
/** The opening lines of a country page: what is special about it, then the sum in the buyer's own currency. */
export function countryOpening(c: Country) {
  const codes = shownIn(c);
  const p = purchase(1_500_000, SHARE);
  return `${c.lead} With a ${SHARE}% loan, an AED 1.5 million home in Dubai takes about ${orList(codes.map((x) => inCurrency(p.total, x)))} in cash${codes.length > 1 ? '' : ` and ${inCurrency(p.monthly, codes[0])} a month`}.`;
}

export function countryCard(c: Country) {
  const [code, ...others] = shownIn(c);
  const p = purchase(1_500_000, SHARE);
  return {
    label: 'Cash to buy an AED 1.5 million home',
    value: inCurrency(p.total, code),
    meta: `${aed(p.total, 100)}: 40% deposit and purchase costs`,
    rows: [
      ...others.map((x) => [`The same cash in ${x}`, inCurrency(p.total, x)]),
      ['Monthly payment', inCurrency(p.monthly, code)],
      ...(others.length > 1 ? [] : [['AED 100 is', inCurrency(100, code)]]),
      ['Office hours on your clock', officeSpans(c).january],
      ...(others.length ? [] : [['Largest published share', '65% at Mashreq']]),
    ] as [string, string][],
  };
}

const local = (hhmm: string, day: string, tz: string) =>
  new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: tz }).format(new Date(`${day}T${hhmm}:00+04:00`));
/** 09:25–18:30 in Dubai, on the buyer's clock in January and in July. */
export function officeSpans(c: Country) {
  const [open, close] = OPEN;
  const at = (day: string) => `${local(open, day, c.tz)} to ${local(close, day, c.tz)}`;
  return { january: at('2027-01-15'), july: at('2027-07-15') };
}
const OPEN = [OFFICE_HOURS.opens, OFFICE_HOURS.closes] as const;

export function countryFaqs(c: Country): Faq[] {
  const codes = shownIn(c);
  const code = codes[0];
  const own = c.fx.includes(code) && c.currency.includes(code);
  const p = purchase(1_500_000, SHARE);
  const { january, july } = officeSpans(c);
  return [
    {
      q: `How much cash do I need to buy in Dubai from ${c.place}?`,
      a: `With a 60% loan, an AED 1.5 million home takes ${inCurrency(p.total, code)} (${aed(p.total, 100)}): the deposit of ${inCurrency(p.down, code)} and purchase costs of ${inCurrency(p.fees, code)}. At a bank that lends 50% you need ${inCurrency(purchase(1_500_000, 50).total, code)}.`,
    },
    isFixed(code) && own
      ? { q: `Will the exchange rate change my payment?`, a: code === 'USD' && c.slug !== 'usa' ? `In dollars, no: the dirham is fixed to the US dollar, so ${inCurrency(p.monthly, 'USD')} a month stays the same. In your own currency it can change, because that depends on how it moves against the dollar.` : `No. ${code === 'USD' ? 'The dirham is fixed to the US dollar' : 'Both currencies are fixed to the US dollar'}, so a payment of ${aed(p.monthly, 10)} stays at about ${inCurrency(p.monthly, code)}. The bank’s own rate can still change after your fixed years.` }
      : { q: `What if my currency loses value?`, a: own ? `Your payment rises. If ${code} loses a tenth of its value, a payment of ${inCurrency(p.monthly, code)} becomes ${inCurrency(p.monthly / 0.9, code)}. Keep a few months of payments in dirhams or dollars, so one bad month does not hurt.` : `Your payment rises. It is ${aed(p.monthly, 10)}, about ${inCurrency(p.monthly, 'USD')}, and that stays fixed in dollars. If your currency loses a tenth of its value, the payment costs you 11% more.` },
    {
      q: `When can I reach you from ${c.city}?`,
      a: `Our office is open ${january === july ? `from ${january.replace(' to ', ' until ')} on your clock` : `from ${january.replace(' to ', ' until ')} on your clock in January and ${july.replace(' to ', ' until ')} in July`}, Monday to Saturday. Send a WhatsApp message at any time and we answer when we open.`,
    },
  ];
}
