import type { Metadata } from 'next';
import { Phone, Mail, Clock, MessageCircle, ShieldCheck } from 'lucide-react';
import { SectionTag } from '@/components/ui';
import { SlotPicker, LeadForm } from '@/components/client';
import { SITE, waLink } from '@/data/site';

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
              <div className="bw-surface p-1">
                <div className="relative z-10 space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <img
                      src="/brand/logo-horizontal-light.png"
                      alt="Betterway Mortgages"
                      width={1400}
                      height={459}
                      className="h-9 w-auto"
                    />
                    <span className="rounded-[7px] border border-[#d7b158]/50 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7a5a14]">
                      Advisory Desk
                    </span>
                  </div>

                  <div className="border-t border-[#e3e7ee] pt-5">
                    <h2 className="font-display text-2xl font-bold text-[#070e1a]">What you get, free</h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#4a5568]">
                      Your real borrowing limit, offers from the banks that fit your profile, and every purchase fee
                      mapped before you sign. AED 0 for our advice.
                    </p>
                  </div>

                  <div className="space-y-3 border-t border-[#e3e7ee] pt-5 text-sm text-[#0b1320]">
                    {SITE.phone && (
                      <p className="flex gap-2.5">
                        <Phone className="mt-0.5 shrink-0 text-[#d7b158]" size={16} />
                        <a href={SITE.phoneHref} className="num ulink">
                          {SITE.phone}
                        </a>
                      </p>
                    )}
                    <p className="flex gap-2.5">
                      <Mail className="mt-0.5 shrink-0 text-[#d7b158]" size={16} />
                      <a href={`mailto:${SITE.email}`} className="ulink">
                        {SITE.email}
                      </a>
                    </p>
                    <p className="flex gap-2.5">
                      <Clock className="mt-0.5 shrink-0 text-[#d7b158]" size={16} />
                      <span>{SITE.hours}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <a className="homy-btn bw-btn--sm" href={waLink()} rel="noopener">
                      <MessageCircle size={14} /> Message on WhatsApp
                    </a>
                    <a
                      className="inline-flex h-10 items-center rounded-[10px] border border-[#d6dce5] px-4 text-xs font-semibold text-[#070e1a] transition hover:-translate-y-0.5 hover:border-[#b08a2e]"
                      href={`mailto:${SITE.email}`}
                    >
                      Email an advisor
                    </a>
                  </div>

                  <p className="flex items-start gap-2 border-t border-[#e3e7ee] pt-4 text-[11.5px] leading-relaxed text-[#5b6675]">
                    <ShieldCheck size={14} className="mt-0.5 shrink-0 text-[#0e6954]" />
                    <span>
                      Betterway Mortgages LLC is an independent mortgage adviser, not a bank. Lending approvals and
                      Final Offer Letters are issued directly by licensed UAE lenders.
                    </span>
                  </p>
                </div>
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
