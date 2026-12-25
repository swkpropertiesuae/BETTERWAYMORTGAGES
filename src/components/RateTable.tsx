import { BANKS, type Bank } from '@/data/banks';
import { BankTable } from '@/components/BankTerms';
import { RANKED, termsOf } from '@/lib/bank-terms';

const place = (b: Bank) => { const i = RANKED.findIndex((t) => t.key === b.key); return i < 0 ? 99 + Number(!termsOf(b.key)) : i; };

/** Lenders side by side, lowest set-up cost first, then the ones whose terms are not confirmed. */
export default function RateTable({ banks = BANKS, limit, current }: { banks?: Bank[]; limit?: number; current?: string }) {
  const rows = [...banks].sort((a, b) => place(a) - place(b)).slice(0, limit ?? banks.length);
  return <BankTable banks={rows} terms={termsOf} current={current} />;
}
