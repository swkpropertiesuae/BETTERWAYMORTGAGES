import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import type { ReactNode } from 'react';
import { JsonLd, SculptedHeroEars } from './ui';
import InnerHeroShowcase from '@/components/hero/InnerHeroShowcase';
import { SITE, waLink } from '@/data/site';
import { AR_UI } from '@/data/ar';

export function ArHero({
  crumbs,
  eyebrow,
  title,
  capsule,
  en,
  children,
  aside,
}: {
  crumbs: [string, string][];
  eyebrow?: string;
  title: string;
  capsule: string;
  en?: string;
  children?: ReactNode;
  /** Replaces the standard panel beside the heading. */
  aside?: ReactNode;
}) {
  const all: [string, string][] = [[AR_UI.home, '/ar'], ...crumbs];
  return (
    <section className="nxh-stage nxh-stage--inner -mt-[80px] max-sm:-mt-[68px]">
      <div className="nxh-card nxh-card--inner nxh-card--twilight bw-pagehero">
        <SculptedHeroEars />
        <div className="wrap relative z-10 py-10 lg:py-14">
          <nav aria-label="مسار التنقل" className="text-xs font-medium text-white/65">
            <ol className="flex flex-wrap gap-1.5">
              {all.map(([n, h], i) => (
                <li key={h} className="flex gap-1.5">
                  {i > 0 && (
                    <span aria-hidden="true" className="text-white/30">
                      /
                    </span>
                  )}
                  {i < all.length - 1 ? (
                    <Link href={h} className="transition hover:text-[#f3d27a]">
                      {n}
                    </Link>
                  ) : (
                    <span aria-current="page" className="font-semibold text-white">
                      {n}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <JsonLd
            data={{
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: all.map(([n, h], i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: n,
                item: SITE.url + h,
              })),
            }}
          />
          <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1.12fr)_minmax(340px,0.88fr)] lg:items-center">
            <div className="bw-ph-main min-w-0">
              {eyebrow && (
                <p className="nxh-eyebrow">
                  <span>{eyebrow}</span>
                  <span className="nxh-eyebrow__rule" aria-hidden="true" />
                </p>
              )}
              <h1 className="mt-4 max-w-4xl [overflow-wrap:anywhere] text-[2rem] font-bold leading-snug !text-white sm:text-[2.6rem]">
                {title}
              </h1>
              <div className="bw-capsule mt-5 max-w-3xl" data-capsule>
                <p className="text-[16px] leading-loose text-white/90">{capsule}</p>
                <p className="mt-3 text-xs font-medium text-white/65">{AR_UI.updated}</p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={waLink('مرحباً بيترواي، أرغب في الحصول على عرض تمويل عقاري.')}
                  rel="noopener"
                  className="btn btn-primary"
                >
                  <WhatsAppIcon size={16} /> {AR_UI.cta}
                </a>
                {en && (
                  <Link href={en} lang="en" className="btn btn-ghost">
                    English version
                  </Link>
                )}
                {children}
              </div>
            </div>
            <div className="min-w-0">
              {aside ?? <InnerHeroShowcase isAr />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ArSection({
  title,
  children,
  tone = 'white',
  id,
}: {
  title: string;
  children: ReactNode;
  tone?: 'white' | 'mist';
  id?: string;
}) {
  return (
    <section
      id={id}
      className="py-14 lg:py-16"
    >
      <div className="wrap">
        <h2 className="mb-8 text-[1.75rem] font-bold text-[#070e1a] sm:text-3xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}

export function ArFacts({ facts }: { facts: [string, string][] }) {
  return (
    <dl className="grid grid-cols-2 gap-3.5 sm:grid-cols-3">
      {facts.map(([k, v]) => (
        <div
          key={k}
          className="bw-fact max-sm:odd:last:col-span-2 sm:[&:nth-child(3n+1):last-child]:col-span-3"
        >
          <dt className="text-xs font-semibold text-[#4a5568]">{k}</dt>
          <dd className="num mt-1.5 text-lg font-bold text-[#070e1a]" dir="ltr" style={{ textAlign: 'right' }}>
            {v}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function ArLinks({ links }: { links: { title: string; body?: string; href: string }[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {links.map((l) => (
        <Link key={l.href} href={l.href} className="bw-tile bw-tile--row group">
          <span className="min-w-0">
            <span className="block font-semibold leading-snug text-[#070e1a]">{l.title}</span>
            {l.body && <span className="mt-1.5 block text-sm leading-relaxed text-[#4a5568]">{l.body}</span>}
          </span>
          <span className="bw-tile__go shrink-0" aria-hidden="true">
            <ArrowLeft size={16} />
          </span>
        </Link>
      ))}
    </div>
  );
}
