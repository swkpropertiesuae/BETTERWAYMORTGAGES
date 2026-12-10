import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero, Section, CtaBand, LinkGrid, FaqList } from '@/components/ui';
import { ISLAMIC_CONV_FAQS } from '@/data/islamic-conventional';
import RateTable from '@/components/RateTable';
import Calculator from '@/components/calc/Calculator';
import { COMPARISONS, type Comparison } from '@/data/compare';
import { BANKS, bankBy } from '@/data/banks';
import { fitTitle, fitDescription, pageOg } from '@/lib/seo-meta';

export const dynamicParams = false;
export const generateStaticParams = () => COMPARISONS.map((c) => ({ slug: c.slug }));
const find = (s: string) => COMPARISONS.find((c) => c.slug === s);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = find((await params).slug);
  return c
    ? {
        title: fitTitle(`${c.title} — UAE Mortgage Structure Comparison`),
        description: fitDescription(`${c.title}: compare financing structure, statutory CBUAE rules, and written Final Offer Letter clauses side by side.`),
        alternates: { canonical: `/rates/compare/${c.slug}` }, openGraph: pageOg(fitTitle(`${c.title} — UAE Mortgage Structure Comparison`), fitDescription(`${c.title}: compare financing structure, statutory CBUAE rules, and written Final Offer Letter clauses side by side.`), `/rates/compare/${c.slug}`),
      }
    : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const c = find((await params).slug);
  if (!c) notFound();
  const crumbs = [
    { name: 'Rates', href: '/rates' },
    { name: 'Compare', href: '/rates#compare' },
    { name: c.title, href: `/rates/compare/${c.slug}` },
  ];
  const more = COMPARISONS.filter((x) => x.slug !== c.slug)
    .slice(0, 6)
    .map((x) => ({ title: x.title, href: `/rates/compare/${x.slug}` }));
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

function BankPair({ c, crumbs }: { c: Comparison; crumbs: { name: string; href: string }[] }) {
  const a = bankBy(c.a!)!;
  const b = bankBy(c.b!)!;
  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow="Both on our panel"
        title={`${a.short} or ${b.short}? It depends on you.`}
        capsule={`${a.name} and ${b.name} are both on the Betterway panel. Which one wins depends on your salary, residency, loan size and property — not on a generic table. Share your profile and we will run both, plus 22 more banks, for you. AED 0 advisory fee.`}
      >
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {[a, b].map((x) => (
            <Link
              key={x.slug}
              href={`/rates/${x.slug}`}
              className="inline-flex h-14 items-center rounded-2xl border border-line bg-white px-5 shadow-sm"
            >
              <img loading="lazy" decoding="async" src={x.logo} alt={`${x.name} logo`} className="h-8 w-auto max-w-[160px] object-contain" />
            </Link>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/get-started" className="btn btn-primary">
            Compare them for me
          </Link>
          <Link href="/contact" className="btn btn-ghost">
            Talk to an expert
          </Link>
        </div>
      </PageHero>
    </>
  );
}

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
          capsule="UAE lenders commonly offer 1-, 2-, 3- and 5-year initial fixed periods before the loan reverts to EIBOR plus a fixed bank margin. Shorter fixed terms expose you to revert pricing sooner, whereas 3- and 5-year fixes provide longer payment certainty if you plan to hold the property."
        />
        <Section title="Compare fixed duration & revert margin on your numbers">
          <div className="bw-surface p-5 sm:p-8">
            <Calculator slug="fixed-to-revert-analyzer" />
          </div>
        </Section>
        <Section tone="mist" title="All 24 UAE lenders">
          <RateTable />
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
          capsule="Many UAE banks offer both salary-transfer (STL) and non-salary-transfer (NSTL) mortgage tiers. Transferring your monthly salary to the lending bank can unlock preferential pricing or fee waivers, whereas NSTL preserves banking flexibility if you change employers or earn from multiple sources."
        />
        <Section title="Model rate differences on your loan">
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
          eyebrow="Underwriting guide"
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
        capsule="UAE lenders require decreasing-term life (or family takaful) protection covering the outstanding mortgage balance. Depending on bank policy, borrowers may either enroll in the bank’s group scheme or assign an approved external UAE-licensed life policy—confirm acceptance and any administration fees in writing before applying."
      />
      <Section title="Compare two written policy quotes">
        <div className="bw-surface p-5 sm:p-8">
          <Calculator slug="life-insurance-assignment-audit" />
        </div>
      </Section>
    </>
  );
}
