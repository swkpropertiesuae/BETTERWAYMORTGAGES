import type { Metadata } from 'next';
import { PHOTOS, srcOf, srcSetOf } from '@/data/images';
import { PageHero, Section, CtaBand, FaqList, JsonLd } from '@/components/ui';
import { TeamPortfolio } from '@/components/TeamPortfolio';
import { EXECUTIVE_LEADERSHIP, TEAM_SPECIALISTS } from '@/data/team';
import { LICENSED_SINCE, SITE } from '@/data/site';
import { fitTitle, fitDescription, pageOg } from '@/lib/seo-meta';

export const metadata: Metadata = {
  title: fitTitle('Leadership & Mortgage Specialists, Dubai'),
  description:
    fitDescription('Meet the Betterway Mortgage Broker L.L.C leadership and Dubai specialist team: advisory, underwriting preparation, conveyancing coordination, digital growth, and operations.'),
  alternates: { canonical: '/our-underwriters' }, openGraph: pageOg(fitTitle('Leadership & Mortgage Specialists, Dubai'), fitDescription('Meet the Betterway Mortgage Broker L.L.C leadership and Dubai specialist team: advisory, underwriting preparation, conveyancing coordination, digital growth, and operations.'), '/our-underwriters'),
};

const DESKS = [
  [
    'Resident & first-home desk',
    'Salaried expats and UAE Nationals; employer and income requirements.',
    ['Salary-transfer vs non-STL pricing', 'MRHE / SZHP top-ups', 'Pre-approval documents'],
  ],
  [
    'Non-resident desk',
    'Overseas income, tax documents and credit files.',
    ['Video PoA closing', 'Home-country credit files', 'FX costs'],
  ],
  [
    'Self-employed desk',
    'Freezone and mainland owners; corporate net profit and add-back presentation.',
    ['Audited financial review', 'Retained-earnings cases', 'Commercial premises'],
  ],
  [
    'Off-plan & handover desk',
    'Project eligibility, developer payments and valuation requirements.',
    ['APL coverage checks', 'Developer NOCs', 'Handover cash-out'],
  ],
  [
    'Islamic finance desk',
    'Ijara, Murabaha and Diminishing Musharaka across eight Islamic lenders.',
    ['Takaful assignment', 'Profit-rate comparison', 'Sharia board documentation'],
  ],
  [
    'Private client & commercial',
    'AED 15M+ trophy assets, portfolios and commercial property finance.',
    ['Relationship pricing', 'Property valuation', 'SPV structures'],
  ],
] as const;

const TEAM_FAQS = [
  {
    q: 'Which specialist will handle my mortgage?',
    a: 'Your file goes to the desk that matches your case: salary-transfer pricing, overseas buyers closing by video power of attorney, self-employed audited accounts, off-plan approved-project checks, Islamic finance with Takaful, or relationship pricing for larger loans. One advisor stays your contact from pre-approval to transfer.',
  },
  {
    q: 'Do Betterway advisors approve mortgages?',
    a: 'No. Our advisors check your eligibility against the 50% debt burden ratio and loan-to-value caps, prepare your file and negotiate with the banks. The licensed bank makes the lending decision and sets the final terms.',
  },
  {
    q: 'Can I meet an advisor in person in Dubai?',
    a: 'Yes. Book a consultation at our Dubai office, by video call or on WhatsApp. We advise in English, Arabic, Russian, Chinese, French and Spanish.',
  },
];

export default function Page() {
  const personSchemas = [
    ...EXECUTIVE_LEADERSHIP.map((e) => ({
      '@type': 'Person',
      name: e.name,
      jobTitle: e.role,
      email: e.email,
      image: `${SITE.url}${e.portrait}`,
      description: e.bio,
      worksFor: { '@id': `${SITE.url}/#org` },
    })),
    ...TEAM_SPECIALISTS.map((s) => ({
      '@type': 'Person',
      name: s.name,
      jobTitle: s.designation,
      email: s.email,
      image: `${SITE.url}${s.portrait}`,
      worksFor: { '@id': `${SITE.url}/#org` },
    })),
  ];

  return (
    <>
      <PageHero
        crumbs={[{ name: 'Our team & underwriters', href: '/our-underwriters' }]}
        eyebrow="People & Portfolio"
        title="The team behind every UAE mortgage."
        aside={
          <img
            src={srcOf(PHOTOS.underwritersNight)}
            srcSet={srcSetOf(PHOTOS.underwritersNight)}
            sizes="(min-width: 1024px) 540px, 100vw"
            alt={PHOTOS.underwritersNight.alt}
            width={PHOTOS.underwritersNight.width}
            height={PHOTOS.underwritersNight.height}
            fetchPriority="high"
            className="bw-window aspect-[16/10] w-full object-cover"
          />
        }
        capsule={`Meet the leadership team and six specialist desks at Betterway Mortgage Broker L.L.C, a licensed Dubai mortgage broker since ${LICENSED_SINCE}. Our Executive Director brings 15+ years of in-house banking and 8+ years advising high-net-worth property investors. We compare offers from 24 UAE banks, prepare your documents and coordinate valuation and transfer. The licensed bank makes every lending decision.`}
      />

      <Section
        tone="mist"
        eyebrow="Betterway Mortgage Broker L.L.C · Dubai"
        title="Leadership &amp; *specialist portfolio.*"
        intro="Inspect each team member’s advisory focus, conveyancing desk, and high-resolution studio profile before booking your consultation."
      >
        <TeamPortfolio showLeadership />
      </Section>

      <Section title="Six specialist *advisory desks.*">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {DESKS.map(([t, b, pts]) => (
            <div key={t} className="card">
              <p className="font-display text-lg font-semibold text-navy">{t}</p>
              <p className="mt-2 text-sm text-slate">{b}</p>
              <ul className="mt-4 space-y-1.5 text-sm text-ink">
                {pts.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="text-teal">•</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="mist" title="Working with our specialists">
        <div className="max-w-3xl">
          <FaqList faqs={TEAM_FAQS} />
        </div>
      </Section>
      <CtaBand title="Speak to the right specialist *first time.*" />
      <JsonLd data={{ '@context': 'https://schema.org', '@graph': personSchemas }} />
    </>
  );
}
