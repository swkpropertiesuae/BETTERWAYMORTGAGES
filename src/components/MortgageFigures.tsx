// The figures on the mortgage pages: the panel beside the heading, and a plain table that turns into cards on a phone.
import Link from 'next/link';
import type { FigureCard, FigureTable as Table } from '@/lib/mortgage-figures';

const GAP = new Set(['Not published', 'غير معلن', '—']);

export function FigurePanel({ card }: { card: FigureCard }) {
  return (
    <div className="bw-pricecard" data-figure-panel>
      <p className="bw-pricecard__label">{card.label}</p>
      <p className="bw-pricecard__price num">{/^AED /.test(card.value) ? <><small>AED</small> {card.value.slice(4)}</> : card.value}</p>
      <p className="bw-pricecard__meta">{card.meta}</p>
      <dl>
        {card.rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function FigureTable({ table }: { table: Table }) {
  return (
    <>
      <div className="bw-surface overflow-hidden">
        <table className="bw-pricetable bw-banks bw-rules bw-figures" data-cols={table.head.length}>
          <caption className="sr-only">{table.title}</caption>
          <thead>
            <tr>{table.head.map((h, i) => (h ? <th key={h} scope="col">{h}</th> : <td key={i} />))}</tr>
          </thead>
          <tbody>
            {table.rows.map((r) => (
              <tr key={r.name}>
                <th scope="row">{r.href ? <Link href={r.href}>{r.name}</Link> : r.name}</th>
                {r.cells.map((v, i) => (
                  <td key={table.head[i + 1]} data-label={table.head[i + 1]} className={GAP.has(v) ? 'is-none' : undefined}>{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note && <p className="bw-note mt-4">{table.note}</p>}
    </>
  );
}

/** Official pages a mortgage page relies on, besides the banks' own documents. */
export function OfficialSources({ sources, label }: { sources: { name: string; url: string }[]; label: string }) {
  return (
    <div className="bw-note mt-6">
      <p>{label}</p>
      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5">
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} rel="noopener" className="underline underline-offset-2 hover:text-teal">{s.name}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
