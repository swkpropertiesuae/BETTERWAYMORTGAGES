'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ClipboardCheck, HeartPulse, Home, Landmark, type LucideIcon } from 'lucide-react';
import { SERVICE_NAMES, ServiceBookingForm, type ServiceKey } from './RequestForms';

type Service = { key: ServiceKey; icon: LucideIcon; lead: string; points: string[]; guide?: { href: string; label: string } };

const SERVICES: Service[] = [
  {
    key: 'valuation',
    icon: ClipboardCheck,
    lead: 'We book the inspection with the valuer your bank appoints and keep the seller, agent and bank in step.',
    points: ['Booked with the bank-approved valuer', 'Access arranged with the seller or developer', 'Report chased until your bank has it'],
    guide: { href: '/guides', label: 'How bank valuations work' },
  },
  {
    key: 'conveyancing',
    icon: Landmark,
    lead: 'Our transfer desk runs the paperwork from signed Form F to the trustee appointment and keys.',
    points: ['Developer NOC and seller liability letters', 'Manager’s cheques and the transfer-day cheque plan', 'DLD trustee appointment booked and attended'],
    guide: { href: '/advisory/rera-conveyancing-services', label: 'Conveyancing in detail' },
  },
  {
    key: 'life-insurance',
    icon: HeartPulse,
    lead: 'Banks require life cover for the loan. We compare the bank’s own policy with outside cover the bank accepts.',
    points: ['Bank policy vs outside policy compared', 'Cover assigned to the bank correctly', 'Often cheaper than the default bank premium'],
    guide: { href: '/tools/life-insurance-assignment-audit', label: 'Check your premium' },
  },
  {
    key: 'home-insurance',
    icon: Home,
    lead: 'Property (building) insurance your bank accepts, plus contents cover if you want it, quoted before you commit.',
    points: ['Building cover meeting the bank’s terms', 'Optional contents and liability cover', 'Renewal reminders each year'],
  },
];

/** Add-on services clients can book online. Each booking lands in Betterway OS for the advisory desk to confirm. */
export default function ServicesGrid() {
  const [open, setOpen] = useState<ServiceKey | null>(null);
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {SERVICES.map(({ key, icon: Icon, lead, points, guide }) => (
        <article key={key} id={key} className="card flex scroll-mt-28 flex-col">
          <div className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-teal-50 text-teal">
              <Icon size={22} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2 className="h3">{SERVICE_NAMES[key]}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate">{lead}</p>
            </div>
          </div>
          <ul className="mt-4 grid gap-1.5 text-sm text-ink">
            {points.map((p) => (
              <li key={p} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-4">
            <button
              type="button"
              className="btn btn-primary"
              aria-expanded={open === key}
              aria-controls={`${key}-form`}
              onClick={() => setOpen(open === key ? null : key)}
            >
              {open === key ? 'Close' : 'Book this'}
            </button>
            {guide && (
              <Link href={guide.href} className="inline-flex items-center gap-1 text-sm font-semibold text-teal hover:underline">
                {guide.label} <ArrowRight size={14} className="rtl:-scale-x-100" />
              </Link>
            )}
          </div>
          {open === key && (
            <div id={`${key}-form`} className="mt-4">
              <ServiceBookingForm service={key} onDone={() => setOpen(null)} />
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
