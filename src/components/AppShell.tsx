import { SITE } from '@/data/site';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { WordsStagger } from '@/components/ui/words-stagger';
import { SculptedHeroEars, SectionTag } from '@/components/ui';
import InnerHeroShowcase from '@/components/hero/InnerHeroShowcase';

/**
 * Shared chrome for /portal/* and /partners/*. `live` pages are the signed-in portals (served by Betterway OS through
 * the website relay): they get a slim header so the client's own data sits above the fold.
 */
export default function AppShell({
  title,
  heading,
  sub,
  nav,
  active,
  live = false,
  children,
}: {
  title: string;
  heading: string;
  sub?: string;
  nav: [string, string][];
  active: string;
  live?: boolean;
  children: ReactNode;
}) {
  const isPartner = active.startsWith('/partners');
  const cta = isPartner ? { href: '/partners/login', label: 'Partner sign-in' } : { href: '/portal/login', label: 'Sign in to your application' };
  if (live) {
    return (
      <div className="bg-transparent">
        <section className="nxh-stage nxh-stage--inner -mt-[80px] max-sm:-mt-[68px]">
          <div className="nxh-card nxh-card--inner nxh-card--twilight bw-pagehero">
            <div className="nxh-mist nxh-mist--inner" aria-hidden="true" />
            <div className="wrap relative z-10 py-8 lg:py-10">
              <SectionTag light>{title}</SectionTag>
              <h1 className="mt-3 max-w-4xl !text-[clamp(1.75rem,3.2vw,2.5rem)] !text-white">{heading}</h1>
              {sub && <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-white/85">{sub}</p>}
            </div>
          </div>
        </section>
        <div className="wrap py-8 lg:py-10">{children}</div>
      </div>
    );
  }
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
                  <Link href={cta.href} className="btn btn-primary">
                    {cta.label} <ArrowRight size={15} className="rtl:-scale-x-100" />
                  </Link>
                  <span className="inline-flex items-center gap-2 text-xs text-white/75">
                    <Info size={15} className="shrink-0 text-[#fad04e]" /> {isPartner ? 'Approved partners follow their referrals live.' : 'Apply online, upload documents and follow your application.'}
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
  ['Apply online', '/apply'],
  ['My application', '/portal/dashboard'],
  ['Document checklist', '/portal/vault'],
  ['Closing checklist', '/portal/closing-pack'],
  ['Refinance review', '/portal/homeowner-radar'],
  ['Sign in', '/portal/login'],
];
export const HUB_NAV: [string, string][] = [
  ['Partner programme', '/partners'],
  ['My referrals', '/partners/dashboard'],
  ['Calculator links', '/partners/co-branded-tools'],
  ['Commercial terms', '/partners/payouts'],
  ['Apply as a partner', '/partners/register'],
  ['Sign in', '/partners/login'],
  ['Open Partner Hub', SITE.hubUrl],
];
