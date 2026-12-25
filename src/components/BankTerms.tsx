// What one bank publishes about its home loans: the card in the header, the two term lists, the side-by-side tables and
// the documents behind them. Figures come from src/data/bank-terms.ts through src/lib/bank-terms.ts.
import type { ReactNode } from 'react';
import Link from 'next/link';
import type { Bank } from '@/data/banks';
import type { BankTerms } from '@/data/bank-terms';
import { bankOf, CHECKED, COMPARED, docMonth, isCeiling, LABELS, money, orNone, PUBLISHED, setUpCost, SHORT_LABELS, shortTerm, type Lang, type Term } from '@/lib/bank-terms';
import { longDate } from '@/lib/area-costs';

const COPY = {
  en: {
    cost: 'Set-up fee and valuation', costNote: 'on an AED 1.5 million loan, with VAT', most: 'at most, ',
    who: 'Who can borrow', pay: 'What you pay the bank', earlyLabel: 'Paying it all off early', early: '1.05% of what is left, up to AED 10,500',
    others: `What ${PUBLISHED.banks} other banks publish`,
  },
  ar: {
    cost: 'رسوم الترتيب والتقييم', costNote: 'لتمويل 1.5 مليون درهم، شاملة الضريبة', most: 'كحد أقصى، ',
    who: 'من يمكنه التقديم', pay: 'ما تدفعه للبنك', earlyLabel: 'سداد كامل التمويل مبكراً', early: '1.05% من المتبقي، وبحد أقصى 10,500 درهم',
    others: `ما تعلنه ${PUBLISHED.banks} بنكاً آخر`,
  },
};

export function BankLogo({ bank, name = bank.name }: { bank: Bank; name?: string }) {
  return (
    <span className="bw-banklogo">
      <img src={bank.logo} alt={`${name} logo`} decoding="async" />
    </span>
  );
}

/** The panel beside the page heading. */
export function BankCard({ terms, lang = 'en' }: { terms: BankTerms; lang?: Lang }) {
  const c = COPY[lang];
  const bank = bankOf(terms);
  const cost = isCeiling(terms) ? null : setUpCost(terms);
  const rows = (['income', 'abroad', 'offPlan', 'extra', 'age', 'loan', 'years'] as Term[])
    .flatMap((k) => { const v = shortTerm(terms, k, lang); return v ? [[LABELS[lang][k], v] as const] : []; })
    .slice(0, cost === null ? 5 : 4);
  return (
    <div className="bw-pricecard bw-bankcard" data-bank-terms>
      <BankLogo bank={bank} name={lang === 'ar' ? bank.ar : bank.name} />
      {cost !== null && (
        <>
          <p className="bw-pricecard__label mt-5">{c.cost}</p>
          <p className="bw-pricecard__price num">{lang === 'ar' ? money(cost, 'ar') : <><small>AED</small> {Math.round(cost).toLocaleString('en-US')}</>}</p>
          <p className="bw-pricecard__meta">{terms.fee?.upTo ? c.most : ''}{c.costNote}</p>
        </>
      )}
      <dl>
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

const span = (from: number, to: number, lang: Lang) => (lang === 'ar' ? `${Math.round(from).toLocaleString('en-US')} إلى ${money(to, 'ar')}` : `AED ${Math.round(from).toLocaleString('en-US')} to ${Math.round(to).toLocaleString('en-US')}`);
/** What the banks we could read publish, as ranges. */
export function publishedRows(lang: Lang = 'en'): [term: Term, value: string][] {
  const p = PUBLISHED;
  const ofBanks = ([yes, all]: readonly [number, number]) => (lang === 'ar' ? `${yes} من ${all} بنكاً` : `${yes} of ${all} banks lend`);
  return [
    ['income', span(p.income[0], p.income[1], lang)],
    ['cost', `${span(p.cost[0], p.cost[1], lang)} ${lang === 'ar' ? `في ${p.cost[2]} بنوك` : `at ${p.cost[2]} banks`}`],
    ['abroad', ofBanks(p.abroad)],
    ['offPlan', ofBanks(p.offPlan)],
    ['extra', lang === 'ar' ? `من ${p.extra[0]}% إلى ${p.extra[1]}% سنوياً` : `${p.extra[0]}% to ${p.extra[1]}% a year at ${p.extra[2]} banks`],
  ];
}

/** The header panel for a lender whose own terms are not confirmed. */
export function MarketCard({ bank, lang = 'en' }: { bank: Bank; lang?: Lang }) {
  return (
    <div className="bw-pricecard bw-bankcard" data-bank-market>
      <BankLogo bank={bank} name={lang === 'ar' ? bank.ar : bank.name} />
      <p className="bw-pricecard__label mt-5">{COPY[lang].others}</p>
      <dl>
        {publishedRows(lang).map(([k, v]) => (
          <div key={k}>
            <dt>{LABELS[lang][k]}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Everything the bank publishes, in two lists. A gap says so. */
export function TermSheet({ terms, lang = 'en' }: { terms: BankTerms; lang?: Lang }) {
  const c = COPY[lang];
  const list = (keys: Term[]) => keys.map((k) => [LABELS[lang][k], shortTerm(terms, k, lang)] as const);
  const groups: [string, (readonly [string, string | null])[]][] = [
    [c.who, list(['income', 'loan', 'years', 'age', 'abroad', 'offPlan'])],
    [c.pay, [...list(['fee', 'valuation', 'cost', 'approval', 'extra']), [c.earlyLabel, c.early]]],
  ];
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {groups.map(([title, rows]) => (
        <div key={title} className="bw-surface bw-termlist">
          <h3>{title}</h3>
          <dl>
            {rows.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd className={v ? undefined : 'is-none'}>{orNone(v, lang)}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}

const HEAD: Record<Lang, { bank: string; notConfirmed: string; caption: string; type: Record<string, string> }> = {
  en: { bank: 'Bank', notConfirmed: 'Not confirmed yet. Ask us and we check with the lender.', caption: 'What each bank publishes about its home loans', type: { Dual: 'Conventional and Islamic', Islamic: 'Islamic', Conventional: 'Conventional' } },
  ar: { bank: 'البنك', notConfirmed: 'لم تتأكد شروطه بعد. اسألنا ونتحقق من الجهة الممولة.', caption: 'ما يعلنه كل بنك عن التمويل العقاري', type: { Dual: 'تقليدي وإسلامي', Islamic: 'إسلامي', Conventional: 'تقليدي' } },
};
const COLUMNS: Term[] = ['income', 'cost', 'abroad', 'offPlan', 'extra'];

/** Banks side by side, one row each. `current` marks the bank whose page this is. */
export function BankTable({ banks, terms, current, lang = 'en' }: { banks: Bank[]; terms: (key: string) => BankTerms | undefined; current?: string; lang?: Lang }) {
  const h = HEAD[lang];
  const base = lang === 'ar' ? '/ar/rates' : '/rates';
  const [adib, dib] = ['adib', 'dib'].map((k) => banks.some((b) => b.key === k));
  return (
    <>
      <div className="bw-surface overflow-hidden">
        <table className="bw-pricetable bw-banks">
          <caption className="sr-only">{h.caption}</caption>
          <thead>
            <tr>
              <th scope="col">{h.bank}</th>
              {COLUMNS.map((k) => (
                <th key={k} scope="col">{SHORT_LABELS[lang][k]}{k === 'cost' && '*'}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {banks.map((b) => {
              const t = terms(b.key);
              return (
                <tr key={b.key} className={b.key === current ? 'is-current' : undefined}>
                  <th scope="row">
                    <span className="bw-banks__name">
                      <span className="bw-banks__logo" aria-hidden="true"><img src={b.logo} alt="" loading="lazy" decoding="async" /></span>
                      <span>
                        {b.key === current ? (lang === 'ar' ? b.ar : b.name) : <Link href={`${base}/${b.slug}`}>{lang === 'ar' ? b.ar : b.name}</Link>}
                        <small>{h.type[b.type]}</small>
                      </span>
                    </span>
                  </th>
                  {t ? (
                    COLUMNS.map((k) => {
                      const v = shortTerm(t, k, lang);
                      return <td key={k} data-label={SHORT_LABELS[lang][k]} className={v ? undefined : 'is-none'}>{orNone(v, lang)}</td>;
                    })
                  ) : (
                    <td colSpan={COLUMNS.length} className="bw-banks__ask">{h.notConfirmed}</td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="bw-note mt-4">
        {lang === 'ar'
          ? `* رسوم الترتيب والتقييم لتمويل 1.5 مليون درهم، شاملة ضريبة القيمة المضافة. الأرقام من مستندات البنوك كما قرأناها في ${longDate(CHECKED, 'ar')}، وقد تتغير.${adib ? ' لدى مصرف أبوظبي الإسلامي دفعة إيجار مقدمة بدل رسوم الترتيب، والرقم هو حدها الأقصى.' : ''}${dib ? ' ويعلن بنك دبي الإسلامي حدود رسومه فقط: 5,250 درهماً كحد أدنى و105,000 درهم كحد أقصى، أياً كان مبلغ التمويل.' : ''}`
          : `* Set-up fee and valuation on an AED 1.5 million loan, with VAT. Figures are from the banks’ own documents, read on ${longDate(CHECKED)}. Banks change them, so confirm before you apply.${adib ? ' ADIB takes an advance rental payment instead of a set-up fee, and the figure is the most it can be.' : ''}${dib ? ' Dubai Islamic Bank publishes only the limits of its fee: AED 5,250 and AED 105,000, whatever the loan.' : ''}`}
      </p>
    </>
  );
}

/** How long each bank fixes the rate and what the rate follows afterwards. No rate is shown. */
export function AfterFixedTable() {
  const rows = COMPARED.filter((t) => t.follows).sort((a, b) => Number(Boolean(b.fixed)) - Number(Boolean(a.fixed)) || bankOf(a).name.localeCompare(bankOf(b).name));
  return (
    <RuleTable
      caption="How long each bank fixes the rate, and what it follows afterwards"
      head={['Bank', 'Rate can be fixed for', 'Then it follows', 'Lowest rate in the contract']}
      rows={rows.map((t) => [t, orNone(t.fixed ?? null), t.follows!, t.lowest ? 'Yes, the bank says so' : 'Not mentioned'])}
    />
  );
}

/** A plain table of one rule across banks. */
export function RuleTable({ caption, head, rows }: { caption: string; head: string[]; rows: [BankTerms, ...string[]][] }) {
  return (
    <div className="bw-surface overflow-hidden">
      <table className="bw-pricetable bw-banks bw-rules">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map(([t, ...cells]) => (
            <tr key={t.key}>
              <th scope="row"><Link href={`/rates/${bankOf(t).slug}`}>{bankOf(t).name}</Link></th>
              {cells.map((v, i) => <td key={head[i + 1]} data-label={head[i + 1]} className={v === 'Not published' || v === 'Not mentioned' ? 'is-none' : undefined}>{v}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Two columns of answers to the same questions. */
export function PairTable({ caption, heads, rows }: { caption: string; heads: [ReactNode, ReactNode]; rows: [label: string, a: string | null, b: string | null][] }) {
  return (
    <div className="bw-surface overflow-hidden">
      <table className="bw-pairtable">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <td />
            {heads.map((h, i) => <th key={i} scope="col">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, a, b]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {[a, b].map((v, i) => <td key={i} className={v ? undefined : 'is-none'}>{orNone(v)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Short cards: a bold point and one or two sentences. */
export function Points({ points }: { points: [title: string, text: string][] }) {
  return (
    <div className={`grid gap-4 ${points.length === 4 || points.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
      {points.map(([title, text]) => (
        <div key={title} className="card">
          <h3 className="font-display text-[17px] font-bold leading-snug text-navy">{title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-slate">{text}</p>
        </div>
      ))}
    </div>
  );
}

/** The documents the figures were read from. */
export function TermSources({ terms, lang = 'en' }: { terms: BankTerms[]; lang?: Lang }) {
  const seen = new Set<string>();
  const list = terms.flatMap((t) => t.sources).filter((s) => !seen.has(s.url) && seen.add(s.url));
  return (
    <div className="bw-note mt-6">
      <p>
        {lang === 'ar'
          ? `قرأنا هذه المستندات في ${longDate(CHECKED, 'ar')}. قد يغيّر البنك شروطه، وخطاب العرض النهائي هو المرجع.`
          : `We read these documents on ${longDate(CHECKED)}. A bank can change its terms, and only its final offer letter is binding.`}
      </p>
      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5">
        {list.map((s) => (
          <li key={s.url}>
            <a href={s.url} rel="noopener" className="underline underline-offset-2 hover:text-teal" {...(lang === 'ar' ? { lang: 'en', dir: 'ltr' } : {})}>
              {s.name}
            </a>
            {s.dated && `, ${docMonth(s.dated, lang)}`}
          </li>
        ))}
      </ul>
    </div>
  );
}
