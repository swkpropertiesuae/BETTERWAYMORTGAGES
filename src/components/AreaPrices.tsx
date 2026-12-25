// Registered prices and mortgage costs for one community: the header card, the price table and the cash breakdown.
import { depositPct, homeCost, longDate, PRICE_SOURCE, TERM_YEARS, type AreaPlace, START_INCOME } from '@/lib/area-costs';
import { ILLUSTRATIVE_RATE } from '@/lib/math';

type Lang = 'en' | 'ar';

const n0 = (n: number) => Math.round(n).toLocaleString('en-US');
export const aedN = (n: number) => `AED ${n0(n)}`;
/** Sums built on a median are estimates: shown to the nearest hundred. */
export const near = (n: number) => aedN(Math.round(n / 100) * 100);
/** The same two, as each language writes money: AED 9,100 or 9,100 درهم. */
const sayMoney = (lang: Lang) => (n: number) => (lang === 'ar' ? `${n0(n)} درهم` : aedN(n));
const sayNear = (lang: Lang) => (n: number) => sayMoney(lang)(Math.round(n / 100) * 100);

const COPY = {
  en: {
    comma: ', ',
    typical: 'Typical apartment',
    cash: 'Cash to buy it',
    cashNote: 'deposit and fees',
    monthly: 'Monthly payment',
    monthlyNote: `${ILLUSTRATIVE_RATE}% example, ${TERM_YEARS} years`,
    income: 'Income a bank looks for',
    incomeNote: 'a month, no other debts',
    incomeStart: 'a month, where most banks start',
    sales: (n: number) => `${n0(n)} registered sales`,
    window: `12 months to ${longDate(PRICE_SOURCE.through)}`,
    home: 'Home',
    price: 'Typical price',
    cashCol: 'Cash needed',
    monthlyCol: 'Monthly payment',
    incomeCol: 'Income needed',
    salesCol: 'Sales',
    beds: (b: number) => (b === 0 ? 'Studio' : `${b}-bedroom`),
    any: 'All apartments',
    caption: (l: string) => `Typical apartment prices in ${l} and what they cost with a mortgage`,
    deposit: (p: number) => `Deposit (${p}%)`,
    dld: 'Land Department transfer (4% + AED 580)',
    agency: 'Agency commission (2% + VAT)',
    reg: 'Mortgage registration (0.25% + AED 290)',
    other: 'Trustee office and bank valuation',
    total: 'Total cash needed',
    method:
      'Typical means the median: half of the homes sold for more, half for less. Sales include homes still under construction, where a bank can lend up to 50%. Cash, payment and income are our own sums for an expat resident buying a first home; a bank may also charge an arrangement fee. Income is never shown below AED 15,000 a month, where most banks start.',
    source: 'Prices',
    licence: 'licence',
  },
  ar: {
    comma: '، ',
    typical: 'سعر الشقة المعتاد',
    cash: 'المبلغ النقدي المطلوب',
    cashNote: 'الدفعة الأولى والرسوم',
    monthly: 'القسط الشهري',
    monthlyNote: `مثال بنسبة ${ILLUSTRATIVE_RATE}% على ${TERM_YEARS} سنة`,
    income: 'الدخل الذي يطلبه البنك',
    incomeNote: 'شهرياً دون التزامات أخرى',
    incomeStart: 'شهرياً، وهو ما تبدأ منه معظم البنوك',
    sales: (n: number) => `${n0(n)} عملية بيع مسجلة`,
    window: `خلال 12 شهراً حتى ${longDate(PRICE_SOURCE.through, 'ar')}`,
    home: 'المسكن',
    price: 'السعر المعتاد',
    cashCol: 'النقد المطلوب',
    monthlyCol: 'القسط الشهري',
    incomeCol: 'الدخل المطلوب',
    salesCol: 'المبيعات',
    beds: (b: number) => ['استوديو', 'غرفة نوم واحدة', 'غرفتا نوم', 'ثلاث غرف نوم', 'أربع غرف نوم'][b],
    any: 'جميع الشقق',
    caption: (l: string) => `أسعار الشقق المعتادة في ${l} وتكلفتها مع التمويل العقاري`,
    deposit: (p: number) => `الدفعة الأولى (${p}%)`,
    dld: 'رسوم نقل الملكية (4% + 580 درهماً)',
    agency: 'عمولة الوسيط العقاري (2% + ضريبة القيمة المضافة)',
    reg: 'رسوم تسجيل الرهن (0.25% + 290 درهماً)',
    other: 'مكتب أمين التسجيل وتقييم البنك',
    total: 'إجمالي النقد المطلوب',
    method:
      'السعر المعتاد هو السعر الوسيط: بيع نصف المساكن بأكثر منه ونصفها بأقل، ومنها ما هو قيد الإنشاء. بقية الأرقام من حساباتنا لوافد مقيم يشتري مسكنه الأول، دون رسوم الترتيب لدى البنك. وأقل دخل نعرضه 15,000 درهم شهرياً، وهو ما تبدأ منه معظم البنوك.',
    source: 'مصدر الأسعار',
    licence: 'الرخصة',
  },
} as const;

/** The panel beside the page heading: one price and the three numbers it leads to. */
export function AreaPriceCard({ place, lang = 'en', label }: { place: AreaPlace; lang?: Lang; label?: string }) {
  const t = COPY[lang];
  const c = homeCost(place.price);
  const about = sayNear(lang);
  const rows: [string, string, string][] = [
    [t.cash, about(c.cash.total), t.cashNote],
    [t.monthly, about(c.monthly), t.monthlyNote],
    [t.income, about(c.income), c.income === START_INCOME ? t.incomeStart : t.incomeNote],
  ];
  return (
    <div className="bw-pricecard" data-area-price>
      <p className="bw-pricecard__label">
        {t.typical}
        {t.comma}
        {label ?? place.label}
      </p>
      <p className="bw-pricecard__price num">{lang === 'ar' ? sayMoney('ar')(place.price) : <><small>AED</small> {n0(place.price)}</>}</p>
      <p className="bw-pricecard__meta">
        {t.sales(place.sales)}
        {t.comma}
        {t.window}
      </p>
      <dl>
        {rows.map(([k, v, note]) => (
          <div key={k}>
            <dt>
              {k}
              <span>{note}</span>
            </dt>
            <dd className="num">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** One row per bedroom count, or per place where the Land Department publishes no split. */
export function AreaPriceTable({ places, lang = 'en', label }: { places: AreaPlace[]; lang?: Lang; label?: string }) {
  const t = COPY[lang];
  const [exact, about] = [sayMoney(lang), sayNear(lang)];
  const rows = places.flatMap((p) =>
    p.beds.length
      ? p.beds.map((b) => ({ key: `${p.label}-${b.beds}`, name: t.beds(b.beds), price: b.price, sales: b.sales }))
      : [{ key: p.label, name: places.length > 1 ? p.label : t.any, price: p.price, sales: p.sales }],
  );
  const max = Math.max(...rows.map((r) => r.price));
  return (
    <div className="bw-surface overflow-hidden">
      <table className="bw-pricetable">
        <caption className="sr-only">{t.caption(label ?? places.map((p) => p.label).join(' / '))}</caption>
        <thead>
          <tr>
            <th scope="col">{t.home}</th>
            <th scope="col">{t.price}</th>
            <th scope="col">{t.cashCol}</th>
            <th scope="col">{t.monthlyCol}</th>
            <th scope="col">{t.incomeCol}</th>
            <th scope="col">{t.salesCol}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => {
            const c = homeCost(r.price);
            return (
              <tr key={r.key}>
                <th scope="row">{r.name}</th>
                <td data-label={t.price}>
                  <span className="num">{exact(r.price)}</span>
                  {rows.length > 1 && <i className="bw-pricetable__bar" aria-hidden="true" style={{ width: `${(r.price / max) * 100}%` }} />}
                </td>
                <td data-label={t.cashCol}><span className="num">{about(c.cash.total)}</span></td>
                <td data-label={t.monthlyCol}><span className="num">{about(c.monthly)}</span></td>
                <td data-label={t.incomeCol}><span className="num">{about(c.income)}</span></td>
                <td data-label={t.salesCol}><span className="num" dir="ltr">{n0(r.sales)}</span></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** Where the cash goes, line by line, for the typical home. */
export function CashBreakdown({ price, lang = 'en' }: { price: number; lang?: Lang }) {
  const t = COPY[lang];
  const { cash } = homeCost(price);
  const exact = sayMoney(lang);
  const lines: [string, number][] = [
    [t.deposit(depositPct(price)), cash.down],
    [t.dld, cash.dld],
    [t.agency, cash.agencyFee],
    [t.reg, cash.mortgageReg],
    [t.other, cash.trustee + cash.valuation],
  ];
  return (
    <dl className="bw-cashlist bw-surface">
      {lines.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd className="num">{exact(v)}</dd>
        </div>
      ))}
      <div className="bw-cashlist__total">
        <dt>{t.total}</dt>
        <dd className="num">{exact(cash.total)}</dd>
      </div>
    </dl>
  );
}

/** Method and credit. The data licence asks for the credit, so it stays beside every table. */
export function PriceSource({ url = PRICE_SOURCE.url, lang = 'en', method = true }: { url?: string; lang?: Lang; /** The villa table explains its own method. */ method?: boolean }) {
  const t = COPY[lang];
  return (
    <p className="mt-5 max-w-4xl text-[13px] leading-relaxed text-[#4a5568]">
      {method && `${t.method} `}{t.source}:{' '}
      <a href={url} rel="noopener" className="font-medium text-[#0e6954] underline underline-offset-2" lang="en" dir="ltr">
        {PRICE_SOURCE.name}
      </a>
      {t.comma}
      {t.window} (
      <a href={PRICE_SOURCE.licenceUrl} rel="noopener license" className="underline underline-offset-2">
        {t.licence} <span dir="ltr">{PRICE_SOURCE.licence}</span>
      </a>
      ).
    </p>
  );
}
