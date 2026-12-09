import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero, Section, Facts, FaqList, CtaBand, LinkGrid } from '@/components/ui';
import { RateRequestCard } from '@/components/portal/RequestForms';
import { BANKS } from '@/data/banks';
import { fitTitle, fitDescription, pageOg, hreflang } from '@/lib/seo-meta';

export const dynamicParams = false;
export const generateStaticParams = () => BANKS.map((b) => ({ bank: b.slug }));
const find = (s: string) => BANKS.find((b) => b.slug === s);

export async function generateMetadata({ params }: { params: Promise<{ bank: string }> }): Promise<Metadata> {
  const b = find((await params).bank);
  return b
    ? {
        title: fitTitle(`${b.name} Mortgage — Get Your Offer Through Betterway`),
        description: fitDescription(`Apply for a ${b.name} home loan through Betterway and see how it stacks up against 23 other UAE banks first. One application, AED 0 advisory fee.`),
        alternates: { canonical: `/rates/${b.slug}`, languages: hreflang(`/rates/${b.slug}`, { 'ar-AE': `/ar/rates/${b.slug}` }) }, openGraph: pageOg(fitTitle(`${b.name} Mortgage — Get Your Offer Through Betterway`), fitDescription(`Apply for a ${b.name} home loan through Betterway and see how it stacks up against 23 other UAE banks first. One application, AED 0 advisory fee.`), `/rates/${b.slug}`),
      }
    : {};
}

const WHY = [
  ['One application, 24 banks', 'Your file is matched against the whole panel — so you only sign when you know it is your best deal.'],
  ['We negotiate for you', 'Ex-bankers who know how credit teams think, pushing for the terms your profile deserves.'],
  ['AED 0 to you', 'Our advice is free. The bank pays us when your mortgage completes.'],
] as const;

export default async function Page({ params }: { params: Promise<{ bank: string }> }) {
  const b = find((await params).bank);
  if (!b) notFound();
  const peers = BANKS.filter((x) => x.type === b.type && x.slug !== b.slug).slice(0, 4);

  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Banks', href: '/rates' },
          { name: b.name, href: `/rates/${b.slug}` },
        ]}
        eyebrow={`${b.type} · On the Betterway panel`}
        title={`${b.name} mortgage? Get it through us.`}
        capsule={`${b.name} is one of 24 licensed UAE banks on our panel. Apply through Betterway and we check your profile against every other lender too — same bank if it wins, a better one if it doesn't. AED 0 advisory fee.`}
      >
        <div className="mt-6 inline-flex h-14 items-center rounded-2xl border border-line bg-white px-5 shadow-sm">
          <img loading="lazy" decoding="async" src={b.logo} alt={`${b.name} logo`} className="h-8 w-auto max-w-[180px] object-contain" />
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#rate-request" className="btn btn-primary">
            Get my {b.short} rate
          </a>
          <Link href="/contact" className="btn btn-ghost">
            Talk to an expert
          </Link>
        </div>
      </PageHero>

      <section className="wrap py-10 lg:py-14">
        <div className="max-w-3xl">
          <RateRequestCard bank={b.name} />
        </div>
      </section>

      <Section title={`Why apply to ${b.short} through Betterway`}>
        <div className="grid gap-4 md:grid-cols-3">
          {WHY.map(([h, p]) => (
            <div key={h} className="card">
              <h3 className="font-display text-base font-semibold text-navy">{h}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">{p}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="mist" title="The rules every UAE bank follows">
        <Facts
          facts={[
            ['Financing structure', b.type],
            ['Regulator', 'Central Bank of the UAE (CBUAE)'],
            ['Expat 1st-home LTV cap', 'Up to 80% (or 70% above AED 5M)'],
            ['UAE National 1st-home LTV', 'Up to 85% (or 75% above AED 5M)'],
            ['Maximum DBR ceiling', '50% of verified monthly income'],
            ['Maximum tenure', 'Up to 25 years'],
          ]}
        />
      </Section>

      <Section title={`${b.short} mortgage FAQ`}>
        <div className="max-w-3xl">
          <FaqList
            faqs={[
              {
                q: `What rate will ${b.name} offer me?`,
                a: `It depends on you — salary, residency, loan size and property all move the number. We do not publish rates because a public rate is rarely the one you get. Share your profile above and your advisor sends ${b.short}'s real rate in writing, plus how it compares with 23 other banks.`,
              },
              {
                q: `Is it cheaper to go to ${b.short} directly?`,
                a: `No. Our advice costs you nothing — the bank pays us. Going through Betterway also means you are not limited to one bank's offer.`,
              },
              {
                q: `What rules apply to a ${b.short} home loan?`,
                a: 'Every CBUAE-licensed lender follows the same core rules: a 50% maximum debt burden ratio, up to 25-year tenure, statutory LTV caps and an early-settlement fee cap of 1% or AED 10,000 (+VAT), whichever is lower.',
              },
            ]}
          />
        </div>
      </Section>

      <Section tone="mist" title={`Also on our panel`}>
        <LinkGrid
          cols={4}
          links={peers.map((x) => ({
            title: x.name,
            logo: x.logo,
            body: `${x.type} · ${x.hq}`,
            href: `/rates/${x.slug}`,
          }))}
        />
      </Section>
      <CtaBand />
    </>
  );
}
