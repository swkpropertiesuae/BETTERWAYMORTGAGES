import type { Metadata } from 'next';
import { PageHero, Section } from '@/components/ui';
import CareersInterest, { type CareerRole } from '@/components/CareersInterest';
import { fitTitle, fitDescription, pageOg } from '@/lib/seo-meta';

export const metadata: Metadata = { title: fitTitle('Careers at Betterway Mortgages'), description: fitDescription('Register your interest in mortgage advisory and progression opportunities at Betterway in Dubai.'), alternates: { canonical: '/careers' }, openGraph: pageOg(fitTitle('Careers at Betterway Mortgages'), fitDescription('Register your interest in mortgage advisory and progression opportunities at Betterway in Dubai.'), '/careers') };

const ROLES: readonly CareerRole[] = [
  ['Senior Mortgage Underwriter', 'Resident & first-home desk', 'Own files end to end across 24 banks; 3+ years UAE bank or brokerage underwriting.'],
  ['Non-Resident Mortgage Specialist', 'Non-resident desk', 'Structure overseas income files; experience with UK, Indian or European tax documents.'],
  ['RERA Progression Manager', 'Conveyancing', 'Run Form F to title deed: NOCs, liability letters, cheques and trustee appointments.'],
  ['Partner Success Manager', 'Partner Hub', 'Onboard and support RERA-registered agents on the mortgage referral process.'],
];

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: 'Careers', href: '/careers' }]} eyebrow="Careers" title="Build a career in mortgage advice."
        capsule="Interested in mortgage advisory, application support or property progression? Send an expression of interest to our team. We will confirm whether a suitable role is currently available." updated={false} />
      <Section title="Areas of interest">
        <CareersInterest roles={ROLES} />
      </Section>
    </>
  );
}
