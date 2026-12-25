import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { PageHero, Section, CtaBand, LinkGrid, FaqList } from '@/components/ui';
import { ISLAMIC_CONV_FAQS } from '@/data/islamic-conventional';
import RateTable from '@/components/RateTable';
import Calculator from '@/components/calc/Calculator';
import { COMPARISONS, type Comparison } from '@/data/compare';
import { BANKS, bankBy, type Bank } from '@/data/banks';
import { COVER_RULES, PAIR_ADVICE, SALARY_RULES, type BankTerms } from '@/data/bank-terms';
import { AfterFixedTable, BankLogo, PairTable, Points, publishedRows, RuleTable, TermSources } from '@/components/BankTerms';
import { CHECKED, LABELS, noTerms, PUBLISHED, shortTerm, termsOf, type Term } from '@/lib/bank-terms';
import { longDate } from '@/lib/area-costs';
import { fitTitle, fitDescription, pageOg } from '@/lib/seo-meta';

export const dynamicParams = false;
export const generateStaticParams = () => COMPARISONS.map((c) => ({ slug: c.slug }));
const find = (s: string) => COMPARISONS.find((c) => c.slug === s);

/** Pages about two banks lead with what the banks publish; the guides keep their own title. */
function about(c: Comparison) {
  if (c.kind !== 'banks')
    return { title: fitTitle(c.title), description: fitDescription(TOPIC_ABOUT[c.topic!]) };
  const [a, b] = [bankBy(c.a!)!, bankBy(c.b!)!];
  return { title: fitTitle(`${a.short} or ${b.short} Mortgage: Salary, Fees and Rules`), description: fitDescription(opening(c, a, b)) };
}
const TOPIC_ABOUT: Record<NonNullable<Comparison['topic']>, string> = {
  'conv-islamic': 'How Islamic home finance differs from a conventional mortgage in the UAE, and what each bank asks for: salary, set-up cost, buyers abroad and off-plan.',
  'fixed-terms': 'How long UAE banks let you fix a mortgage rate, from one to five years, and which EIBOR the rate follows afterwards, bank by bank.',
  'salary-transfer': 'Nine UAE banks compared: where you must move your salary to get a mortgage, where it is your choice, and what you gain if you do.',
  'cc-dbr': 'UAE banks count part of every credit-card limit as a monthly debt, even if you pay the card in full. See what your limits do to your mortgage.',
  'external-life': 'Which UAE banks accept your own life insurance for a mortgage, which keep you to a list, and what some charge to assign a policy.',
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = find((await params).slug);
  if (!c) return {};
  const { title, description } = about(c);
  return { title, description, alternates: { canonical: `/rates/compare/${c.slug}` }, openGraph: pageOg(title, description, `/rates/compare/${c.slug}`) };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const c = find((await params).slug);
  if (!c) notFound();
  const crumbs = [
    { name: 'Banks', href: '/rates' },
    { name: 'Compare', href: '/rates#compare' },
    { name: c.title, href: `/rates/compare/${c.slug}` },
  ];
  // Pages that share a bank with this one come first.
  const near = (x: Comparison) => [x.a, x.b].filter((k) => k && (k === c.a || k === c.b)).length;
  const more = COMPARISONS.filter((x) => x.slug !== c.slug)
    .sort((x, y) => near(y) - near(x))
    .slice(0, 6)
    .map((x) => ({ title: x.title.replace(/ Guide$/, ''), href: `/rates/compare/${x.slug}` }));
  return (
    <>
      {c.kind === 'banks' ? <BankPair c={c} crumbs={crumbs} /> : <Topic c={c} crumbs={crumbs} />}
      <Section tone="mist" title="More comparisons">
        <LinkGrid links={more} />
      </Section>
      <CtaBand />
    </>
  );
}

/** The first lines on a pair: our reading of both, or what we can say when one bank's terms are not confirmed. */
function opening(c: Comparison, a: Bank, b: Bank) {
  if (PAIR_ADVICE[c.slug]) return PAIR_ADVICE[c.slug].opening;
  const ta = termsOf(a.key);
  const known = ta ? a : b;
  const other = ta ? b : a;
  return `${known.name} publishes its salary, fee and age rules. We have not confirmed ${other.name}’s, so this page shows ${known.short}’s answers and what ${PUBLISHED.banks} banks publish, as a yardstick for ${other.short}’s offer.`;
}

const ROWS: Term[] = ['income', 'loan', 'years', 'age', 'abroad', 'offPlan', 'fee', 'valuation', 'cost', 'approval', 'extra'];

function BankPair({ c, crumbs }: { c: Comparison; crumbs: { name: string; href: string }[] }) {
  const a = bankBy(c.a!)!;
  const b = bankBy(c.b!)!;
  const [ta, tb] = [termsOf(a.key), termsOf(b.key)];
  const hero = (
    <PageHero crumbs={crumbs} eyebrow="Two banks, side by side" title={`${a.name} or ${b.name}: which mortgage fits you?`} capsule={opening(c, a, b)} aside={<PairPanel a={a} b={b} />}>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/get-started" className="btn btn-primary">
          Compare them for me
        </Link>
        <Link href="/contact" className="btn btn-ghost">
          Talk to an adviser
        </Link>
      </div>
    </PageHero>
  );
  if (ta && tb)
    return (
      <>
        {hero}
        <Section title="Which one fits you">
          <div className="grid gap-4 md:grid-cols-2">
            {([[a, PAIR_ADVICE[c.slug].a], [b, PAIR_ADVICE[c.slug].b]] as [Bank, string[]][]).map(([x, reasons]) => (
              <div key={x.key} className="bw-surface bw-termlist">
                <h3>Choose {x.name} if</h3>
                <ul className="mt-4 space-y-3.5">
                  {reasons.map((reason) => (
                    <li key={reason} className="flex gap-3 text-[15.5px] leading-relaxed text-slate">
                      <Check size={18} strokeWidth={2.4} className="mt-1 shrink-0 text-teal" aria-hidden="true" />
                      {reason}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>
        <Section tone="mist" title="What each bank publishes">
          <PairTable caption={`${a.name} and ${b.name} mortgage terms`} heads={[name(a), name(b)]} rows={ROWS.map((k) => [LABELS.en[k], shortTerm(ta, k), shortTerm(tb, k)])} />
          <TermSources terms={[ta, tb]} />
        </Section>
        <Section title="Questions people ask about these two">
          <div className="max-w-3xl">
            <FaqList faqs={pairFaqs(c, a, b, ta, tb)} />
          </div>
        </Section>
      </>
    );
  const known = ta ? a : b;
  const terms = (ta ?? tb)!;
  const other = ta ? b : a;
  const elsewhere = Object.fromEntries(publishedRows());
  return (
    <>
      {hero}
      <Section title={`${known.short}’s answers, and what to ask ${other.short}`} intro={`Put the same questions to ${other.name} and write its answers beside these.`}>
        <PairTable
          caption={`${known.name} mortgage terms beside what other banks publish`}
          heads={[name(known), `Across ${PUBLISHED.banks} banks`]}
          rows={(['income', 'cost', 'abroad', 'offPlan', 'extra'] as Term[]).map((k) => [LABELS.en[k], shortTerm(terms, k), elsewhere[k]])}
        />
        <p className="bw-note mt-6">
          We had not confirmed {other.name}’s current terms on {longDate(CHECKED)}, so none are shown. Its own page is <a href={noTerms(other.key).site} rel="noopener" className="underline underline-offset-2 hover:text-teal">here</a>.
        </p>
        <TermSources terms={[terms]} />
      </Section>
      <Section tone="mist" title={`What stands out about ${known.short}`}>
        <Points points={terms.notes} />
      </Section>
    </>
  );
}

const name = (b: Bank) => <Link href={`/rates/${b.slug}`} className="hover:text-teal hover:underline">{b.name}</Link>;

function PairPanel({ a, b }: { a: Bank; b: Bank }) {
  return (
    <div className="bw-pricecard bw-bankcard">
      {[a, b].map((x, i) => {
        const t = termsOf(x.key);
        const lines = t ? (['income', 'cost', 'abroad'] as Term[]).flatMap((k) => { const v = shortTerm(t, k); return v ? [[LABELS.en[k], v] as const] : []; }) : [];
        return (
          <div key={x.key} className={i ? 'mt-7' : undefined}>
            <Link href={`/rates/${x.slug}`} aria-label={x.name}>
              <BankLogo bank={x} />
            </Link>
            {t ? (
              <dl className="!mt-3">
                {lines.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="bw-pricecard__meta">Terms not confirmed yet. We check them with the bank for you.</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

function pairFaqs(c: Comparison, a: Bank, b: Bank, ta: BankTerms, tb: BankTerms) {
  const both = (x: string, y: string) => `${a.name}: ${x} ${b.name}: ${y}`;
  const salary = { q: `Which asks for a lower salary, ${a.short} or ${b.short}?`, a: both(ta.who, tb.who) };
  const abroad = { q: `Do ${a.short} and ${b.short} lend to buyers who live abroad?`, a: both(ta.abroadNote, tb.abroadNote) };
  const early = { q: 'Which is better for paying back early?', a: both(ta.early, tb.early) };
  const offPlan = { q: `Do ${a.short} and ${b.short} lend on off-plan homes?`, a: both(ta.offPlanNote, tb.offPlanNote) };
  return c.focus === 'non-resident' ? [abroad, salary, offPlan, early] : [salary, abroad, offPlan, early];
}

const SourceNote = () => (
  <p className="bw-note mt-4">From the banks’ own documents, read on {longDate(CHECKED)}. Each bank’s page lists the ones we used. Banks change their rules, so confirm before you apply.</p>
);

function Topic({ c, crumbs }: { c: Comparison; crumbs: { name: string; href: string }[] }) {
  const t = c.topic!;
  if (t === 'conv-islamic') {
    return (
      <>
        <PageHero
          crumbs={crumbs}
          eyebrow="Structure guide"
          title={c.title}
          capsule="Conventional UAE mortgages charge interest on a loan principal, while Sharia-compliant home finance uses asset-based contracts—most commonly Ijara (lease-to-own, repricing off EIBOR after an initial fixed term) or Murabaha (deferred-payment sale with fixed profit). Both follow the same CBUAE LTV, 50% DBR and early-settlement caps."
        />
        <Section title="Islamic home finance lenders">
          <RateTable banks={BANKS.filter((x) => x.type === 'Islamic')} />
        </Section>
        <Section tone="mist" title="Conventional mortgage lenders">
          <RateTable banks={BANKS.filter((x) => x.type !== 'Islamic')} />
        </Section>
        <Section title="FAQ">
          <div className="max-w-3xl"><FaqList faqs={ISLAMIC_CONV_FAQS} /></div>
        </Section>
      </>
    );
  }
  if (t === 'fixed-terms') {
    return (
      <>
        <PageHero
          crumbs={crumbs}
          eyebrow="Structure guide"
          title={c.title}
          capsule="UAE banks fix the rate for one, two, three or five years. After that it follows EIBOR plus the bank’s margin. A short fix brings the change sooner; three or five years keep the payment steady for longer. HSBC and FAB publish all four lengths."
        />
        <Section title="Compare fixed duration & revert margin on your numbers">
          <div className="bw-surface p-5 sm:p-8">
            <Calculator slug="fixed-to-revert-analyzer" />
          </div>
        </Section>
        <Section tone="mist" title="How long each bank fixes the rate" intro="No rates here: only the length of the fixed period and what the rate follows afterwards.">
          <AfterFixedTable />
          <SourceNote />
        </Section>
      </>
    );
  }
  if (t === 'salary-transfer') {
    return (
      <>
        <PageHero
          crumbs={crumbs}
          eyebrow="Structure guide"
          title={c.title}
          capsule="At most UAE banks, moving your salary is your choice. It can lower the income you need, the fees or the rate. Keeping it where it is leaves you free if you change jobs. RAKBANK requires it from employees, and National Bank of Fujairah can."
        />
        <Section title="What nine banks say">
          <RuleTable caption="Whether each bank needs your salary paid into it" head={['Bank', 'Salary transfer', 'What changes if you move it']} rows={SALARY_RULES.map(([k, rule, effect]) => [termsOf(k)!, rule, effect])} />
          <SourceNote />
        </Section>
        <Section tone="mist" title="See what a lower rate is worth on your loan">
          <div className="bw-surface p-5 sm:p-8">
            <Calculator slug="mortgage-calculator" />
          </div>
        </Section>
      </>
    );
  }
  if (t === 'cc-dbr') {
    return (
      <>
        <PageHero
          crumbs={crumbs}
          eyebrow="Guide"
          title={c.title}
          capsule="Under the CBUAE 50% Debt Burden Ratio rule, banks include a percentage of your total granted credit card limits—even if your monthly statement balance is paid in full—when calculating monthly debt obligations. Lowering unused card limits or obtaining formal closure letters before applying directly increases borrowing capacity."
        />
        <Section title="Test card-limit impact on your borrowing capacity">
          <div className="bw-surface p-5 sm:p-8">
            <Calculator slug="dbr-borrowing-power" />
          </div>
        </Section>
      </>
    );
  }
  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow="Insurance guide"
        title={c.title}
        capsule="Banks ask for life cover, or takaful, for what is left on the mortgage. National Bank of Fujairah, ADIB and CBI accept your own policy. ADCB and RAKBANK publish a fee for assigning one. HSBC, FAB, CBD and Al Hilal keep you to a list."
      />
      <Section title="What eleven banks say about your own policy">
        <RuleTable caption="Whether each bank accepts life cover from another insurer" head={['Bank', 'Your own policy', 'The rule']} rows={COVER_RULES.map(([k, rule, detail]) => [termsOf(k)!, rule, detail])} />
        <SourceNote />
      </Section>
      <Section tone="mist" title="Compare two written policy quotes">
        <div className="bw-surface p-5 sm:p-8">
          <Calculator slug="life-insurance-assignment-audit" />
        </div>
      </Section>
    </>
  );
}
