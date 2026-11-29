import { HowWeGetPaidPage, paidMetadata } from '@/components/TrustPages';

export const metadata = paidMetadata('en');

export default function Page() {
  return <HowWeGetPaidPage locale="en" />;
}
