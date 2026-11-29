import type { Metadata } from 'next';
import { Phone, Mail, Clock, MessageCircle, ShieldCheck } from 'lucide-react';
import { SectionTag } from '@/components/ui';
import { SlotPicker, LeadForm } from '@/components/client';
import { ADDRESS, LICENCE, SITE, SOCIALS, waLink } from '@/data/site';
import { ALL_TEAM_MEMBERS, EXECUTIVE_LEADERSHIP } from '@/data/team';

export const metadata: Metadata = {
  title: 'Contact Betterway Mortgages — Book a UAE Mortgage Consultation',
  description:
    'Book a consultation slot, message an advisor on WhatsApp or email Betterway Mortgages about your UAE mortgage.',
  alternates: { canonical: '/contact' },
};

export default function Page() {
  return (
    <div>
      {/* Swiss Institutional Consultation Split */}
      <section className="border-b border-[#e3e7ee] py-12 lg:py-16">
        <div className="wrap">
          <div className="homy-head">
            <div className="homy-head__left">
              <SectionTag>Dubai Advisory Desk</SectionTag>
              <h1 className="homy-h2 !text-[clamp(32px,4vw,50px)]">
                Structure your UAE mortgage <span className="serif font-normal">with clarity.</span>
              </h1>
            </div>
            <div className="homy-head__right">
              <p className="homy-sub">
                Book a 1-on-1 call with our underwriting specialists and compare 24 licensed UAE banks before signing
                Form F.
              </p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[0.94fr_1.06fr] lg:items-start">
            {/* Left: Midnight Navy Institutional Office Card + Consultation Slot Picker */}
            <div className="space-y-6">
              <div className="bw-fintech-stage p-7 sm:p-8">
                <div className="relative z-10 space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <img
                      src="/brand/logo-horizontal-dark.png"
                      alt="Betterway Mortgages"
                      width={1400}
                      height={459}
                      className="h-9 w-auto"
                    />
                    <span className="rounded-[7px] border border-[#d7b158]/35 bg-[#070e1a] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#fcf1b7]">
                      Advisory Desk
                    </span>
                  </div>

                  <div className="border-t border-white/10 pt-5">
                    <h2 className="font-display text-2xl font-bold text-white">Our Institutional Standard</h2>
                    <p className="mt-2 text-sm leading-relaxed text-white/74">
                      Side-by-side written bank comparisons, verified 50% CBUAE DBR calculations, and full 4% DLD fee
                      itemization — with zero upfront consultation fee.
                    </p>
                  </div>

                  <div className="space-y-3 border-t border-white/10 pt-5 text-sm text-white/85">
                    {[{ display: SITE.phone, href: SITE.phoneHref, name: '' }, ...SITE.altPhones].map((p, i) => (
                      <p key={p.href} className="flex gap-2.5">
                        <Phone className="mt-0.5 shrink-0 text-[#d7b158]" size={16} />
                        <a href={p.href} className={`num ulink ${i === 0 ? 'font-semibold text-white' : ''}`} dir="ltr">
                          {p.display}
                        </a>
                        <span className="text-xs text-white/55">{i === 0 ? 'Main line · WhatsApp' : p.name}</span>
                      </p>
                    ))}
                    <p className="flex gap-2.5">
                      <Mail className="mt-0.5 shrink-0 text-[#d7b158]" size={16} />
                      <a href={`mailto:${SITE.email}`} className="ulink">
                        {SITE.email}
                      </a>
                    </p>
                    <p className="flex gap-2.5">
                      <Mail className="mt-0.5 shrink-0 text-[#d7b158]" size={16} />
                      <a href={`mailto:${SITE.supportEmail}`} className="ulink">
                        {SITE.supportEmail}
                      </a>
                    </p>
                    <p className="flex gap-2.5">
                      <Clock className="mt-0.5 shrink-0 text-[#d7b158]" size={16} />
                      <span>{SITE.responsePromise}</span>
                    </p>
                    <address className="not-italic text-white/70">{ADDRESS.oneLine}</address>
                    <p className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-xs font-semibold">
                      {SOCIALS.map((so) => (
                        <a key={so.name} href={so.href} target="_blank" rel="noopener me" className="ulink text-white/80 hover:text-white">
                          {so.name}
                        </a>
                      ))}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    {EXECUTIVE_LEADERSHIP.map((p) => (
                      <a
                        key={p.slug}
                        className="homy-btn homy-btn--white bw-btn--sm"
                        href={waLink(`Hi ${p.name.split(' ')[0]}, I would like to discuss my mortgage.`, p.phone.whatsapp)}
                        rel="noopener"
                      >
                        <MessageCircle size={14} /> WhatsApp {p.name.split(' ')[0]}
                      </a>
                    ))}
                    <a
                      className="inline-flex h-10 items-center rounded-[10px] border border-white/22 px-4 text-xs font-semibold text-white transition hover:border-[#d7b158] hover:text-[#fcf1b7]"
                      href={`mailto:${SITE.email}`}
                    >
                      Email an advisor
                    </a>
                  </div>

                  <p className="flex items-start gap-2 border-t border-white/10 pt-4 text-[11px] leading-relaxed text-white/55">
                    <ShieldCheck size={14} className="mt-0.5 shrink-0 text-[#34dfac]" />
                    <span>
                      {SITE.legalName} is a licensed mortgage broker (Dubai DET licence no. {LICENCE.number}), not a
                      bank. Lending approvals and Final Offer Letters are issued directly by licensed UAE lenders.
                    </span>
                  </p>
                </div>
              </div>

              <div className="rounded-[18px] border border-[#e3e7ee] bg-white p-6">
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
        </div>
      </section>
    </div>
  );
}
