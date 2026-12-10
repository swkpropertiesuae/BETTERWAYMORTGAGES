import type { Metadata } from 'next';
import { PHOTOS, srcOf, srcSetOf } from '@/data/images';
import Link from 'next/link';
import { ArrowRight, Building2, CheckCircle2, FileCheck2, MapPin, ShieldCheck } from 'lucide-react';
import { Cta, CtaBand, SculptedHeroEars, SectionTag } from '@/components/ui';
import { SpotlightCard } from '@/components/ui/MotionPrimitives';
import LogoMarquee from '@/components/LogoMarquee';
import { BANKS } from '@/data/banks';
import { COMMUNITIES } from '@/data/communities';
import { fitTitle, fitDescription, pageOg } from '@/lib/seo-meta';

export const metadata: Metadata = {
  title: fitTitle('BetterClose — Property Budget, Form F & Transfer Advisory Dubai | Betterway'),
  description:
    fitDescription('BetterClose aligns your Dubai property purchase with verified bank pre-approval, Form F valuation protection clauses, independent valuation coordination, and DLD trustee conveyancing.'),
  alternates: { canonical: '/concierge' }, openGraph: pageOg(fitTitle('BetterClose — Property Budget, Form F & Transfer Advisory Dubai | Betterway'), fitDescription('BetterClose aligns your Dubai property purchase with verified bank pre-approval, Form F valuation protection clauses, independent valuation coordination, and DLD trustee conveyancing.'), '/concierge'),
};

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Budget-First Clarity Before Viewing',
    body: 'Know your exact CBUAE 50% DBR borrowing power and itemised 4% DLD closing cash before making an offer — eliminating financing fall-through risk.',
  },
  {
    icon: FileCheck2,
    title: 'Form F Valuation Protection Clauses',
    body: 'We help structure mortgage-contingent addenda on RERA Form F contracts so your deposit stays protected if an independent bank valuation comes in short.',
  },
  {
    icon: Building2,
    title: '60 UAE Freehold Communities Mapped',
    body: 'From Dubai Hills Estate and Palm Jumeirah to Saadiyat Island and Al Hamra Village, understand lender LTV rules and developer handover nuances upfront.',
  },
  {
    icon: CheckCircle2,
    title: 'Conveyancing to DLD Trustee Keys',
    body: 'Coordinated liability letters, developer NOCs, bank Final Offer Letters, and manager’s cheque splits managed cleanly through DLD transfer day.',
  },
] as const;

export default function ConciergePage() {
  const featuredAreas = COMMUNITIES.slice(0, 8);

  return (
    <div className="holo-canvas holo-canvas--page">
      {/* Sculpted Architectural Concierge Hero */}
      <section className="nxh-stage nxh-stage--inner -mt-[80px] max-sm:-mt-[68px]">
        <div className="nxh-card nxh-card--inner nxh-card--twilight bw-pagehero">
          <SculptedHeroEars />
          <div className="nxh-mist nxh-mist--inner" aria-hidden="true" />
          <div className="wrap relative z-10 py-10 lg:py-14">
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div className="bw-ph-main space-y-6">
                <SectionTag light>BetterClose · Buying &amp; Transfer Desk</SectionTag>
                <h1 className="holo-display-h2 !text-white">
                  Confirm your financing before you sign Form F.
                </h1>
                <p className="holo-lead max-w-xl !text-white/88">
                  Buyers routinely agree a price before checking credit-card DBR reductions, bank valuation norms, or total
                  DLD transfer cash. Our closing desk aligns mortgage approval, Form F protection clauses, and
                  trustee execution before funds move.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Cta href="/get-started" tone="light">
                    Build My 60s Dossier
                  </Cta>
                  <Cta href="/tools/form-f-clause-generator" tone="ghost">
                    Form F Clause Generator
                  </Cta>
                </div>
              </div>

              <div className="overflow-hidden rounded-[24px] border border-white/20 shadow-[0_28px_64px_-24px_rgba(0,0,0,0.62)]">
                <img
                  src={srcOf(PHOTOS.conciergeInterior)}
                  srcSet={srcSetOf(PHOTOS.conciergeInterior)}
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  alt={PHOTOS.conciergeInterior.alt}
                  width={PHOTOS.conciergeInterior.width}
                  height={PHOTOS.conciergeInterior.height}
                  className="aspect-[16/11] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Property Closing Pillars */}
      <section className="holo-section">
        <div className="mb-10 max-w-2xl space-y-3">
          <SectionTag>Why Buyers Start With Betterway</SectionTag>
          <h2 className="holo-display-h3">Every friction point between viewing and Title Deed — solved.</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {PILLARS.map((p) => {
            const Icon = p.icon;
            return (
            <SpotlightCard key={p.title} className="rounded-[22px] border border-[#dce7e2] bg-white/92 p-7 backdrop-blur-md">
              <span className="grid h-12 w-12 place-items-center rounded-[14px] bg-[#080b0f] text-[#00d69a]">
                <Icon size={22} />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-[#080b0f]">{p.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4f596b]">{p.body}</p>
            </SpotlightCard>
          );
        })}
        </div>

        <div className="mt-10 border-y border-[#0a1424]/[0.08] py-6">
          <p className="mb-4 text-center text-xs font-bold uppercase tracking-[0.14em] text-[#4f596b]">
            Pre-approval &amp; valuation coordinated across {BANKS.length} licensed UAE banks
          </p>
          <LogoMarquee
            label="24 UAE banks coordinated by BetterClose"
            items={BANKS.map((b) => ({ id: b.key, label: b.name, logo: b.logo, href: `/rates/${b.slug}` }))}
            speed={64}
          />
        </div>
      </section>

      {/* Freehold Communities Preview */}
      <section className="holo-section holo-section--mint">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <SectionTag>60 UAE Freehold Communities</SectionTag>
            <h2 className="holo-display-h3">Explore financing guides by community</h2>
          </div>
          <Cta href="/areas" size="sm">
            {`View All ${COMMUNITIES.length} Communities`}
          </Cta>
        </div>
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredAreas.map((area) => (
            <Link
              key={area.slug}
              href={`/areas/${area.emirate}/${area.slug}`}
              className="group flex flex-col justify-between rounded-[18px] border border-[#dce5e1] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#179373] hover:shadow-md"
            >
              <div>
                <p className="flex items-center gap-1.5 font-display text-base font-bold text-[#121217] group-hover:text-[#0e6954]">
                  <MapPin size={14} className="text-[#179373]" /> {area.name}
                </p>
                <p className="mt-1.5 text-xs text-[#6c6c89]">{area.devs}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0e6954]">
                Community mortgage guide <ArrowRight size={13} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <div className="rounded-[28px] overflow-hidden">
        <CtaBand
          title="Ready to pair your property shortlist with a 24-bank pre-approval?"
          body="Start our 60-second readiness check or speak directly with our closing desk."
        />
      </div>
    </div>
  );
}
