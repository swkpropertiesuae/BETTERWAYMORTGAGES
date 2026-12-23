import { ArrowRight } from 'lucide-react';
import { SITE } from '@/data/site';

/** Opens the Betterway Hub, where people apply, sign in, upload documents and write to us. */
export default function HubCard({
  title,
  body,
  apply,
  signIn,
}: {
  title: string;
  body: string;
  apply: { href: string; label: string };
  signIn: { href: string; label: string };
}) {
  return (
    <div className="card !p-6 sm:!p-8">
      <h2 className="h3">{title}</h2>
      <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-slate">{body}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={apply.href} className="btn btn-primary">
          {apply.label} <ArrowRight size={16} aria-hidden="true" />
        </a>
        <a href={signIn.href} className="btn btn-ghost">
          {signIn.label}
        </a>
      </div>
      <p className="mt-5 text-sm text-slate">
        Need help? Call{' '}
        <a href={SITE.phoneHref} className="font-semibold text-teal underline">
          {SITE.phone}
        </a>
        .
      </p>
    </div>
  );
}
