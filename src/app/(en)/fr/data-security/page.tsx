import { DataSecurityPage, securityMetadata } from '@/components/TrustPages';

export const metadata = securityMetadata('fr');

export default function Page() {
  return <DataSecurityPage locale="fr" />;
}
