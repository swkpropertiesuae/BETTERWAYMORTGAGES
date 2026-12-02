import type { Metadata } from 'next';
import MortgageMap, { type MortgageMapProduct } from '@/components/ui/mortgage-map';
import { BANKS } from '@/data/banks';
import { SITE, waLink } from '@/data/site';
import { ALL_TEAM_MEMBERS, EXECUTIVE_LEADERSHIP } from '@/data/team';
import eibor from '@/data/eibor-snapshot.json';

export const metadata: Metadata = {
  title: 'Dubai Mortgage Map — Pick a Home, Get Pre-Approved',
  description:
    'An interactive map of Dubai: tap a community, compare conventional, Islamic and off-plan mortgages across 24 UAE banks and follow your case from pre-approval to the keys.',
  alternates: { canonical: '/mortgage-map' },
};

const short = (types: string[]) => BANKS.filter((b) => types.includes(b.type)).map((b) => b.short);

const PRODUCTS: MortgageMapProduct[] = [
  { id: 'conv', label: 'Conventional', note: 'EIBOR-linked', ltv: 0.8, banks: short(['Conventional', 'Dual']) },
  { id: 'islamic', label: 'Islamic', note: 'Ijara', ltv: 0.8, banks: short(['Islamic', 'Dual']) },
  // CBUAE cap for property still under construction
  { id: 'offplan', label: 'Off-plan', note: 'Handover', ltv: 0.5, banks: short(['Conventional', 'Islamic', 'Dual']) },
];

const fixingDate = new Date(`${eibor.latest.date}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const lead = EXECUTIVE_LEADERSHIP[0];

export default function Page() {
  return (
    <div className="-mt-[80px] max-sm:-mt-[68px]">
      <MortgageMap
        brand={{ name: 'Betterway', href: '/', logoSrc: '/brand/icon.svg' }}
        tagline="24 UAE banks. One application."
        copy={{
          headline: 'Your home,',
          phrases: ['one tap away.', 'pre-approved.', 'banks compete.', 'keys in hand.'],
          phraseEvery: 2.8,
          lede: 'Bank offers move across the map in real time. Tap any community to set your home, then hold to get pre-approved and watch the best offer come to you.',
          primary: { label: 'Get my best rate', hover: 'AED 0 broker fee', href: '/contact' },
          secondary: { label: 'Talk to an advisor', href: waLink('Hi Betterway, I found you on the Dubai mortgage map.') },
          contacts: [
            { id: 'whatsapp', label: 'WhatsApp', href: waLink() },
            { id: 'phone', label: SITE.phone, href: SITE.phoneHref },
          ],
          team: ALL_TEAM_MEMBERS.slice(0, 4).map((p) => ({ name: p.name, src: p.avatarWebp })),
          teamNote: `${ALL_TEAM_MEMBERS.length} mortgage specialists`,
          stat: { value: '24 banks', label: 'on our panel' },
          disclaimer:
            'Interactive illustration. Monthly figures use an example AED 2.5M home, an assumed 4.49% rate over 25 years and CBUAE loan-to-value caps; they are estimates, not bank offers.',
        }}
        live={{
          tag: 'CBUAE',
          every: 3.2,
          items: [
            { value: `${eibor.latest.threeMonth.toFixed(3)}%`, label: `3M EIBOR · ${fixingDate}` },
            { value: `${eibor.latest.oneMonth.toFixed(3)}%`, label: `1M EIBOR · ${fixingDate}` },
            { value: `${eibor.latest.sixMonth.toFixed(3)}%`, label: `6M EIBOR · ${fixingDate}` },
            { value: '80%', label: 'max LTV, expat first home' },
          ],
        }}
        advisor={{ name: lead.name, initials: lead.initials, role: lead.role, caseRef: 'BW-24817' }}
        products={PRODUCTS}
        example={{ price: 2_500_000, ratePct: 4.49, years: 25 }}
      />
    </div>
  );
}
