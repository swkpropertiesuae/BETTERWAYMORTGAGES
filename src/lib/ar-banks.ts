// Puts together the Arabic bank pages (/ar/rates/[bank]): first lines, the sums on three loans and the questions.
// The answers are in src/data/ar-bank-terms.ts, the figures in src/data/bank-terms.ts.
import { AR_BANK_ASK, AR_BANK_TEXT } from '@/data/ar-bank-terms';
import type { Bank } from '@/data/banks';
import type { BankTerms } from '@/data/bank-terms';
import { costPlaceAr, isCeiling, money, noTerms, termsOf } from '@/lib/bank-terms';
import { earlySettlementFee } from '@/lib/math';
import { feeOn, type FigureTable } from '@/lib/mortgage-figures';

const LOANS = [1_000_000, 2_500_000, 5_000_000];

/** What the bank takes on three loan sizes. Undefined where it publishes no percentage. */
function sums(b: Bank, t: BankTerms): FigureTable | undefined {
  if (!t.fee || isCeiling(t)) return undefined;
  return {
    title: `كم يأخذ ${b.ar} على تمويلك؟`,
    head: ['مبلغ التمويل', t.fee.upTo ? 'رسوم الترتيب كحد أقصى' : 'رسوم الترتيب', ...(t.valuation ? ['التقييم'] : []), 'رسم السداد الكامل المبكر'],
    rows: LOANS.filter((n) => !t.loanMax || n <= t.loanMax).map((n) => ({
      name: money(n, 'ar'),
      cells: [money(feeOn(t, n)!, 'ar'), ...(t.valuation ? [money(t.valuation, 'ar')] : []), money(earlySettlementFee(n), 'ar')],
    })),
    note: 'المبالغ شاملة ضريبة القيمة المضافة. رسم السداد المبكر محسوب كأنك تسدد المبلغ كله، ويقل مع انخفاض رصيدك.',
  };
}

export function arBank(b: Bank) {
  const t = termsOf(b.key);
  if (!t) {
    const { capsule, points } = AR_BANK_ASK[b.key];
    const heading = noTerms(b.key).why === 'no-loan' ? `عميل لدى ${b.ar}؟ أين تطلب التمويل العقاري` : `تمويل عقاري من ${b.ar}: ما الذي تسأل عنه`;
    return { t, heading, capsule, points, table: undefined, place: null, faqs: [], site: noTerms(b.key).site };
  }
  const x = AR_BANK_TEXT[b.key];
  const faqs = [
    { q: `من يستطيع أن يحصل على تمويل عقاري من ${b.ar}؟`, a: x.who },
    { q: `هل يموّل ${b.ar} من يعيش خارج الإمارات؟`, a: x.abroad },
    { q: `هل يموّل ${b.ar} العقار على الخارطة؟`, a: x.offPlan },
    { q: `كم رسوم التمويل العقاري لدى ${b.ar}؟`, a: x.cost },
    { q: `هل أستطيع السداد المبكر لدى ${b.ar}؟`, a: x.early },
    ...(x.cover ? [{ q: `ما التأمين الذي يطلبه ${b.ar}؟`, a: x.cover }] : []),
  ];
  return { t, heading: `تمويل عقاري من ${b.ar}: الشروط والرسوم`, capsule: x.summary, points: x.notes, table: sums(b, t), place: t.apart ? null : costPlaceAr(t), faqs, site: undefined };
}
