import { DataSecurityPage, securityMetadata } from '@/components/TrustPages';

export const metadata = securityMetadata('es');

export default function Page() {
  return <DataSecurityPage locale="es" />;
}
