import { BANKS } from './banks';

export type NavLink = { label: string; href: string; desc?: string };
export type NavCol = { title: string; links: NavLink[] };
export type NavItem = {
  label: string;
  href: string;
  cols?: NavCol[];
  feature?: { title: string; body: string; href: string; cta: string };
};

export const NAV: NavItem[] = [
  {
    label: 'For Buyers',
    href: '/mortgages',
    cols: [
      {
        title: 'Mortgages & financing',
        links: [
          { label: 'BetterDesk · Priority offers', href: '/hot-offers', desc: '24-bank advisory' },
          { label: 'Pre-approval eligibility check', href: '/get-started', desc: '60s DBR & DLD brief' },
          { label: 'UAE resident mortgages', href: '/mortgages/uae-residents', desc: 'Up to 80% LTV' },
          { label: 'UAE national mortgages', href: '/mortgages/uae-nationals', desc: 'Up to 85% LTV' },
          { label: 'Non-resident & global expats', href: '/mortgages/non-resident-dubai', desc: '25 countries' },
          { label: 'Islamic home finance', href: '/mortgages/islamic-home-finance', desc: 'Ijara & Murabaha' },
          { label: 'Switch bank & equity release', href: '/mortgages/mortgage-buyout-refinance', desc: '1% / 10k cap' },
        ],
      },
      {
        title: 'BetterClose · Closing desk',
        links: [
          { label: 'BetterClose buying desk', href: '/concierge', desc: 'Budget & Form F prep' },
          { label: 'Off-plan & handover finance', href: '/handover/dubai-off-plan-handover-mortgage-guide', desc: '80+ projects' },
          { label: 'Commercial property finance', href: '/advisory/commercial-property-finance' },
          { label: 'RERA conveyancing services', href: '/advisory/rera-conveyancing-services' },
          { label: 'Golden Visa mortgages', href: '/mortgages/golden-visa-mortgage', desc: 'AED 2M+ path' },
        ],
      },
      {
        title: 'Interactive calculators',
        links: [
          { label: 'Mortgage & DLD cost calculator', href: '/calculators/mortgage-calculator', desc: 'Full upfront fees' },
          { label: 'Borrowing power (50% DBR)', href: '/calculators/dbr-borrowing-power', desc: 'Card limit check' },
          { label: 'Rent vs buy calculator', href: '/calculators/rent-vs-buy-dubai', desc: '15-yr equity model' },
          { label: 'Refinance savings calculator', href: '/calculators/buyout-refinance-savings', desc: 'Break-even' },
          { label: 'Form F & cheque tools', href: '/tools/form-f-clause-generator', desc: 'Legal clauses' },
        ],
      },
    ],
    feature: {
      title: 'Instant pre-approval readiness',
      body: 'Check your 50% CBUAE DBR headroom, itemised 4% DLD closing costs, and eligible UAE banks in under 60 seconds.',
      href: '/get-started',
      cta: 'Check eligibility now',
    },
  },
  {
    label: 'For Agents',
    href: '/hub',
    cols: [
      {
        title: 'BetterHub · RERA agencies',
        links: [
          { label: 'BetterHub agent portal', href: '/hub', desc: 'RERA referral & buyer desk' },
          { label: 'Join BetterHub', href: '/partners', desc: 'RERA agency onboarding' },
          { label: 'Co-branded calculators', href: '/partners/co-branded-tools', desc: 'Share with buyers' },
          { label: 'Live case dashboard', href: '/partners/dashboard', desc: 'Track milestones' },
        ],
      },
      {
        title: 'BetterCore & BetterVault',
        links: [
          { label: 'BetterCore platform', href: '/edge', desc: 'Practice infrastructure' },
          { label: 'BetterVault sign-in', href: '/portal/login', desc: 'Client & staff access' },
          { label: 'Conveyancing desk', href: '/advisory/rera-conveyancing-services', desc: 'Trustee execution' },
        ],
      },
    ],
    feature: {
      title: 'Keep buyer deals moving to transfer',
      body: 'Confirm buyer DBR headroom ahead of viewings and track mortgage files from Form F to DLD trustee day.',
      href: '/hub',
      cta: 'Explore BetterHub',
    },
  },
  {
    label: 'Resources',
    href: '/guides',
    cols: [
      {
        title: 'Rates & lender intelligence',
        links: [
          { label: 'Live CBUAE EIBOR tracker', href: '/rates/eibor-live-tracker', desc: 'Daily official fixings' },
          { label: '24 UAE banks & revert guide', href: '/rates/uae-mortgage-rates-eibor-revert-bible', desc: `${BANKS.length} lenders` },
          { label: 'Head-to-head bank comparisons', href: '/rates#compare', desc: 'ENBD, FAB, DIB, HSBC' },
          { label: 'Betterway vs going direct', href: '/why-betterway-vs-direct-bank' },
        ],
      },
      {
        title: 'Market guides & areas',
        links: [
          { label: '36 trending UAE insights', href: '/insights', desc: '2026–2027 rules & areas' },
          { label: 'Free printable PDF guides', href: '/downloads', desc: 'Buyer, DLD & Visa PDFs' },
          { label: 'All UAE buying guides', href: '/guides', desc: 'DLD, Form F & DBR' },
          { label: '60 UAE freehold communities', href: '/areas', desc: 'Dubai, Abu Dhabi & North' },
          { label: 'Salary affordability guides', href: '/affordability', desc: 'AED 15k to 100k+' },
          { label: 'Frequently asked questions', href: '/#faq' },
        ],
      },
      {
        title: 'Company & governance',
        links: [
          { label: 'About Betterway', href: '/about-us' },
          { label: 'Our Dubai specialists', href: '/our-underwriters', desc: 'Meet the team' },
          { label: 'Worked mortgage examples', href: '/reviews' },
          { label: 'Contact & visit us', href: '/contact' },
        ],
      },
    ],
    feature: {
      title: 'Compare the whole mortgage offer',
      body: 'Never get caught by post-fixed EIBOR revert jumps or hidden DLD fees. Inspect every clause before signing.',
      href: '/rates/eibor-live-tracker',
      cta: 'View live EIBOR',
    },
  },
];
