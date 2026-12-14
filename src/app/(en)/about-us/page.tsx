import type { Metadata } from 'next';
import { PHOTOS, srcOf, srcSetOf } from '@/data/images';
import { Section, CtaBand, FaqList, LinkGrid, PageHero } from '@/components/ui';
import { SpotlightCard } from '@/components/ui/MotionPrimitives';
import { TeamPortfolio } from '@/components/TeamPortfolio';
import LogoMarquee from '@/components/LogoMarquee';
import { BANKS } from '@/data/banks';
import { LICENSED_SINCE } from '@/data/site';
import { fitTitle, fitDescription, pageOg } from '@/lib/seo-meta';

export const metadata: Metadata = {
  title: fitTitle('About Us: Independent Mortgage Broker, Dubai'),
  description:
    fitDescription('Dubai mortgage advice for home buyers, overseas investors and homeowners. Meet the Betterway Mortgage Broker L.L.C team and see how we structure UAE finance transparently.'),
  alternates: { canonical: '/about-us' }, openGraph: pageOg(fitTitle('About Us: Independent Mortgage Broker, Dubai'), fitDescription('Dubai mortgage advice for home buyers, overseas investors and homeowners. Meet the Betterway Mortgage Broker L.L.C team and see how we structure UAE finance transparently.'), '/about-us'),
};

const ABOUT_FAQS = [
  {
    q: 'Who owns and runs Betterway Mortgages?',
    a: `Betterway Mortgage Broker L.L.C is a Dubai mortgage brokerage, licensed by the Department of Economy and Tourism since ${LICENSED_SINCE}. It is led by Managing Director Warda Kapadia and Executive Director Shabib Siraj, who brings more than 15 years of in-house banking experience.`,
  },
  {
    q: 'How many banks does Betterway compare?',
    a: `We compare ${BANKS.length} licensed UAE banks, conventional and Islamic, and show you each written offer side by side before you choose.`,
  },
  {
    q: 'What does Betterway charge?',
    a: 'There is no fee to apply. The lender that funds your mortgage pays our commission; the How we get paid page explains exactly how.',
  },
];

export default function Page() {
  return (
    <div className="bw-page-spacer bg-transparent">
      <PageHero
        crumbs={[{ name: 'About us', href: '/about-us' }]}
        title="Independent mortgage advice, grounded in written bank terms"
        capsule={`Betterway Mortgage Broker L.L.C has been a licensed Dubai mortgage broker since ${LICENSED_SINCE}. It was founded by Managing Director Warda Kapadia with Executive Director Shabib Siraj, who brings 15+ years of in-house banking and 8+ years advising high-net-worth UAE property investors. One promise: every borrower sees the whole written offer before they sign.`}
        updated={false}
        aside={
          <figure className="bw-photo-frame aspect-[4/3] border border-white/20 shadow-[0_28px_64px_-24px_rgba(0,0,0,0.62)] max-lg:hidden">
            <picture>
              <source type="image/avif" srcSet={srcSetOf(PHOTOS.aboutResidence, 'avif')} sizes="(min-width: 1024px) 40vw, 100vw" />
              <img
                src={srcOf(PHOTOS.aboutResidence)}
                srcSet={srcSetOf(PHOTOS.aboutResidence)}
                sizes="(min-width: 1024px) 40vw, 100vw"
                alt={PHOTOS.aboutResidence.alt}
                width={PHOTOS.aboutResidence.width}
                height={PHOTOS.aboutResidence.height}
              />
            </picture>
          </figure>
        }
      >
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/82">
          We educate clients one-on-one across 24 licensed conventional and Islamic lenders, clarify CBUAE 50% DBR caps
          and 4% DLD transfer fees upfront, and manage every milestone calmly through valuation and keys.
        </p>
      </PageHero>

      <section aria-label={`${BANKS.length} licensed UAE banks compared`} className="py-12">
        <div className="wrap">
          <p className="mb-5 text-center text-[13px] font-semibold text-[#4a5568]">{BANKS.length} licensed UAE banks compared</p>
          <LogoMarquee
            label="UAE banks in the lender directory"
            items={BANKS.map((b) => ({ id: b.key, label: b.name, logo: b.logo, href: `/rates/${b.slug}` }))}
          />
        </div>
      </section>

      {/* Homy Mission & Vision 2-Column Cards */}
      <Section eyebrow="Principles" title="Our mission and standard">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            [
              'Our Mission',
              'Deliver bank-neutral mortgage guidance across 24 UAE lenders so every borrower sees the true post-fixed cost before applying.',
            ],
            [
              'Our Vision',
              'Set the benchmark in Dubai for transparent, CBUAE-aligned digital tools and calm, prepared DLD trustee transfers.',
            ],
            [
              'Our Discipline',
              'Start with statutory DBR and LTV caps, verify documents early, and confirm every rate, floor, and fee in writing.',
            ],
          ].map(([h, p]) => (
            <SpotlightCard key={h} className="card">
              <h3 className="h3 text-[#080b0f]">{h}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#606060]">{p}</p>
            </SpotlightCard>
          ))}
        </div>
      </Section>

      <Section
        tone="mist"
        eyebrow="Leadership & Team"
        title="The people behind Betterway"
        intro="Led by Founder & Managing Director Warda Kapadia and Executive Director Shabib Siraj, our eight-person Dubai team guides every client 1-on-1 from initial discovery to DLD keys."
        action={{ label: 'Full team portfolio', href: '/our-underwriters' }}
      >
        <TeamPortfolio showLeadership />
      </Section>

      <Section eyebrow="Next Steps" title="Explore Betterway">
        <LinkGrid
          links={[
            { title: 'Mortgage specialists & desks', body: 'Inspect individual profiles and specialist coverage.', href: '/our-underwriters' },
            { title: 'Mortgage examples', body: 'See worked scenarios and the assumptions behind them.', href: '/reviews' },
            { title: 'Contact the team', body: 'Discuss your property and finance plans.', href: '/contact' },
          ]}
        />
      </Section>

      <Section title="About Betterway: common questions">
        <div className="max-w-3xl">
          <FaqList faqs={ABOUT_FAQS} />
        </div>
      </Section>
      <CtaBand />
    </div>
  );
}
