import type { Metadata } from 'next';
import { CheckCircle2, FileText, PhoneCall, ShieldCheck } from 'lucide-react';
import { PageHero } from '@/components/ui';
import HubCard from '@/components/HubCard';
import { HUB } from '@/data/hub-links';
import { fitTitle, fitDescription, pageOg } from '@/lib/seo-meta';

export const metadata: Metadata = {
  title: fitTitle('Apply for a UAE Mortgage Online'),
  description:
    fitDescription('Apply for your Dubai or UAE mortgage online in about 5 minutes. Upload your documents securely, follow every step and get written offers from UAE banks through one advisor.'),
  alternates: { canonical: '/apply' }, openGraph: pageOg(fitTitle('Apply for a UAE Mortgage Online'), fitDescription('Apply for your Dubai or UAE mortgage online in about 5 minutes. Upload your documents securely, follow every step and get written offers from UAE banks through one advisor.'), '/apply'),
};

const NEXT = [
  { icon: PhoneCall, title: 'An advisor calls you', body: 'Within one working day, to confirm your details and what you can borrow.' },
  { icon: FileText, title: 'You upload documents', body: 'In your portal: passport, Emirates ID, salary certificate and bank statements.' },
  { icon: CheckCircle2, title: 'We apply to the right banks', body: 'You see each bank application and its status in your portal until you get the keys.' },
];

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Apply online', href: '/apply' }]}
        eyebrow="Online application"
        title="Apply for your mortgage: about 5 minutes, no fee."
        capsule="Tell us about you, your income and the property. You get a reference and a secure portal to upload documents and follow your application."
        aside={false}
        updated={false}
      />
      <div className="wrap grid gap-8 py-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:py-14">
        <div className="min-w-0">
          <HubCard
            title="Apply in the Betterway Hub"
            body="One form about you, your income and the property. Choose a password at the end and you are signed in: upload your documents, see each bank application and write to your advisor in the same place."
            apply={{ href: HUB.clientApply, label: 'Start my application' }}
            signIn={{ href: HUB.clientSignIn, label: 'I already applied' }}
          />
        </div>
        <aside className="grid content-start gap-4">
          <div className="card">
            <h2 className="h3 mb-4">What happens next</h2>
            <ol className="grid gap-4">
              {NEXT.map(({ icon: Icon, title, body }) => (
                <li key={title} className="flex gap-3">
                  <Icon size={20} className="mt-0.5 shrink-0 text-teal" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-navy">{title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-slate">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="card flex gap-3">
            <ShieldCheck size={20} className="mt-0.5 shrink-0 text-teal" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-slate">
              Applying does not commit you to anything and does not affect your credit score. Banks check your AECB report only when you apply to them, with the consent you give here.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
