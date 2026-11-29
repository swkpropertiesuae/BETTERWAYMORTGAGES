import { DataSecurityPage, securityMetadata } from '@/components/TrustPages';

export const metadata = securityMetadata('zh');

export default function Page() {
  return <DataSecurityPage locale="zh" />;
}
