import type { Metadata } from 'next';
import { PageHero, Section, CtaBand } from '@/components/ui';
import ServicesGrid from '@/components/portal/ServicesGrid';

export const metadata: Metadata = {
  title: 'Valuation, Conveyancing & Mortgage Insurance in Dubai',
  description:
    'Book your property valuation, conveyancing and transfer management, mortgage life insurance and home insurance with Betterway Mortgages. Quote first, no obligation.',
  alternates: { canonical: '/services' },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Services', href: '/services' }]}
        eyebrow="Beyond the mortgage"
        title="Everything after the offer: booked in one place."
        capsule="Book the valuation, the transfer paperwork and the insurance your bank needs through the same team that handles your mortgage. You get a quote before you commit."
        aside={false}
        updated={false}
      />
      <Section title="Book a service" intro="Pick a service and send the short form. We call you to confirm the details and the price.">
        <ServicesGrid />
      </Section>
      <CtaBand />
    </>
  );
}
