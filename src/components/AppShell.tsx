import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import { SITE } from '@/data/site';
import { WordsStagger } from '@/components/ui/words-stagger';
import { SculptedHeroEars, SectionTag } from '@/components/ui';
import InnerHeroShowcase from '@/components/hero/InnerHeroShowcase';

/** Shared chrome for /portal/* and /partners/* reference views, interconnected with Betterway OS. */
export default function AppShell({
  title,
  heading,
  sub,
  nav,
  active,
  children,
}: {
  title: string;
  heading: string;
  sub?: string;
  nav: [string, string][];
  active: string;
  children: ReactNode;
}) {
  const isPartner = active.startsWith('/partners');
  const liveOsHref = isPartner ? SITE.osPartnerHubUrl : SITE.osPortalUrl;
  return (
    <div className="bg-transparent">
      <section className="nxh-stage nxh-stage--inner -mt-[80px] max-sm:-mt-[68px]">
        <div className="nxh-card nxh-card--inner nxh-card--twilight bw-pagehero">
          <SculptedHeroEars />
          <div className="nxh-mist nxh-mist--inner" aria-hidden="true" />
          <div className="wrap relative z-10 py-10 lg:py-14">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1.12fr)_minmax(340px,0.88fr)] lg:items-center">
              <div className="bw-ph-main min-w-0">
                <div className="mb-4">
                  <SectionTag light>{title}</SectionTag>
                </div>
                <h1 className="max-w-4xl !text-white" aria-label={heading}>
                  <WordsStagger text={heading} delay={0.08} />
                </h1>
                {sub && <p className="mt-4 max-w-2xl text-[16.5px] leading-relaxed text-white/88">{sub}</p>}
                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 text-sm text-white/80">
                  <a href={liveOsHref} className="btn btn-primary">
                    Launch live {isPartner ? 'Partner Hub' : 'Client Portal'} <ArrowUpRight size={15} />
                  </a>
                  <span className="inline-flex items-center gap-2 text-xs text-white/75">
                    <Info size={15} className="shrink-0 text-[#fad04e]" /> Connected with Betterway OS. Workflow guide below.
                  </span>
                </div>
              </div>
              <div className="min-w-0">
                <InnerHeroShowcase variant={isPartner ? 'partners' : 'portal'} />
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="wrap grid gap-8 py-10 lg:grid-cols-[220px_1fr]">
        <aside className="min-w-0">
          <p className="eyebrow mb-4">{title}</p>
          <nav className="flex gap-1 overflow-x-auto lg:flex-col" aria-label={title}>
            {nav.map(([l, h]) => (
              <Link
                key={h}
                href={h}
                aria-current={active === h ? 'page' : undefined}
                className={`whitespace-nowrap rounded-btn px-3 py-2.5 text-sm font-medium ${active === h ? 'bg-navy text-white' : 'text-slate hover:bg-white hover:text-navy'}`}
              >
                {l}
              </Link>
            ))}
          </nav>
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}

export const PORTAL_NAV: [string, string][] = [
  ['Overview', '/portal/dashboard'],
  ['Document checklist', '/portal/vault'],
  ['Closing checklist', '/portal/closing-pack'],
  ['Refinance review', '/portal/homeowner-radar'],
  ['Portal access', '/portal/login'],
];
export const HUB_NAV: [string, string][] = [
  ['Partner programme', '/partners'],
  ['Referral workflow', '/partners/dashboard'],
  ['Calculator links', '/partners/co-branded-tools'],
  ['Commercial terms', '/partners/payouts'],
  ['Enquire', '/partners/register'],
];
