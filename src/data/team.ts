export interface ExecutiveProfile {
  slug: string;
  name: string;
  nameAr: string;
  role: string;
  department: string;
  tier: 'Founder & Managing Director' | 'Executive Director';
  email: string;
  portrait8k: string;
  portrait: string;
  portrait1080: string;
  avatar: string;
  avatarWebp: string;
  /** Base path of the full-length studio portrait (append -sm.webp / -lg.webp). */
  main?: string;
  bio: string;
  credentials?: string;
  linkedin: string;
  /** Direct line, also used for this person's WhatsApp button. */
  phone: { display: string; href: string; whatsapp: string };
  focus: string[];
  initials: string;
}

export interface TeamSpecialist {
  slug: string;
  name: string;
  nameAr: string;
  designation: string;
  department: string;
  category: 'Leadership' | 'Advisory' | 'Operations' | 'Growth & People';
  email: string;
  portrait8k: string;
  portrait: string;
  portrait1080: string;
  avatar: string;
  avatarWebp: string;
  /** Base path of the full-length studio portrait (append -sm.webp / -lg.webp). */
  main?: string;
  aspect: 'portrait' | 'tall';
  summary: string;
  specialties: string[];
  languages: string[];
}

export const EXECUTIVE_LEADERSHIP: readonly ExecutiveProfile[] = [
  {
    slug: 'founder-managing-director',
    name: 'Founder & Managing Director',
    nameAr: 'المؤسس والمدير العام',
    role: 'Founder & Managing Director',
    department: 'Executive Leadership & Governance',
    tier: 'Founder & Managing Director',
    email: 'contact@betterwaymortgages.com',
    portrait8k: '/staff/8k/founder-managing-director-8k.webp',
    portrait: '/staff/founder-managing-director-portrait.webp',
    portrait1080: '/staff/founder-managing-director-portrait-1080.webp',
    avatar: '/staff/founder-managing-director.jpg',
    avatarWebp: '/staff/founder-managing-director.webp',
    main: '/staff/main/founder-managing-director',
    bio: 'Founder & Managing Director of Betterway Mortgage Broker L.L.C in Dubai, championing transparent, CBUAE-aligned borrower disclosures, multi-lender neutrality across 24 UAE banks, and disciplined one-on-one client advocacy.',
    linkedin: 'https://ae.linkedin.com/company/betterway-mortgages',
    phone: { display: '+971 58 585 7900', href: 'tel:+971585857900', whatsapp: '971585857900' },
    focus: ['Founder Vision & Strategy', 'CBUAE Governance & Standards', 'Institutional Bank Partnerships'],
    initials: 'FM',
  },
  {
    slug: 'executive-director',
    name: 'Executive Director',
    nameAr: 'المدير التنفيذي',
    role: 'Executive Director',
    department: 'Executive Advisory & Private Wealth',
    tier: 'Executive Director',
    email: 'contact@betterwaymortgages.com',
    portrait8k: '/staff/8k/executive-director-8k.webp',
    portrait: '/staff/executive-director-portrait.webp',
    portrait1080: '/staff/executive-director-portrait-1080.webp',
    avatar: '/staff/executive-director.jpg',
    avatarWebp: '/staff/executive-director.webp',
    main: '/staff/main/executive-director',
    credentials:
      '15+ years of banking in-house experience across world-class banks & Personal Investment Advisor handling HNWI for UAE Real Estate for the past 8+ years.',
    bio: 'Brings 15+ years of in-house banking experience across world-class financial institutions alongside 8+ years as a Personal Investment Advisor handling High-Net-Worth Individuals (HNWI) in UAE Real Estate, structuring complex residential, commercial, and portfolio acquisitions.',
    linkedin: 'https://ae.linkedin.com/company/betterway-mortgages',
    phone: { display: '+971 55 155 4680', href: 'tel:+971551554680', whatsapp: '971551554680' },
    focus: [
      '15+ Years In-House Banking Experience',
      '8+ Years HNWI UAE Real Estate Advisory',
      'Private Client & Portfolio Structuring',
    ],
    initials: 'ED',
  },
] as const;

export const TEAM_SPECIALISTS: readonly TeamSpecialist[] = [
  {
    slug: 'team-manager',
    name: 'Team Manager',
    nameAr: 'مدير الفريق',
    designation: 'Leadership & Mortgage Advisory',
    department: 'Leadership & Mortgage Advisory',
    category: 'Advisory',
    email: 'contact@betterwaymortgages.com',
    portrait8k: '/staff/8k/team-manager-8k.webp',
    portrait: '/staff/team-manager-portrait.webp',
    portrait1080: '/staff/team-manager-portrait-1080.webp',
    avatar: '/staff/team-manager.jpg',
    avatarWebp: '/staff/team-manager.webp',
    main: '/staff/main/team-manager',
    aspect: 'portrait',
    summary:
      'Leads the Dubai mortgage advisory desk, guiding UAE residents, investors, and business owners through lender policy comparison, stressed DBR planning, and structured pre-approval preparation.',
    specialties: ['Residential & Villa Structuring', 'Multi-Bank Offer Comparison', 'Self-Employed & Non-Resident Cases'],
    languages: ['English'],
  },
  {
    slug: 'operations-manager',
    name: 'Operations Manager',
    nameAr: 'مدير العمليات',
    designation: 'Operations & Conveyancing Execution',
    department: 'Operations & Conveyancing Execution',
    category: 'Operations',
    email: 'contact@betterwaymortgages.com',
    portrait8k: '/staff/8k/operations-manager-8k.webp',
    portrait: '/staff/operations-manager-portrait.webp',
    portrait1080: '/staff/operations-manager-portrait-1080.webp',
    avatar: '/staff/operations-manager.jpg',
    avatarWebp: '/staff/operations-manager.webp',
    main: '/staff/main/operations-manager',
    aspect: 'portrait',
    summary:
      'Oversees end-to-end mortgage operations across bank valuation panels, developer NOC portals, Final Offer Letter verification, and Dubai Land Department Trustee transfer milestones.',
    specialties: ['Operations & SLA Governance', 'Bank Valuation & FOL Coordination', 'DLD Trustee Transfer Execution'],
    languages: ['English'],
  },
  {
    slug: 'hr-manager',
    name: 'HR Manager',
    nameAr: 'مدير الموارد البشرية',
    designation: 'Human Resources & People Governance',
    department: 'Human Resources & People Governance',
    category: 'Growth & People',
    email: 'contact@betterwaymortgages.com',
    portrait8k: '/staff/8k/hr-manager-8k.webp',
    portrait: '/staff/hr-manager-portrait.webp',
    portrait1080: '/staff/hr-manager-portrait-1080.webp',
    avatar: '/staff/hr-manager.jpg',
    avatarWebp: '/staff/hr-manager.webp',
    main: '/staff/main/hr-manager',
    aspect: 'portrait',
    summary:
      'Leads human resources, advisor onboarding, UAE MOHRE compliance, and team excellence standards across Betterway Mortgage Broker L.L.C in Dubai.',
    specialties: ['People Operations & Onboarding', 'UAE MOHRE & WPS Governance', 'Team Standards & Training'],
    languages: ['English'],
  },
  {
    slug: 'it-marketing',
    name: 'IT & Marketing Lead',
    nameAr: 'مسؤول التقنية والتسويق',
    designation: 'IT, Digital Platforms & Growth',
    department: 'IT, Digital Platforms & Growth',
    category: 'Growth & People',
    email: 'contact@betterwaymortgages.com',
    portrait8k: '/staff/8k/it-marketing-8k.webp',
    portrait: '/staff/it-marketing-portrait.webp',
    portrait1080: '/staff/it-marketing-portrait-1080.webp',
    avatar: '/staff/it-marketing.jpg',
    avatarWebp: '/staff/it-marketing.webp',
    main: '/staff/main/it-marketing',
    aspect: 'portrait',
    summary:
      'Leads Betterway’s IT architecture, BetterHub & BetterCore digital ecosystem, multilingual web growth, and data-driven marketing connecting UAE property buyers to our advisors.',
    specialties: ['IT & Platform Engineering', 'Digital Growth & SEO/AEO', 'BetterHub & Campaign Architecture'],
    languages: ['English'],
  },
  {
    slug: 'mortgage-advisor-1',
    name: 'Mortgage Advisor',
    nameAr: 'مستشار الرهن العقاري',
    designation: 'Mortgage Advisory',
    department: 'Mortgage Advisory',
    category: 'Advisory',
    email: 'contact@betterwaymortgages.com',
    portrait8k: '/staff/8k/mortgage-advisor-1-8k.webp',
    portrait: '/staff/mortgage-advisor-1-portrait.webp',
    portrait1080: '/staff/mortgage-advisor-1-portrait-1080.webp',
    avatar: '/staff/mortgage-advisor-1.jpg',
    avatarWebp: '/staff/mortgage-advisor-1.webp',
    main: '/staff/main/mortgage-advisor-1',
    aspect: 'portrait',
    summary:
      'Advises homebuyers and existing UAE borrowers 1-on-1 on fixed-to-revert rate structures, buyout refinancing break-even analysis, and upfront Dubai Land Department closing budgets.',
    specialties: ['First-Home Resident Mortgages', 'Buyout & Refinance Modelling', 'Islamic & Conventional Comparison'],
    languages: ['English'],
  },
  {
    slug: 'mortgage-advisor-2',
    name: 'Mortgage Advisor',
    nameAr: 'مستشارة الرهن العقاري',
    designation: 'Mortgage Advisory',
    department: 'Mortgage Advisory',
    category: 'Advisory',
    email: 'contact@betterwaymortgages.com',
    portrait8k: '/staff/8k/mortgage-advisor-2-8k.webp',
    portrait: '/staff/mortgage-advisor-2-portrait.webp',
    portrait1080: '/staff/mortgage-advisor-2-portrait-1080.webp',
    avatar: '/staff/mortgage-advisor-2.jpg',
    avatarWebp: '/staff/mortgage-advisor-2.webp',
    main: '/staff/main/mortgage-advisor-2',
    aspect: 'portrait',
    summary:
      'Guides prospective buyers 1-on-1 through initial eligibility discovery, CBUAE DBR checks, and tailored lender checklists so every client moves smoothly toward written approval.',
    specialties: ['Initial DBR & LTV Discovery', 'Document Readiness Checklists', '1-on-1 Buyer Education'],
    languages: ['English'],
  },
] as const;

/** Complete 8-member roster with identical 3:4 eye-level calibrated portraits (y = 33.0%). */
export const ALL_TEAM_MEMBERS: readonly TeamSpecialist[] = [
  ...EXECUTIVE_LEADERSHIP.map((e) => ({
    slug: e.slug,
    name: e.name,
    nameAr: e.nameAr,
    designation: e.department,
    department: e.department,
    category: 'Leadership' as const,
    email: e.email,
    portrait8k: e.portrait8k,
    portrait: e.portrait,
    portrait1080: e.portrait1080,
    avatar: e.avatar,
    avatarWebp: e.avatarWebp,
    main: e.main,
    aspect: 'portrait' as const,
    summary: e.bio,
    specialties: e.focus,
    languages: ['English'],
  })),
  ...TEAM_SPECIALISTS,
];
