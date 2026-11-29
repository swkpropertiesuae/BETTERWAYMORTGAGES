import { HowWeGetPaidPage, paidMetadata } from '@/components/TrustPages';

export const metadata = paidMetadata('ru');

export default function Page() {
  return <HowWeGetPaidPage locale="ru" />;
}
