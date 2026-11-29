import { HowWeGetPaidPage, paidMetadata } from '@/components/TrustPages';

export const metadata = paidMetadata('fr');

export default function Page() {
  return <HowWeGetPaidPage locale="fr" />;
}
