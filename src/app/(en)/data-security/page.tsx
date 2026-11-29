import { DataSecurityPage, securityMetadata } from '@/components/TrustPages';

export const metadata = securityMetadata('en');

export default function Page() {
  return <DataSecurityPage locale="en" />;
}
