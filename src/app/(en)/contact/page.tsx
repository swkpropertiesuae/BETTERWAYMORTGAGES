import type { Metadata } from 'next';
import { Phone, Mail, Clock, ShieldCheck } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import { JsonLd, PageHero } from '@/components/ui';
import { AdviserList } from '@/components/hero/TeamPortraits';
import { contactPageSchema } from '@/lib/seo-schema';
import { SlotPicker, LeadForm } from '@/components/client';
import { ADDRESS, GOOGLE_PROFILE_URL, LICENCE, SITE, SOCIALS, waLink } from '@/data/site';
import { ALL_TEAM_MEMBERS, EXECUTIVE_LEADERSHIP } from '@/data/team';
import { fitTitle, fitDescription, pageOg } from '@/lib/seo-meta';

export const metadata: Metadata = {
  title: fitTitle('Contact Betterway Mortgages — Book a UAE Mortgage Consultation'),
  description:
    fitDescription('Book a consultation slot, message an advisor on WhatsApp or email Betterway Mortgages about your UAE mortgage.'),
  alternates: { canonical: '/contact' }, openGraph: pageOg(fitTitle('Contact Betterway Mortgages — Book a UAE Mortgage Consultation'), fitDescription('Book a consultation slot, message an advisor on WhatsApp or email Betterway Mortgages about your UAE mortgage.'), '/contact'),
};

export default function Page() {
  return (
    <div>
      <JsonLd data={contactPageSchema()} />
      <PageHero
        crumbs={[{ name: 'Contact', href: '/contact' }]}
        title="Talk to a mortgage adviser."
        aside={<AdviserList />}
        capsule="Book a 1-on-1 call with our mortgage specialists and compare 24 licensed UAE banks before signing Form F."
      />
      <section className="py-12 lg:py-16">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-[0.94fr_1.06fr] lg:items-start">
            {/* Left: Midnight Navy Institutional Office Card + Consultation Slot Picker */}
            <div className="space-y-6">
              <div className="bw-surface p-1">
                <div className="relative z-10 space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <img
                      src="/brand/logo-horizontal-light.svg"
                      alt="Betterway Mortgages"
                      width={1004}
                      height={276}
                      className="h-9 w-auto"
                    />
                    <span className="rounded-[7px] border border-[#d7b158]/50 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7a5a14]">
                      Advisory Desk
                    </span>
                  </div>

                  <div className="border-t border-[#e4dfd5] pt-5">
                    <h2 className="font-display text-2xl font-bold text-[#070e1a]">What you get, free</h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#4a5568]">
                      Your real borrowing limit, offers from the banks that fit your profile, and every purchase fee
                      mapped before you sign. AED 0 for our advice.
                    </p>
                  </div>

                  <div className="space-y-3 border-t border-[#e4dfd5] pt-5 text-sm text-[#0b1320]">
                    {[{ display: SITE.phone, href: SITE.phoneHref, name: '' }, ...SITE.altPhones].map((p, i) => (
                      <p key={p.href} className="flex gap-2.5">
                        <Phone className="mt-0.5 shrink-0 text-[#d7b158]" size={16} />
                        <a href={p.href} className={`num ulink ${i === 0 ? 'font-semibold text-[#070e1a]' : ''}`} dir="ltr">
                          {p.display}
                        </a>
                        <span className="text-xs text-[#5b6675]">{i === 0 ? 'Main line · WhatsApp' : `${p.name} · direct line`}</span>
                      </p>
                    ))}
                    {[
                      { addr: SITE.infoEmail, note: 'General enquiries' },
                      { addr: SITE.email, note: 'New mortgage cases' },
                      { addr: SITE.supportEmail, note: 'Existing clients & documents' },
                    ].map((e) => (
                      <p key={e.addr} className="flex gap-2.5">
                        <Mail className="mt-0.5 shrink-0 text-[#d7b158]" size={16} />
                        <a href={`mailto:${e.addr}`} className="ulink">
                          {e.addr}
                        </a>
                        <span className="text-xs text-[#5b6675]">{e.note}</span>
                      </p>
                    ))}
                    <p className="flex gap-2.5">
                      <Clock className="mt-0.5 shrink-0 text-[#d7b158]" size={16} />
                      <span>{SITE.responsePromise}</span>
                    </p>
                    <address className="not-italic text-[#4a5568]">
                      {ADDRESS.oneLine} ·{' '}
                      <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener" className="ulink text-[#0e6954] hover:text-[#070e1a]">
                        Map &amp; Google reviews
                      </a>
                    </address>
                    <p className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-xs font-semibold">
                      {SOCIALS.map((so) => (
                        <a key={so.name} href={so.href} target="_blank" rel="noopener me" className="ulink text-[#0e6954] hover:text-[#070e1a]">
                          {so.name}
                        </a>
                      ))}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    {EXECUTIVE_LEADERSHIP.map((p) => (
                      <a
                        key={p.slug}
                        className="homy-btn bw-btn--sm"
                        href={waLink(`Hi ${p.name.split(' ')[0]}, I would like to discuss my mortgage.`, p.phone.whatsapp)}
                        rel="noopener"
                      >
                        <WhatsAppIcon size={14} /> WhatsApp {p.name.split(' ')[0]}
                      </a>
                    ))}
                    <a
                      className="inline-flex h-10 items-center rounded-[10px] border border-[#d9d3c7] px-4 text-xs font-semibold text-[#070e1a] transition hover:-translate-y-0.5 hover:border-[#b08a2e]"
                      href={`mailto:${SITE.email}`}
                    >
                      Email an advisor
                    </a>
                  </div>

                  <p className="flex items-start gap-2 border-t border-[#e4dfd5] pt-4 text-[11.5px] leading-relaxed text-[#5b6675]">
                    <ShieldCheck size={14} className="mt-0.5 shrink-0 text-[#0e6954]" />
                    <span>
                      {SITE.legalName} is a licensed mortgage broker (Dubai DET licence no. {LICENCE.number}), not a
                      bank. Lending approvals and Final Offer Letters are issued directly by licensed UAE lenders.
                    </span>
                  </p>
                </div>
              </div>

              <div className="rounded-[18px] border border-[#e4dfd5] bg-white p-6">
                <h2 className="font-display text-lg font-semibold text-[#070e1a]">Write to someone directly</h2>
                <ul className="mt-4 grid gap-2.5 text-sm sm:grid-cols-2">
                  {ALL_TEAM_MEMBERS.map((m) => (
                    <li key={m.slug}>
                      <span className="block font-semibold text-[#070e1a]">{m.name}</span>
                      <span className="block text-xs text-[#4a5568]">{m.designation}</span>
                      <a href={`mailto:${m.email}`} className="ulink text-[#0e6954]">
                        {m.email}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <SlotPicker />
            </div>

            {/* Right: Swiss Stone Form Surface */}
            <div className="homy-contact-form-box">
              <LeadForm topic="Pre-approval request" />
            </div>
          </div>
          <p className="mt-8 text-center text-xs text-[#5b6675]">{ADDRESS.oneLine}</p>
        </div>
      </section>
    </div>
  );
}
