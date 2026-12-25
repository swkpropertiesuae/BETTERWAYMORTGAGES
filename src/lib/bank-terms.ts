// Reads src/data/bank-terms.ts for the bank pages: one lender's terms as short lines, the sums on an example loan, and
// what the whole group publishes. All fees include 5% VAT.
import { BANKS, type Bank } from '@/data/banks';
import { BANK_TERMS, CHECKED, NO_TERMS, type BankTerms } from '@/data/bank-terms';

export { CHECKED };
export type Lang = 'en' | 'ar';
export const EXAMPLE_LOAN = 1_500_000;

const n0 = (n: number) => Math.round(n).toLocaleString('en-US');
export const money = (n: number, lang: Lang = 'en') => (lang === 'ar' ? `${n0(n)} درهم` : `AED ${n0(n)}`);
const millions = (n: number, lang: Lang) =>
  n >= 1_000_000 ? (lang === 'ar' ? `${n / 1_000_000} مليون درهم` : `AED ${n / 1_000_000} million`) : money(n, lang);

export const termsOf = (key: string) => BANK_TERMS.find((t) => t.key === key);
export const bankOf = (t: BankTerms) => BANKS.find((b) => b.key === t.key) as Bank;
/** The banks that can stand side by side: no brand of another bank, no page that may mean homes outside the UAE. */
export const COMPARED = BANK_TERMS.filter((t) => !t.partOf && !t.apart);

/** The set-up fee on a loan, AED with VAT, or null where the bank gives no percentage. */
export function setUpFee(t: BankTerms, loan = EXAMPLE_LOAN): number | null {
  if (!t.fee) return null;
  return Math.min(Math.max((loan * t.fee.pct) / 100, t.fee.min ?? 0), t.fee.max ?? Infinity);
}
/** Set-up fee and valuation together. Null unless the bank publishes both. */
export function setUpCost(t: BankTerms, loan = EXAMPLE_LOAN): number | null {
  const fee = setUpFee(t, loan);
  return fee === null || !t.valuation ? null : fee + t.valuation;
}

/** True where the figure is only the ceiling of a wide range, so it makes no headline. */
export const isCeiling = (t: BankTerms) => Boolean(t.fee?.upTo && t.fee.max);

const byCost = (a: BankTerms, b: BankTerms) =>
  (setUpCost(a) ?? Infinity) - (setUpCost(b) ?? Infinity) || bankOf(a).name.localeCompare(bankOf(b).name);
export const RANKED = [...COMPARED].sort(byCost);

const W = {
  en: { none: 'Not published', residents: 'Residents only', yes: 'Yes', no: 'No', upTo: 'Up to', ofPrice: 'of the price', aYear: 'a year', charged: 'Charged at 1.05%', from: 'From', to: 'to', years: 'Up to 25 years', yearsN: (n: number) => `Up to ${n} years` },
  ar: { none: 'غير معلن', residents: 'للمقيمين فقط', yes: 'نعم', no: 'لا', upTo: 'حتى', ofPrice: 'من السعر', aYear: 'سنوياً', charged: 'برسوم 1.05%', from: 'من', to: 'إلى', years: 'حتى 25 سنة', yearsN: (n: number) => `حتى ${n} سنة` },
};

export type Term = 'income' | 'loan' | 'years' | 'age' | 'abroad' | 'offPlan' | 'fee' | 'valuation' | 'cost' | 'approval' | 'extra';
export const LABELS: Record<Lang, Record<Term, string>> = {
  en: {
    income: 'Lowest monthly income', loan: 'Loan size', years: 'Longest term', age: 'Oldest age at the last payment', abroad: 'Buyers who live abroad', offPlan: 'Off-plan homes',
    fee: 'Set-up fee', valuation: 'Valuation', cost: 'Fee and valuation on AED 1.5 million', approval: 'Pre-approval', extra: 'Extra payments without a charge',
  },
  ar: {
    income: 'أقل دخل شهري', loan: 'مبلغ التمويل', years: 'أطول مدة', age: 'أقصى عمر عند آخر دفعة', abroad: 'المشترون المقيمون في الخارج', offPlan: 'عقارات على الخارطة',
    fee: 'رسوم الترتيب', valuation: 'رسوم التقييم', cost: 'الرسوم والتقييم لتمويل 1.5 مليون درهم', approval: 'الموافقة المبدئية', extra: 'دفعات إضافية دون رسوم',
  },
};

/** Column names for the tables, short enough for a phone. */
export const SHORT_LABELS: Record<Lang, Partial<Record<Term, string>>> = {
  en: { income: 'Lowest income', cost: 'Cost to set up', abroad: 'Living abroad', offPlan: 'Off-plan', extra: 'Free early payments' },
  ar: { income: 'أقل دخل شهري', cost: 'رسوم الترتيب', abroad: 'المقيمون في الخارج', offPlan: 'على الخارطة', extra: 'سداد مبكر دون رسوم' },
};

/** One term as a short line. Null when the bank does not publish it. */
export function shortTerm(t: BankTerms, term: Term, lang: Lang = 'en'): string | null {
  const w = W[lang];
  switch (term) {
    case 'income':
      return t.incomeText?.[lang] ?? (t.income ? money(t.income, lang) : null);
    case 'loan':
      if (t.loanMin && t.loanMax) return `${millions(t.loanMin, lang)} ${w.to} ${millions(t.loanMax, lang)}`;
      if (t.loanMax) return `${w.upTo} ${millions(t.loanMax, lang)}`;
      return t.loanMin ? `${w.from} ${millions(t.loanMin, lang)}` : null;
    case 'years':
      return w.yearsN(t.years);
    case 'age':
      return t.age?.[lang] ?? null;
    case 'abroad':
    case 'offPlan': {
      const x = t[term];
      if (!x) return null;
      if ('text' in x && x.text) return x.text[lang];
      if (!x.ok) return term === 'abroad' ? w.residents : w.no;
      return x.share ? (lang === 'ar' ? `نعم، حتى ${x.share}%` : `Yes, up to ${x.share}%`) : w.yes;
    }
    case 'fee': {
      if (!t.fee) return t.feeText?.[lang] ?? null;
      const least = t.fee.min ? (lang === 'ar' ? `، بحد أدنى ${money(t.fee.min, lang)}` : `, at least ${money(t.fee.min)}`) : '';
      return t.fee.upTo ? `${w.upTo} ${t.fee.pct}%${least}` : `${t.fee.pct}%${least}`;
    }
    case 'valuation':
      return t.valuation ? money(t.valuation, lang) : null;
    case 'cost': {
      const cost = setUpCost(t);
      if (cost === null) {
        const fee = setUpFee(t);
        return fee === null ? null : `${money(fee, lang)} ${lang === 'ar' ? 'والتقييم' : 'plus valuation'}`;
      }
      return t.fee?.upTo ? `${w.upTo} ${money(cost, lang)}` : money(cost, lang);
    }
    case 'approval':
      return t.approval?.[lang] ?? null;
    case 'extra':
      if (t.extra === undefined) return null;
      return t.extra ? `${w.upTo} ${t.extra}% ${w.aYear}` : w.charged;
  }
}
export const orNone = (value: string | null, lang: Lang = 'en') => value ?? W[lang].none;

/** What the compared banks publish, for the pages of lenders whose own terms are not confirmed. */
export const PUBLISHED = (() => {
  const range = (values: number[]) => [Math.min(...values), Math.max(...values), values.length] as const;
  const yes = (term: 'abroad' | 'offPlan') => [COMPARED.filter((t) => t[term]?.ok).length, COMPARED.filter((t) => t[term]).length] as const;
  return {
    banks: COMPARED.length,
    income: range(COMPARED.flatMap((t) => t.income ?? [])),
    // ADIB is left out: its figure is the ceiling of an advance payment, not a set-up fee. The rows say how many banks count.
    cost: range(COMPARED.flatMap((t) => (isCeiling(t) ? [] : setUpCost(t) ?? []))),
    extra: range(COMPARED.flatMap((t) => t.extra || [])),
    abroad: yes('abroad'),
    offPlan: yes('offPlan'),
  };
})();

const RING = {
  islamic: ['dib', 'adib', 'ajman', 'al-hilal'],
  conventional: ['adcb', 'hsbc', 'fab', 'mashreq', 'cbd', 'rakbank', 'cbi', 'nbf', 'arab-bank'],
};
/** The banks to show beside this one: its own kind first. Each page starts at a different place, so every bank is shown. */
export function similar(key: string, count = 4): BankTerms[] {
  const at = BANKS.findIndex((b) => b.key === key);
  const skip = new Set([key, termsOf(key)?.partOf]);
  const from = (ring: string[]) => {
    const own = ring.indexOf(key);
    const start = own >= 0 ? own + 1 : at;
    return ring.map((_, i) => ring[(start + i) % ring.length]).filter((k) => !skip.has(k));
  };
  const islamic = BANKS[at].type === 'Islamic';
  const keys = islamic ? [...from(RING.islamic), ...from(RING.conventional)] : from(RING.conventional);
  return keys.slice(0, count).map((k) => termsOf(k)!).sort(byCost);
}

/** Where the bank stands on cost, in words. Null when its cost cannot be worked out. */
export function costPlace(t: BankTerms): string | null {
  const cost = setUpCost(t);
  if (cost === null) return null;
  const all = COMPARED.flatMap((x) => setUpCost(x) ?? []);
  const less = all.filter((c) => c < cost - 1).length;
  const same = all.filter((c) => Math.abs(c - cost) <= 1).length - (t.partOf ? 0 : 1);
  if (!less) return `That is the lowest of the ${all.length} banks whose fees we could add up.`;
  if (less === all.length - 1) return `The other ${words(less)} banks whose fees we could add up cost less, although this figure is the most ${bankOf(t).short} would charge.`;
  return `Of the ${all.length} banks whose fees we could add up, ${words(less)} ${less === 1 ? 'costs' : 'cost'} less${same > 0 ? ` and ${words(same)} ${same === 1 ? 'costs' : 'cost'} the same` : ''}.`;
}

/** The same place on cost, for the Arabic pages. */
export function costPlaceAr(t: BankTerms): string | null {
  const cost = setUpCost(t);
  if (cost === null) return null;
  const all = COMPARED.flatMap((x) => setUpCost(x) ?? []);
  const less = all.filter((c) => c < cost - 1).length;
  const compared = `${all.length} ${all.length <= 10 ? 'بنوك' : 'بنكاً'}`;
  if (!less) return `أمكننا جمع رسوم الترتيب والتقييم لدى ${compared}، و${bankOf(t).ar} أقلها.`;
  if (less === all.length - 1) return `يعلن ${bankOf(t).ar} حداً أقصى فقط، وهو أعلى رقم بين ${compared} جمعنا رسومها. قد تدفع أقل منه.`;
  const banks = less === 1 ? 'بنك واحد أقل تكلفة' : less === 2 ? 'بنكان أقل تكلفة' : `${less} بنوك أقل تكلفة`;
  return `عند جمع رسوم الترتيب والتقييم لتمويل 1.5 مليون درهم: ${bankOf(t).ar} يكلف ${money(cost, 'ar')}، و${banks} من بين ${compared}.`;
}

const words = (n: number) => ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][n] ?? String(n);

/** 2026-03 → March 2026 */
export const docMonth = (iso: string, lang: Lang = 'en') =>
  new Intl.DateTimeFormat(lang === 'ar' ? 'ar-AE-u-nu-latn' : 'en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}-01T00:00:00Z`));

export const noTerms = (key: string) => NO_TERMS[key];
