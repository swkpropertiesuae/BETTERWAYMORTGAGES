import { DataSecurityPage, securityMetadata } from '@/components/TrustPages';

export const metadata = securityMetadata('ru');

export default function Page() {
  return <DataSecurityPage locale="ru" />;
}
