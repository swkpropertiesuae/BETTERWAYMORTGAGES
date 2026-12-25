// Official records for one off-plan project: the header card, the building table, prices by size, what is left to pay
// at handover and the latest registered sales. All words are plain English; the figures come from project-records.json.
import type { ReactNode } from 'react';
import Link from 'next/link';
import { aedN, near } from '@/components/AreaPrices';
import { longDate, START_INCOME, TERM_YEARS } from '@/lib/area-costs';
import { ILLUSTRATIVE_RATE } from '@/lib/math';
import { handoverCost, monthYear, RECORD_SOURCE, soldAs, typicalPrice, type ProjectRecord, type ProjectRow, type SoldAs, type Typical } from '@/lib/project-records';

const n0 = (n: number) => Math.round(n).toLocaleString('en-US');
const sqft = (sqm: number) => n0(sqm * 10.7639);
export const WINDOW = `12 months to ${longDate(RECORD_SOURCE.through)}`;
export const basisText = (t: Typical) => (t.basis === 'median' ? `${n0(t.sales)} registered sales, ${WINDOW}` : `middle of the ${t.sales} latest registered sales`);

/** The panel beside the page heading: a typical home, and what the last payment at handover looks like. */
export function HandoverCard({ typical, left = 50 }: { typical: Typical; left?: number }) {
  const c = handoverCost(typical.price, left);
  const rows: [string, string, string][] = [
    ['Left to pay at handover', near(c.owed), `if ${left}% of the price is still owed`],
    ['Monthly payment', near(c.monthly), `${ILLUSTRATIVE_RATE}% example, ${TERM_YEARS} years`],
    ['Income a bank looks for', near(c.income), c.income === START_INCOME ? 'a month, where most banks start' : 'a month, no other debts'],
  ];
  return (
    <div className="bw-pricecard" data-project-price>
      <p className="bw-pricecard__label">Typical home, {typical.record.name}</p>
      <p className="bw-pricecard__price num">
        <small>AED</small> {n0(typical.price)}
      </p>
      <p className="bw-pricecard__meta">{basisText(typical).replace(/^./, (x) => x.toUpperCase())}</p>
      <dl>
        {rows.map(([k, v, note]) => (
          <div key={k}>
            <dt>
              {k}
              <span>{note}</span>
            </dt>
            <dd className="num">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

const SOLD_AS: Record<SoldAs, string> = { 'off-plan': 'Off-plan', ready: 'Finished homes', both: 'Both', unknown: '–' };

/** One row per building or phase: what homes sell for, how many sold, and whether they were sold finished. */
export function BuildingTable({ records, project }: { records: ProjectRecord[]; project: string }) {
  const planned = records.some((r) => r.register);
  // Villas registered by plot have neither figure: leave the column out rather than fill it with dashes.
  const perFoot = records.some((r) => r.sqft);
  const known = records.some((r) => soldAs([r]) !== 'unknown');
  const max = Math.max(...records.map((r) => typicalPrice(r)?.price ?? 0));
  return (
    <div className="bw-surface overflow-hidden">
      <table className="bw-pricetable">
        <caption className="sr-only">{project}: typical price, sales and how homes were sold, by building</caption>
        <thead>
          <tr>
            <th scope="col">Building or phase</th>
            <th scope="col">Typical price</th>
            {perFoot && <th scope="col">Per sq ft</th>}
            <th scope="col">Sales in 12 months</th>
            {known && <th scope="col">Sold as</th>}
            {planned && <th scope="col">Built</th>}
            {planned && <th scope="col">Completion</th>}
          </tr>
        </thead>
        <tbody>
          {records.map((r) => {
            const t = typicalPrice(r);
            return (
              <tr key={r.name}>
                <th scope="row">{r.name}</th>
                <td data-label="Typical price">
                  <span className="num">{t ? aedN(t.price) : '–'}</span>
                  {t && records.length > 1 && <i className="bw-pricetable__bar" aria-hidden="true" style={{ width: `${(t.price / max) * 100}%` }} />}
                </td>
                {perFoot && <td data-label="Per sq ft"><span className="num">{r.sqft ? aedN(r.sqft) : '–'}</span></td>}
                <td data-label="Sales in 12 months"><span className="num">{n0(r.sales)}</span></td>
                {known && <td data-label="Sold as">{SOLD_AS[soldAs([r])]}</td>}
                {planned && <td data-label="Built"><span className="num">{r.register ? `${r.register.built}%` : '–'}</span></td>}
                {planned && <td data-label="Completion">{r.register ? `Planned ${monthYear(r.register.planned)}` : '–'}</td>}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** Prices by size, each with the last half of the price paid by a mortgage at handover. */
export function SizeTable({ record }: { record: ProjectRecord }) {
  const sizes = record.sizes ?? [];
  const max = Math.max(...sizes.map((s) => s.price));
  return (
    <div className="bw-surface overflow-hidden">
      <table className="bw-pricetable">
        <caption className="sr-only">Typical prices by size in {record.name}, and the payment when half is left at handover</caption>
        <thead>
          <tr>
            <th scope="col">Home</th>
            <th scope="col">Typical price</th>
            <th scope="col">Size, sq ft</th>
            <th scope="col">Half left to pay</th>
            <th scope="col">Monthly payment</th>
            <th scope="col">Sales</th>
          </tr>
        </thead>
        <tbody>
          {sizes.map((s) => {
            const c = handoverCost(s.price, 50);
            return (
              <tr key={s.home}>
                <th scope="row">{s.home}</th>
                <td data-label="Typical price">
                  <span className="num">{aedN(s.price)}</span>
                  {sizes.length > 1 && <i className="bw-pricetable__bar" aria-hidden="true" style={{ width: `${(s.price / max) * 100}%` }} />}
                </td>
                <td data-label="Size, sq ft"><span className="num">{sqft(s.sqm)}</span></td>
                <td data-label="Half left to pay"><span className="num">{near(c.owed)}</span></td>
                <td data-label="Monthly payment"><span className="num">{near(c.monthly)}</span></td>
                <td data-label="Sales"><span className="num">{n0(s.sales)}</span></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** The same home under different payment plans: the more is left for handover, the bigger the loan. Every share shown is
 *  below the bank's limit, so the loan is the whole last payment and the buyer pays the fees. */
export function HandoverTable({ price, shares = [20, 30, 40, 50, 60] }: { price: number; shares?: number[] }) {
  return (
    <div className="bw-surface overflow-hidden">
      <table className="bw-pricetable">
        <caption className="sr-only">What is left to pay at handover on a home at {aedN(price)}, by payment plan</caption>
        <thead>
          <tr>
            <th scope="col">Left for handover</th>
            <th scope="col">Last payment</th>
            <th scope="col">Monthly payment</th>
            <th scope="col">Income needed</th>
            <th scope="col">Fees left</th>
          </tr>
        </thead>
        <tbody>
          {shares.map((s) => {
            const c = handoverCost(price, s);
            return (
              <tr key={s}>
                <th scope="row">{s}% of the price</th>
                <td data-label="Last payment">
                  <span className="num">{near(c.owed)}</span>
                  <i className="bw-pricetable__bar" aria-hidden="true" style={{ width: `${(s / shares[shares.length - 1]) * 100}%` }} />
                </td>
                <td data-label="Monthly payment"><span className="num">{near(c.monthly)}</span></td>
                <td data-label="Income needed"><span className="num">{near(c.income)}</span></td>
                <td data-label="Fees left"><span className="num">{near(c.fees)}</span></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

const day = (iso: string) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));

/** The newest sales in the records, so a buyer can place their own contract price among them. */
export function RecentSales({ record, rows = 5 }: { record: ProjectRecord; rows?: number }) {
  const recent = record.recent.slice(0, rows);
  const known = recent.some((s) => !s.home.includes('by plot'));
  return (
    <div className="bw-surface overflow-hidden">
      <table className="bw-pricetable bw-sales">
        <caption className="sr-only">Latest registered sales in {record.name}</caption>
        <thead>
          <tr>
            <th scope="col">Date</th>
            <th scope="col">Price</th>
            <th scope="col">Home</th>
            <th scope="col">Size</th>
            {known && <th scope="col">Sold as</th>}
          </tr>
        </thead>
        <tbody>
          {recent.map((s, i) => (
            <tr key={i}>
              <th scope="row">{day(s.date)}</th>
              <td data-label="Price"><span className="num">{aedN(s.price)}</span></td>
              <td data-label="Home">{s.home}</td>
              <td data-label="Size"><span className="num">{sqft(s.sqm)}</span> sq ft</td>
              {known && <td data-label="Sold as">{s.home.includes('by plot') ? '–' : s.ready ? 'Finished home' : 'Off-plan'}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const link = 'font-medium text-[#0e6954] underline underline-offset-2';

/** Method and credit, with a link to the exact record of every building. */
export function RecordSource({ records, children }: { records: ProjectRecord[]; children?: ReactNode }) {
  return (
    <p className="mt-5 max-w-4xl text-[13px] leading-relaxed text-[#4a5568]">
      {children} Source: {RECORD_SOURCE.name}, {WINDOW} (
      {records.map((r, i) => (
        <span key={r.url}>
          {i > 0 && ', '}
          <a href={r.url} rel="noopener" className={link}>{r.name}</a>
        </span>
      ))}
      ; <a href={RECORD_SOURCE.licenceUrl} rel="noopener license" className="underline underline-offset-2">licence {RECORD_SOURCE.licence}</a>).
      {records.some((r) => r.register) && ' A planned completion is the date in the Land Department’s project register, not a promise.'}
    </p>
  );
}

export const an = (name: string) => (/^[AEIOU]/i.test(name) ? 'an' : 'a');

/** Many projects side by side: the developer pages and the overview. */
export function ProjectTable({ rows, caption, by = 'developer' }: { rows: ProjectRow[]; caption: string; by?: 'developer' | 'community' }) {
  return (
    <div className="bw-surface overflow-hidden">
      <table className="bw-pricetable bw-projects">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Project</th>
            <th scope="col">Typical price</th>
            <th scope="col">Half left at handover</th>
            <th scope="col">Monthly payment</th>
            <th scope="col">Sales in 12 months</th>
            <th scope="col">Sold as</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => {
            const c = r.typical && handoverCost(r.typical.price, 50);
            return (
              <tr key={r.project.slug}>
                <th scope="row">
                  <Link href={`/handover/${r.project.dev}/${r.project.slug}`}>{r.project.name}</Link>
                  <small>{by === 'developer' ? `${r.developer} · ${r.project.community}` : r.project.community}</small>
                </th>
                <td data-label="Typical price"><span className="num">{r.typical ? aedN(r.typical.price) : '–'}</span></td>
                <td data-label="Half left at handover"><span className="num">{c ? near(c.owed) : '–'}</span></td>
                <td data-label="Monthly payment"><span className="num">{c ? near(c.monthly) : '–'}</span></td>
                <td data-label="Sales in 12 months"><span className="num">{r.sales ? n0(r.sales) : '–'}</span></td>
                <td data-label="Sold as">{SOLD_AS[r.soldAs]}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** The short credit under a table of many projects; each project page links to its exact records. */
export function RecordCredit() {
  return (
    <p className="mt-5 max-w-4xl text-[13px] leading-relaxed text-[#4a5568]">
      The typical price is the median of registered sales in the {WINDOW}, in the project’s building with the most sales. Where villas are registered by plot, it is the middle of the latest sales. “Off-plan” means the sales were registered before completion. Source:{' '}
      <a href={RECORD_SOURCE.url} rel="noopener" className={link}>{RECORD_SOURCE.name}</a> (<a href={RECORD_SOURCE.licenceUrl} rel="noopener license" className="underline underline-offset-2">licence {RECORD_SOURCE.licence}</a>); each project page links to its own records. Payments are our own sums at a {ILLUSTRATIVE_RATE}% example rate over {TERM_YEARS} years.
    </p>
  );
}
