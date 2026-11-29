import type { Metadata } from 'next';
import { CtaBand, FaqList, PageHero, Section } from '@/components/ui';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Data Security & UAE PDPL — How We Handle Your Documents',
  description:
    'Passports, salary certificates and bank statements are sensitive. How Betterway collects them, who sees them, how long we keep them, and your rights under the UAE Personal Data Protection Law.',
  alternates: { canonical: '/data-security', languages: { 'en-AE': '/data-security', 'ar-AE': '/ar/data-security' } },
};

const BLOCKS: [string, string[]][] = [
  [
    'What this website collects',
    [
      'The enquiry and calculator forms on this site ask only for contact details and the figures you type in. They never ask you to upload a passport, Emirates ID or bank statement, and you should not send those through any web form.',
      'Every page on this site is served over an encrypted HTTPS connection.',
    ],
  ],
  [
    'How documents reach us during an application',
    [
      'Once you decide to apply, your adviser tells you exactly which documents your chosen banks need and how to send them to us. We ask only for what the banks require for your profile.',
      'We pass your documents to the banks you have agreed to apply with, and to nobody else. We do not sell personal data, and we do not share it with marketers.',
    ],
  ],
  [
    'Who can see your file',
    [
      'Access is limited to the adviser and operations colleague handling your case.',
    ],
  ],
  [
    'How long we keep it',
    [
      'We keep your file for as long as your application needs it and for any period UAE law requires afterwards. After that it is deleted. You can ask us to delete it sooner where the law allows.',
    ],
  ],
  [
    'Your rights under UAE PDPL',
    [
      'Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data gives you the right to ask what we hold about you, to correct it, to have it deleted, to restrict or object to how it is used, and to receive a copy.',
      `Write to ${SITE.supportEmail} with the subject “Data request”. We confirm receipt within one working day.`,
    ],
  ],
];

const FAQS = [
  {
    q: 'Is it safe to send my passport to a mortgage broker?',
    a: 'It is safe when the broker only asks for what the bank needs, sends it only to banks you have approved, and deletes it when the job is done. Never send identity documents to anyone you cannot verify, including people claiming to be from Betterway: check that their email ends in @betterwaymortgages.com.',
  },
  {
    q: 'Will you share my details with other banks without asking?',
    a: 'No. Your file goes only to the lenders you agree to apply with.',
  },
  {
    q: 'Do you sell or share data with property agents?',
    a: 'No. If an agent referred you to us, we only update them on progress if you say we can.',
  },
];

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Data security', href: '/data-security' }]}
        eyebrow="Your data"
        aside={false}
        title="Data security: what we collect, who sees it, and when it is deleted"
        capsule="A mortgage application asks for the most personal paperwork you own. This page explains, in plain terms, how we handle it under the UAE Personal Data Protection Law."
        updated={false}
      />
      <Section title="How we handle your information">
        <div className="max-w-3xl space-y-10">
          {BLOCKS.map(([h, ps]) => (
            <div key={h}>
              <h3 className="font-display text-xl font-semibold">{h}</h3>
              <div className="prose-bw mt-3">
                {ps.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Common questions" tone="mist">
        <div className="max-w-3xl">
          <FaqList faqs={FAQS} />
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
