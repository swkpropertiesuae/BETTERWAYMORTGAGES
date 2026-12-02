import { SITE, BENCH, LICENCE, ADDRESS, SAME_AS } from '@/data/site';
import { EXECUTIVE_LEADERSHIP } from '@/data/team';
import { PDF_RESOURCES } from '@/data/seo-topics';

export const TRENDING_UAE_KEYWORDS: string[] = [
  'mortgage broker Dubai',
  'mortgage broker UAE',
  'home loan UAE',
  'Dubai mortgage rates',
  'best mortgage rates UAE',
  'UAE mortgage calculator',
  'how much mortgage can I get UAE',
  'mortgage for expats in Dubai',
  'non-resident mortgage Dubai',
  'self-employed mortgage Dubai',
  'Islamic home finance UAE',
  'mortgage pre-approval Dubai',
  'first-time buyer Dubai',
  'off-plan mortgage Dubai',
  'mortgage buyout UAE',
  'EIBOR rate today',
  'DLD fees Dubai',
  'Golden Visa property mortgage',
  'Abu Dhabi mortgage',
  'Betterway Mortgages',
];

/** Complete Organization + FinancialService + LocalBusiness + GeoCoordinates + OfferCatalog JSON-LD */
export function enhancedOrgSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['FinancialService', 'LocalBusiness', 'Organization'],
    '@id': `${SITE.url}/#org`,
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.url,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE.url}/brand/logo-light-4k.png`,
      width: 3200,
      height: 962,
    },
    image: `${SITE.url}/og.png`,
    description:
      'Independent Dubai & UAE mortgage advisory comparing 24 licensed conventional and Islamic lenders under Central Bank of the UAE (CBUAE) and Dubai Land Department (DLD) rules.',
    telephone: SITE.phoneHref.replace('tel:', ''),
    email: SITE.email,
    priceRange: 'AED',
    areaServed: [
      'Dubai',
      'Abu Dhabi',
      'Sharjah',
      'Ras Al Khaimah',
      'Ajman',
      'Umm Al Quwain',
      'Fujairah',
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '19:00',
      },
    ],
    knowsAbout: [
      'UAE Residential Mortgages',
      'Central Bank of the UAE Mortgage Loan Regulations',
      'CBUAE EIBOR Benchmark Rates',
      'Dubai Land Department Transfer & Mortgage Registration Fees',
      'Islamic Home Finance (Ijara & Murabaha)',
      'Non-Resident Dubai Property Financing',
      'UAE 10-Year Golden Visa Mortgaged Property Eligibility',
      'Off-Plan Handover Mortgage Financing',
    ],
    sameAs: [...SAME_AS],
    address: {
      '@type': 'PostalAddress',
      streetAddress: ADDRESS.street,
      addressLocality: ADDRESS.locality,
      addressRegion: ADDRESS.region,
      addressCountry: ADDRESS.country,
    },
    identifier: {
      '@type': 'PropertyValue',
      propertyID: 'Dubai DET trade licence',
      value: LICENCE.number,
    },
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'Trade licence',
      name: `${LICENCE.activity} — ${LICENCE.authority}`,
      recognizedBy: { '@type': 'GovernmentOrganization', name: LICENCE.authority },
      validUntil: LICENCE.expires,
    },
    foundingDate: LICENCE.issued,
    slogan: 'Make UAE banks compete for you.',
    knowsLanguage: ['en', 'ar', 'ru', 'zh', 'fr', 'es'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'UAE Mortgage Advisory & Digital Tools',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'LoanOrCredit',
            name: 'UAE First-Home Resident Mortgage Comparison (24 Banks)',
            description: `Up to ${BENCH.expatFirstHomeLtv}% Expat LTV / ${BENCH.nationalFirstHomeLtv}% UAE National LTV up to AED 5M under CBUAE regulations.`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'LoanOrCredit',
            name: 'UAE Mortgage Buyout & Post-Fixed EIBOR Revert Audit',
            description: 'Refinance break-even analysis respecting the CBUAE 1% / AED 10,000 early settlement cap.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'LoanOrCredit',
            name: 'Non-Resident & AED 2M Golden Visa Dubai Property Finance',
            description: 'International buyer documentation and DLD/NOC planning across 25 jurisdictions.',
          },
        },
      ],
    },
    founder: { '@id': `${SITE.url}/about-us#${EXECUTIVE_LEADERSHIP[0].slug}` },
    employee: EXECUTIVE_LEADERSHIP.map((p) => ({
      '@type': 'Person',
      '@id': `${SITE.url}/about-us#${p.slug}`,
      name: p.name,
      jobTitle: p.role,
      email: p.email,
      telephone: p.phone.href.replace('tel:', ''),
      image: `${SITE.url}${p.portrait1080}`,
      sameAs: [p.linkedin],
      worksFor: { '@id': `${SITE.url}/#org` },
    })),
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${SITE.legalName}, ${ADDRESS.oneLine}`)}`,
    contactPoint: [
      ...[SITE.phone, ...SITE.altPhones.map((p) => p.display)].map((telephone, i) => ({
        ...(i > 0 ? { name: SITE.altPhones[i - 1].name } : {}),
        '@type': 'ContactPoint',
        contactType: i === 0 ? 'customer service' : 'sales',
        telephone: telephone.replace(/\s/g, ''),
        email: SITE.email,
        areaServed: 'AE',
        availableLanguage: ['English', 'Arabic', 'Russian', 'Chinese', 'French', 'Spanish'],
      })),
      { '@type': 'ContactPoint', contactType: 'customer support', email: SITE.supportEmail, areaServed: 'AE', availableLanguage: ['English', 'Arabic'] },
      { '@type': 'ContactPoint', contactType: 'general enquiries', email: SITE.infoEmail, areaServed: 'AE', availableLanguage: ['English', 'Arabic'] },
    ],
  };
}

/** ContactPage JSON-LD for /contact (entity link back to the Organization node). */
export function contactPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${SITE.url}/contact#webpage`,
    url: `${SITE.url}/contact`,
    name: `Contact ${SITE.name}`,
    inLanguage: 'en-AE',
    isPartOf: { '@id': `${SITE.url}/#website` },
    about: { '@id': `${SITE.url}/#org` },
    mainEntity: { '@id': `${SITE.url}/#org` },
  };
}

/** WebSite + SearchAction JSON-LD for Google Sitelinks & AI Search Engine discovery */
export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    alternateName: ['Betterway Mortgages Dubai', 'بيترواي للتمويل العقاري'],
    inLanguage: ['en-AE', 'ar-AE', 'ru', 'zh-Hans', 'fr', 'es'],
    publisher: { '@id': `${SITE.url}/#org` },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE.url}/insights?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

/** SpeakableSpecification + WebPage AEO/Voice Answer Schema */
export function speakablePageSchema(urlPath: string, name: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    url: `${SITE.url}${urlPath}`,
    name,
    description,
    isPartOf: { '@id': `${SITE.url}/#website` },
    about: { '@id': `${SITE.url}/#org` },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', '[data-aeo-answer="true"]'],
    },
  };
}

/** DigitalDocument JSON-LD catalog for all downloadable PDF guides */
export function pdfCatalogSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Betterway Mortgages Free UAE PDF Guides & Checklists',
    itemListElement: PDF_RESOURCES.map((pdf, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'DigitalDocument',
        name: pdf.title,
        description: pdf.subtitle,
        encodingFormat: 'application/pdf',
        url: `${SITE.url}${pdf.file}`,
        inLanguage: 'en-AE',
        publisher: { '@id': `${SITE.url}/#org` },
        keywords: pdf.keywords.join(', '),
      },
    })),
  };
}
