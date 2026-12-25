// The figures on the mortgage pages (/mortgages/[slug] and /ar/mortgages/[slug]): one header panel and one to three tables
// each. Sums come from lib/math.ts, bank rules from data/bank-terms.ts or the bank document named beside them.
import { AR_COMMUNITIES } from '@/data/communities';
import { PRODUCTS } from '@/data/products';
import type { BankTerms } from '@/data/bank-terms';
import { bankOf, COMPARED, money, orNone, RANKED, setUpFee, shortTerm, termsOf, type Lang } from '@/lib/bank-terms';
import { depositPct, incomeFor, longDate, PRICE_SOURCE, pricedPlaces, TERM_YEARS } from '@/lib/area-costs';
import { cashToClose, earlySettlementFee, emi, GOLDEN_VISA_FEES, ILLUSTRATIVE_RATE, REGISTER_MORTGAGE, STRESS_RATE, principalFromEmi, switchingCost, VALUATION_ALLOWANCE } from '@/lib/math';

export type FigureRow = { name: string; href?: string; cells: string[] };
export type FigureTable = { title: string; intro?: string; head: string[]; rows: FigureRow[]; note?: string };
export type FigureCard = { label: string; value: string; meta: string; rows: [string, string][] };
export type Figures = { card: FigureCard; tables: FigureTable[] };

export const DIRHAMS_PER_DOLLAR = 3.6725;
/** Arabic names for priced places whose community has no Arabic page of its own. */
const AR_PLACES: Record<string, string> = {
  'Dubai Studio City': 'مدينة دبي للاستوديوهات', 'Dubai Sports City': 'مدينة دبي الرياضية', Arjan: 'أرجان', 'Dubai Science Park': 'مجمع دبي للعلوم', 'Dubai Silicon Oasis': 'واحة دبي للسيليكون',
  'Motor City': 'موتور سيتي', JVT: 'مثلث قرية جميرا', 'Town Square': 'تاون سكوير دبي',
};

const to = (step: number) => (n: number) => Math.round(n / step) * step;
const r100 = to(100);
const r10 = to(10);

/** Share of the price a bank may lend: Central Bank limits, first home or a second mortgaged one. */
export const lendingLimit = (price: number, who: 'expat' | 'national' = 'expat', home: 'first' | 'second' = 'first') => {
  if (home === 'second') return who === 'national' ? 65 : 60;
  const first = 100 - depositPct(price);
  return who === 'national' ? first + 5 : first;
};

/** One purchase at a given share: deposit, costs, cash, payment. */
export function purchase(price: number, share: number) {
  const cash = cashToClose({ price, downPct: 100 - share });
  return { ...cash, monthly: emi(cash.loan, ILLUSTRATIVE_RATE, TERM_YEARS) };
}
/** Banks lend nationals up to eight times yearly income, and Ajman Bank and CBD start at AED 12,000 a month. */
const nationalIncome = (loan: number) => Math.max(12_000, Math.ceil(Math.max(emi(loan, STRESS_RATE, TERM_YEARS) * 2, loan / 96) / 100) * 100);

/** Ajman Bank's set-up fee falls with the size of the loan: 1%, 0.8% and 0.7%, never more than AED 100,000, plus VAT. */
export const feeOn = (t: BankTerms, loan: number) => (t.key === 'ajman' ? Math.min(loan * (loan > 10_000_000 ? 0.007 : loan > 5_000_000 ? 0.008 : 0.01), 100_000) * 1.05 : setUpFee(t, loan));

export function figures(slug: string, lang: Lang = 'en'): Figures {
  const ar = lang === 'ar';
  const l = (en: string, arabic: string) => (ar ? arabic : en);
  const m = (n: number) => money(n, lang);
  const million = (n: number) => l(`AED ${n / 1e6} million`, `${n / 1e6} مليون درهم`);
  const monthly = (n: number) => m(r10(n));
  const cash = (n: number) => m(r100(n));
  const bankName = (t: BankTerms) => (ar ? bankOf(t).ar : bankOf(t).name);
  const bankRow = (t: BankTerms, cells: string[]): FigureRow => ({ name: bankName(t), href: `${ar ? '/ar' : ''}/rates/${bankOf(t).slug}`, cells });
  const rules = (rows: [key: string, ...cells: string[]][]) => rows.map(([key, ...cells]) => bankRow(termsOf(key)!, cells));

  const COSTS = l(
    `Costs are the Land Department’s 4% and AED 580, mortgage registration, the trustee office, a valuation and a 2% agency fee with VAT. The bank’s set-up fee, often about 1% of the loan, is extra. Payments use a ${ILLUSTRATIVE_RATE}% example rate over ${TERM_YEARS} years.`,
    `تشمل الرسوم 4% و580 درهماً لدائرة الأراضي، وتسجيل الرهن، ومكتب أمين التسجيل، والتقييم، وعمولة الوسيط 2% مع الضريبة. رسوم الترتيب لدى البنك، وهي غالباً نحو 1% من التمويل، تُضاف إليها. الأقساط محسوبة على معدل مثال ${ILLUSTRATIVE_RATE}% لمدة ${TERM_YEARS} سنة.`,
  );
  const BANK_NOTE = l('From the banks’ own documents. Each bank’s page lists the source and its date. Terms change, so confirm before you apply.', 'من مستندات البنوك نفسها، وتذكر صفحة كل بنك المصدر وتاريخه. قد تتغير الشروط، فتأكد قبل التقديم.');
  const H = {
    price: l('Price of the home', 'سعر المسكن'),
    deposit: l('Deposit', 'الدفعة الأولى'),
    costs: l('Purchase costs', 'رسوم الشراء'),
    cash: l('Cash you need', 'النقد المطلوب'),
    monthly: l('Monthly payment', 'القسط الشهري'),
    income: l('Monthly income needed', 'الدخل الشهري المطلوب'),
    bank: l('Bank', 'البنك'),
  };
  const depositCell = (down: number, share: number) => `${m(Math.round(down))} (${100 - share}%)`;

  switch (slug) {
    case 'uae-residents': {
      const rows = [750_000, 1_000_000, 1_500_000, 2_000_000, 3_000_000, 5_000_000, 6_000_000].map((price) => {
        const share = lendingLimit(price);
        const p = purchase(price, share);
        return { name: m(price), cells: [depositCell(p.down, share), cash(p.fees), cash(p.total), monthly(p.monthly), m(incomeFor(p.loan))] };
      });
      const p = purchase(1_500_000, 80);
      const starts = COMPARED.filter((t) => t.income).sort((a, b) => a.income! - b.income!);
      return {
        card: {
          label: l('Cash to buy an AED 1.5 million home', 'النقد لشراء مسكن بسعر 1.5 مليون درهم'), value: cash(p.total), meta: l('20% deposit and purchase costs, first home', 'دفعة أولى 20% ورسوم الشراء، للمسكن الأول'),
          rows: [[H.deposit, m(p.down)], [H.monthly, monthly(p.monthly)], [H.income, m(incomeFor(p.loan))], [l('Longest term', 'أطول مدة'), l('25 years', '25 سنة')]],
        },
        tables: [
          { title: l('What you need at seven prices', 'ما تحتاجه عند سبعة أسعار'), intro: l('For an expat resident buying a first home. The deposit jumps from 20% to 30% above AED 5 million.', 'لمقيم وافد يشتري مسكنه الأول. ترتفع الدفعة الأولى من 20% إلى 30% فوق 5 ملايين درهم.'), head: [H.price, H.deposit, H.costs, H.cash, H.monthly, H.income], rows, note: COSTS },
          {
            title: l('The lowest salary each bank accepts', 'أقل راتب يقبله كل بنك'), intro: l('Lowest first. A salary above the minimum still has to carry the payment and your other debts.', 'من الأقل إلى الأعلى. حتى مع راتب فوق الحد، يجب أن يغطي القسط وبقية التزاماتك.'),
            head: [H.bank, l('Lowest monthly income', 'أقل دخل شهري'), l('Oldest age at the last payment', 'أقصى عمر عند آخر دفعة'), l('Pre-approval', 'الموافقة المبدئية')],
            rows: starts.map((t) => bankRow(t, [shortTerm(t, 'income', lang)!, orNone(shortTerm(t, 'age', lang), lang), orNone(shortTerm(t, 'approval', lang), lang)])), note: BANK_NOTE,
          },
        ],
      };
    }

    case 'uae-nationals': {
      const rows = [1_000_000, 2_000_000, 3_500_000, 5_000_000, 8_000_000].map((price) => {
        const [n, e] = [purchase(price, lendingLimit(price, 'national')), purchase(price, lendingLimit(price))];
        return { name: m(price), cells: [depositCell(n.down, lendingLimit(price, 'national')), cash(n.total), cash(e.total - n.total), monthly(n.monthly), m(nationalIncome(n.loan))] };
      });
      const [n, e] = [purchase(2_000_000, 85), purchase(2_000_000, 80)];
      return {
        card: {
          label: l('Cash to buy an AED 2 million home', 'النقد لشراء مسكن بسعر مليوني درهم'), value: cash(n.total), meta: l('15% deposit and purchase costs, first home', 'دفعة أولى 15% ورسوم الشراء، للمسكن الأول'),
          rows: [[l('Less than an expat needs', 'أقل مما يحتاجه الوافد بـ'), cash(e.total - n.total)], [H.monthly, monthly(n.monthly)], [l('Largest loan', 'أكبر تمويل'), l('8 years’ income', 'دخل 8 سنوات')], [l('Second home', 'المسكن الثاني'), l('Up to 65%', 'حتى 65%')]],
        },
        tables: [
          { title: l('What UAE nationals need, and how much less it is', 'ما يحتاجه المواطن، وكم يوفّر'), intro: l('A first home, with the largest loan the Central Bank allows. The fourth column is the cash you save against an expat buyer.', 'للمسكن الأول، بأعلى نسبة تمويل يسمح بها المصرف المركزي. يوضح العمود الرابع النقد الذي توفره مقارنة بالمشتري الوافد.'), head: [H.price, H.deposit, H.cash, l('Less than an expat', 'أقل من الوافد بـ'), H.monthly, H.income], rows, note: COSTS },
          {
            title: l('Bank rules written for UAE nationals', 'شروط خاصة بالمواطنين لدى البنوك'), head: [H.bank, l('For UAE nationals', 'للمواطنين'), l('For expats', 'للوافدين')],
            rows: rules(ar
              ? [['ajman', 'أقل دخل 12,000 درهم شهرياً، والسداد حتى سن 70', 'أقل دخل 15,000 درهم، وحتى سن 65'], ['adib', 'حتى 8 أضعاف الدخل السنوي، وحتى سن 70', 'حتى 7 أضعاف الدخل السنوي، وحتى سن 65 للموظف'], ['cbd', 'أراضٍ ومزارع، وحتى 25 مليون درهم إجمالاً', 'أراضٍ في دبي من مطورين محددين فقط'], ['cbi', 'حتى 8 أضعاف الدخل السنوي', 'حتى 7 أضعاف الدخل السنوي'], ['fab', 'أول دفعة بعد 90 يوماً', 'أول دفعة بعد 60 يوماً'], ['dib', 'خطة لبناء المسكن على أرضك', 'تمويل المساكن الجاهزة وعلى الخارطة']]
              : [['ajman', 'From AED 12,000 a month, repaid by 70', 'From AED 15,000 a month, repaid by 65'], ['adib', 'Up to 8 times yearly income, repaid by 70', 'Up to 7 times, repaid by 65 if employed'], ['cbd', 'Plots, land and farm houses; AED 25 million in all', 'Plots in Dubai from selected developers only'], ['cbi', 'Up to 8 times yearly income', 'Up to 7 times yearly income'], ['fab', 'First payment after 90 days', 'First payment after 60 days'], ['dib', 'A plan to build a home on your land', 'Finished and off-plan homes']]), note: BANK_NOTE,
          },
        ],
      };
    }

    case 'gcc-nationals': {
      const pegs: [string, string, string, number | null][] = [
        ['Saudi Arabia', 'السعودية', l('Riyal', 'ريال سعودي'), 3.75], ['Qatar', 'قطر', l('Riyal', 'ريال قطري'), 3.64], ['Bahrain', 'البحرين', l('Dinar', 'دينار بحريني'), 0.376], ['Oman', 'عُمان', l('Rial', 'ريال عُماني'), 0.3845], ['Kuwait', 'الكويت', l('Dinar', 'دينار كويتي'), null],
      ];
      const inDollars = (aed: number, per: number) => { const v = (aed / DIRHAMS_PER_DOLLAR) * per; return Math.round(v / (v > 100_000 ? 1000 : v > 10_000 ? 100 : 10)) * (v > 100_000 ? 1000 : v > 10_000 ? 100 : 10); };
      const code = ['SAR', 'QAR', 'BHD', 'OMR', 'KWD'];
      const [home, away] = [purchase(2_000_000, 80), purchase(2_000_000, 60)];
      const show = (n: number, i: number) => `${ar ? '' : `${code[i]} `}${inDollars(n, pegs[i][3]!).toLocaleString('en-US')}${ar ? ` ${pegs[i][2]}` : ''}`;
      return {
        card: {
          label: l('An AED 2 million home in Saudi riyals', 'مسكن بمليوني درهم بالريال السعودي'), value: show(2_000_000, 0), meta: l('Both currencies are fixed to the US dollar', 'العملتان مربوطتان بالدولار الأمريكي'),
          rows: [[l('Where you can own', 'مناطق التملك'), l('All of Dubai', 'كل دبي')], [l('Share if you live in the UAE', 'التمويل للمقيم في الإمارات'), l('Up to 80%', 'حتى 80%')], [l('Share if you live at home', 'التمويل للمقيم في بلده'), l('50% to 65%', 'من 50% إلى 65%')], [l('Longest term', 'أطول مدة'), l('25 years', '25 سنة')]],
        },
        tables: [
          {
            title: l('An AED 2 million home in your currency', 'مسكن بمليوني درهم بعملتك'), intro: l('The cash includes the deposit and the purchase costs. The first figure is for people who live in the UAE, the second for buyers who live at home and borrow 60%.', 'يشمل النقد الدفعة الأولى ورسوم الشراء. الرقم الأول للمقيم في الإمارات، والثاني للمقيم في بلده بتمويل 60%.'),
            head: [l('Country', 'الدولة'), H.price, l('Cash, living in the UAE', 'النقد للمقيم في الإمارات'), l('Cash, living at home', 'النقد للمقيم في بلده'), l('Payment at 60%', 'القسط عند تمويل 60%')],
            rows: pegs.map(([en, arabic, , per], i) => ({ name: l(en, arabic), cells: per === null ? [l('Moves with the market', 'يتغير مع السوق'), l('Ask your bank for the rate', 'اسأل بنكك عن السعر'), '—', '—'] : [show(2_000_000, i), show(home.total, i), show(away.total, i), show(away.monthly, i)] })),
            note: `${COSTS} ${l('Converted at the fixed official rates to the US dollar: 3.75 Saudi riyals, 3.64 Qatari riyals, 0.376 Bahraini dinars, 0.3845 Omani rials and 3.6725 dirhams.', 'التحويل بأسعار الربط الرسمية للدولار: 3.75 ريال سعودي، و3.64 ريال قطري، و0.376 دينار بحريني، و0.3845 ريال عُماني، و3.6725 درهم.')}`,
          },
          {
            title: l('Banks that name GCC nationals', 'بنوك تذكر مواطني دول الخليج'), head: [H.bank, l('What the bank says', 'ما يقوله البنك'), l('Where it lends', 'أين يموّل')],
            rows: rules(ar
              ? [['rakbank', 'المواطن الإماراتي أو الخليجي أو المقيم، بدخل من 15,000 درهم شهرياً', 'دبي وأبوظبي ورأس الخيمة'], ['al-hilal', 'مواطنو الإمارات ودول الخليج، والوافد المقيم بهوية إماراتية', 'غير معلن'], ['ajman', 'التمويل خارج مناطق التملك الحر متاح للمواطنين، وللخليجيين في مناطق محددة', 'حسب نوع سند الملكية']]
              : [['rakbank', 'UAE or GCC nationals and UAE residents earning from AED 15,000 a month', 'Dubai, Abu Dhabi and Ras Al Khaimah'], ['al-hilal', 'UAE nationals, GCC nationals, and expats with an Emirates ID and residency', 'Not published'], ['ajman', 'Homes outside the freehold areas: UAE nationals, and GCC nationals in specific areas', 'Depends on the title deed']]), note: BANK_NOTE,
          },
        ],
      };
    }

    case 'non-resident-dubai': {
      const abroad = RANKED.filter((t) => t.abroad?.ok).sort((a, b) => (b.abroad!.share ?? 0) - (a.abroad!.share ?? 0));
      const limits: Record<string, [string, string]> = {
        mashreq: [l('AED 15 million, 25 years', '15 مليون درهم، 25 سنة'), l('AED 15,000 a month, or an average balance of AED 25,000', '15,000 درهم شهرياً، أو متوسط رصيد 25,000 درهم')],
        hsbc: [l('25 years', '25 سنة'), l('AED 15,000 a month and a Premier or Private Bank account', '15,000 درهم شهرياً وحساب بريمير أو الخدمات الخاصة')],
        fab: [l('AED 10 million, 25 years', '10 ملايين درهم، 25 سنة'), l('Not published', 'غير معلن')],
        adib: [l('AED 30 million, repaid by age 65', '30 مليون درهم، حتى سن 65'), l('AED 15,000 a month, or a turnover of AED 3 million', '15,000 درهم شهرياً، أو إيرادات 3 ملايين درهم')],
        cbd: [l('AED 25 million, repaid by age 65', '25 مليون درهم، حتى سن 65'), l('Not published for buyers abroad', 'غير معلن لغير المقيمين')],
        adcb: [l('15 years, repaid by age 60', '15 سنة، حتى سن 60'), l('Not published', 'غير معلن')],
        dib: [l('25 years', '25 سنة'), l('Not published', 'غير معلن')],
        rakbank: [l('AED 13 million, 25 years', '13 مليون درهم، 25 سنة'), l('AED 15,000 a month', '15,000 درهم شهرياً')],
      };
      const fees: Record<string, string> = { fab: l('Free', 'مجاناً'), adcb: l('Free', 'مجاناً'), cbd: m(2100), mashreq: m(1050) };
      const p = purchase(1_500_000, 60);
      return {
        card: {
          label: l('Cash to buy an AED 1.5 million home', 'النقد لشراء مسكن بسعر 1.5 مليون درهم'), value: cash(p.total), meta: l('40% deposit and purchase costs', 'دفعة أولى 40% ورسوم الشراء'),
          rows: [[l('Banks that lend abroad', 'بنوك تموّل غير المقيمين'), String(abroad.length)], [l('Largest share', 'أعلى نسبة تمويل'), l('65% at Mashreq', '65% لدى المشرق')], [H.monthly, monthly(p.monthly)], [l('Residence visa', 'تأشيرة الإقامة'), l('Not needed', 'غير مطلوبة')]],
        },
        tables: [
          { title: l('The eight banks that lend to buyers abroad', 'ثمانية بنوك تموّل المشترين المقيمين في الخارج'), intro: l('Largest published share first. Where a bank does not publish its share, we ask before you pay any fee.', 'الأعلى نسبة أولاً. عندما لا يعلن البنك نسبته، نسأله قبل أن تدفع أي رسوم.'), head: [H.bank, l('Share of the price', 'النسبة من السعر'), l('Largest loan and longest term', 'أعلى تمويل وأطول مدة'), l('Income', 'الدخل'), l('Pre-approval', 'الموافقة المبدئية')],
            rows: abroad.map((t) => bankRow(t, [t.abroad!.share ? l(`Up to ${t.abroad!.share}%`, `حتى ${t.abroad!.share}%`) : orNone(null, lang), ...limits[t.key], fees[t.key] ?? orNone(shortTerm(t, 'approval', lang), lang)])), note: BANK_NOTE },
          { title: l('What an AED 1.5 million home costs from abroad', 'كم يكلفك مسكن بسعر 1.5 مليون درهم من الخارج'), intro: l('The more the bank lends, the less cash you bring and the higher the payment.', 'كلما زاد تمويل البنك قلّ النقد المطلوب وارتفع القسط.'), head: [l('The bank lends', 'نسبة التمويل'), H.deposit, H.costs, H.cash, H.monthly],
            rows: [65, 60, 50].map((share) => { const x = purchase(1_500_000, share); return { name: `${share}%`, cells: [m(x.down), cash(x.fees), cash(x.total), monthly(x.monthly)] }; }), note: COSTS },
        ],
      };
    }

    case 'self-employed': {
      const profit = 600_000;
      const rows = [100, 50, 25].map((share) => {
        const income = (profit * share) / 100 / 12;
        const loan = Math.min(principalFromEmi(income / 2, STRESS_RATE, TERM_YEARS), income * 84);
        return { name: `${share}%`, cells: [m(income), m(income / 2), m(to(10_000)(loan)), m(to(10_000)(loan / 0.8))] };
      });
      return {
        card: {
          label: l('Largest loan on AED 50,000 a month', 'أكبر تمويل لدخل 50,000 درهم شهرياً'), value: rows[0].cells[2], meta: l('with no other debts, over 25 years', 'دون التزامات أخرى، لمدة 25 سنة'),
          rows: [[l('Share of a first home', 'نسبة تمويل المسكن الأول'), l('Up to 80%', 'حتى 80%')], [l('Years in business', 'عمر النشاط'), l('2 to 3', 'من 2 إلى 3 سنوات')], [l('Company statements', 'كشوف حساب الشركة'), l('6 to 12 months', 'من 6 إلى 12 شهراً')], [l('Repaid by age', 'السداد حتى سن'), '70']],
        },
        tables: [
          {
            title: l('What seven banks ask from business owners', 'ما تطلبه سبعة بنوك من أصحاب الأعمال'), head: [H.bank, l('Income or turnover', 'الدخل أو الإيرادات'), l('Proof it asks for', 'المستندات المطلوبة')],
            rows: rules(ar
              ? [['cbd', 'دخل 20,000 درهم شهرياً', '3 سنوات في النشاط، وكشوف 12 شهراً للشركة والشخص، والرخصة وعقد التأسيس'], ['adib', 'إيرادات 3 ملايين درهم سنوياً', 'غير معلن'], ['cbi', 'إيرادات 5 ملايين درهم للتجارة والخدمات، ومليونان للمهن', 'غير معلن'], ['mashreq', 'دخل 15,000 درهم شهرياً', 'بيانات مالية مدققة لآخر سنتين وكشوف 6 أشهر'], ['rakbank', 'دخل 15,000 درهم شهرياً', 'برنامج خاص لمن لا يتقاضى راتباً شهرياً'], ['adcb', 'غير معلن', 'السداد حتى سن 70 وتمويل حتى 24 مليون درهم'], ['ajman', '25,000 درهم في نموذج أسئلة قديم', 'بيانات مالية مدققة وكشوف 6 أشهر']]
              : [['cbd', 'Income of AED 20,000 a month', '3 years in business, 12 months of company and personal statements, licence and company papers'], ['adib', 'Turnover of AED 3 million a year', 'Not published'], ['cbi', 'Turnover of AED 5 million, or 2 million for a professional practice', 'Not published'], ['mashreq', 'Income of AED 15,000 a month', 'Audited accounts for 2 years and 6 months of statements'], ['rakbank', 'Income of AED 15,000 a month', 'Has a programme for income that is not a monthly salary'], ['adcb', 'Not published', 'Lets you repay until 70 and lends up to AED 24 million'], ['ajman', 'AED 25,000 a month in an older question sheet', 'Audited accounts and 6 months of statements']]), note: BANK_NOTE,
          },
          { title: l('How your share of the company changes the loan', 'كيف تؤثر حصتك في الشركة على التمويل'), intro: l('A company that makes AED 600,000 a year after costs. This is one common way to count income; banks differ, and some use company bank credits.', 'شركة تحقق ربحاً صافياً قدره 600,000 درهم سنوياً. هذه إحدى الطرق الشائعة لاحتساب الدخل، وتختلف البنوك فيها.'),
            head: [l('You own', 'حصتك'), l('Income counted a month', 'الدخل المحتسب شهرياً'), l('Room for all debts', 'الحد لجميع الالتزامات'), l('Largest loan', 'أكبر تمويل'), l('Home price at 80%', 'سعر المسكن عند 80%')], rows,
            note: l(`Debts can take half your income. Banks test the payment at a higher rate; we used ${STRESS_RATE}% over ${TERM_YEARS} years and no other debts.`, `يمكن أن تصل الالتزامات إلى نصف الدخل. تختبر البنوك القسط على معدل أعلى، واستخدمنا ${STRESS_RATE}% لمدة ${TERM_YEARS} سنة دون التزامات أخرى.`) },
        ],
      };
    }

    case 'golden-visa-mortgage': {
      const PAID = 2_000_000;
      const exact = (x: number) => { const v = x.toLocaleString('en-US', { minimumFractionDigits: x % 1 ? 2 : 0 }); return ar ? `${v} درهم` : `AED ${v}`; };
      const f = GOLDEN_VISA_FEES;
      const fees: [string, string, number][] = [
        ['Medical examination', 'الفحص الطبي', f.medical], ['Emirates ID for 10 years', 'الهوية الإماراتية لمدة 10 سنوات', f.emiratesId], ['Residence permit', 'تثبيت الإقامة', f.residence], ['Dubai Land Department', 'دائرة الأراضي والأملاك', f.landDepartment], ['Administration', 'رسوم إدارية', f.administration],
      ];
      const total = fees.reduce((sum, [, , x]) => sum + x, 0);
      return {
        card: {
          label: l('Official fees for the 10-year visa', 'الرسوم الرسمية لإقامة 10 سنوات'), value: exact(total), meta: l('for the owner, from the Dubai Land Department', 'لمالك العقار، من دائرة الأراضي والأملاك'),
          rows: [[l('Price at purchase', 'سعر الشراء'), l('AED 2 million or more', 'مليونا درهم أو أكثر')], [l('Mortgage', 'الرهن'), l('Allowed, with a bank letter', 'مسموح مع خطاب من البنك')], [l('Time to decide', 'مدة الإنجاز'), l('7 to 10 working days', 'من 7 إلى 10 أيام عمل')], [l('Each family member', 'لكل فرد من العائلة'), exact(f.family)]],
        },
        tables: [
          { title: l('The loan that leaves AED 2 million paid', 'التمويل الذي يبقي مليوني درهم مدفوعة'), intro: l('The safe way to plan: you pay AED 2 million of the price yourself and borrow only the rest.', 'الطريقة الآمنة: تدفع مليوني درهم من السعر بنفسك وتموّل الباقي فقط.'), head: [H.price, l('You pay', 'تدفع أنت'), l('The bank lends', 'يموّل البنك'), l('Cash with costs', 'النقد مع الرسوم'), H.monthly],
            rows: [2_500_000, 3_000_000, 4_000_000, 5_000_000, 6_000_000].map((price) => { const x = purchase(price, ((price - PAID) / price) * 100); return { name: m(price), cells: [m(PAID), m(Math.round(x.loan)), cash(x.total), monthly(x.monthly)] }; }), note: COSTS },
          { title: l('What the Land Department charges', 'رسوم دائرة الأراضي والأملاك'), head: [l('Fee', 'الرسم'), l('Amount', 'المبلغ')], rows: [...fees.map(([en, arabic, x]) => ({ name: l(en, arabic), cells: [exact(x)] })), { name: l('Total for the owner', 'الإجمالي للمالك'), cells: [exact(total)] }],
            note: l(`Your husband or wife, children and parents pay ${exact(f.family)} each for 10 years, plus AED 100 for each person you sponsor. Opening the family file costs ${exact(f.familyFile)}. Listed on the Dubai Land Department’s website, last updated on 22 December 2026.`, `يدفع الزوج أو الزوجة والأبناء والوالدان ${exact(f.family)} لكل فرد لمدة 10 سنوات، إضافة إلى 100 درهم عن كل شخص تكفله. ويكلف فتح ملف العائلة ${exact(f.familyFile)}. وفق موقع دائرة الأراضي والأملاك المحدّث في 22 ديسمبر 2026.`) },
        ],
      };
    }

    case 'islamic-home-finance': {
      const p = purchase(1_500_000, 80);
      return {
        card: {
          label: l('Monthly payment on an AED 1.5 million home', 'القسط الشهري لمسكن بسعر 1.5 مليون درهم'), value: monthly(p.monthly), meta: l('80% finance, 25 years, 4.25% example profit rate', 'تمويل 80% لمدة 25 سنة بمعدل ربح مثال 4.25%'),
          rows: [[l('Expats, first home', 'الوافد، المسكن الأول'), l('Up to 80%', 'حتى 80%')], [l('UAE nationals', 'المواطن'), l('Up to 85%', 'حتى 85%')], [l('Lowest income', 'أقل دخل شهري'), l('AED 10,000 at ADIB', '10,000 درهم لدى أبوظبي الإسلامي')], [l('Free early payments', 'سداد مبكر دون رسوم'), l('30% a year at ADIB', '30% سنوياً لدى أبوظبي الإسلامي')]],
        },
        tables: [
          { title: l('The three contracts in plain words', 'العقود الثلاثة ببساطة'), head: [l('Contract', 'العقد'), l('How it works', 'كيف يعمل'), l('Used for', 'يُستخدم لـ'), l('Offered by', 'لدى')],
            rows: ar
              ? [{ name: 'الإجارة', cells: ['يشتري البنك المسكن ويؤجره لك، وتنتقل ملكيته إليك في النهاية', 'المساكن الجاهزة', 'دبي الإسلامي وأبوظبي الإسلامي وعجمان والهلال'] }, { name: 'الاستصناع والإجارة الموصوفة', cells: ['يموّل البنك البناء أولاً ثم يؤجر لك المسكن بعد اكتماله', 'المساكن قيد الإنشاء', 'دبي الإسلامي وأبوظبي الإسلامي وعجمان'] }, { name: 'المرابحة', cells: ['يشتري البنك ثم يبيعك بسعر أعلى معلوم تدفعه على أقساط', 'الشراء والتجهيز', 'دبي الإسلامي'] }]
              : [{ name: 'Ijara', cells: ['The bank buys the home and leases it to you. It becomes yours at the end', 'Finished homes', 'Dubai Islamic Bank, ADIB, Ajman Bank, Al Hilal'] }, { name: 'Istisna and Forward Ijara', cells: ['The bank pays for the building work, then leases the finished home to you', 'Homes under construction', 'Dubai Islamic Bank, ADIB, Ajman Bank'] }, { name: 'Murabaha', cells: ['The bank buys, then sells to you at a higher price you both know, paid in instalments', 'Purchases and fitting out', 'Dubai Islamic Bank'] }],
            note: l('From the banks’ key facts statements. Ask which contract you are signing, because it decides what happens if you sell or repay early.', 'من بيانات الحقائق الأساسية لدى البنوك. اسأل عن نوع العقد الذي توقّعه، فهو يحدد ما يحدث عند البيع أو السداد المبكر.') },
        ],
      };
    }

    case 'mortgage-buyout-refinance': {
      const years = 20;
      const from = ILLUSTRATIVE_RATE + 1;
      const rows = [500_000, 1_000_000, 1_500_000, 3_000_000].map((b) => {
        const cost = switchingCost(b);
        const save = emi(b, from, years) - emi(b, ILLUSTRATIVE_RATE, years);
        return { name: m(b), cells: [m(earlySettlementFee(b)), m(Math.round(REGISTER_MORTGAGE(b))), m(Math.round(cost)), monthly(save), l(`${Math.ceil(cost / save)} months`, `${Math.ceil(cost / save)} شهراً`)] };
      });
      return {
        card: {
          label: l('Cost to move an AED 1.5 million loan', 'تكلفة نقل تمويل بقيمة 1.5 مليون درهم'), value: m(Math.round(switchingCost(1_500_000))), meta: l('to a bank that charges no set-up fee', 'إلى بنك لا يفرض رسوم ترتيب'),
          rows: [[l('Saving with a rate 1 point lower', 'الوفر بمعدل أقل بنقطة'), l(`${rows[2].cells[3]} a month`, `${rows[2].cells[3]} شهرياً`)], [l('Paid back after', 'تُسترد التكلفة بعد'), rows[2].cells[4]], [l('Banks with no set-up fee', 'بنوك دون رسوم ترتيب'), '6'], [l('Old bank’s fee, at most', 'رسوم البنك الحالي كحد أقصى'), m(10_500)]],
        },
        tables: [
          { title: l('What a switch costs, and when it has paid for itself', 'تكلفة النقل، ومتى تستردها'), intro: l(`${years} years left, moving from ${from}% to ${ILLUSTRATIVE_RATE}%. Both rates are examples.`, `مدة متبقية ${years} سنة، والانتقال من ${from}% إلى ${ILLUSTRATIVE_RATE}%. المعدلان مثالان فقط.`), head: [l('You still owe', 'المتبقي عليك'), l('Old bank’s fee', 'رسوم البنك الحالي'), l('New registration', 'التسجيل الجديد'), l('Total cost', 'التكلفة الإجمالية'), l('Saved each month', 'الوفر الشهري'), l('Paid back in', 'الاسترداد خلال')], rows,
            note: l(`The total includes AED ${VALUATION_ALLOWANCE.toLocaleString('en-US')} for a valuation. Registration is 0.25% of the loan, AED 290 of small fees and the trustee office at AED 4,200 with VAT. A bank with a set-up fee adds up to 1.05% of the loan.`, `يشمل الإجمالي ${VALUATION_ALLOWANCE.toLocaleString('en-US')} درهماً للتقييم. التسجيل 0.25% من التمويل و290 درهماً رسوماً صغيرة و4,200 درهم لمكتب أمين التسجيل مع الضريبة. البنك الذي يفرض رسوم ترتيب يضيف حتى 1.05% من التمويل.`) },
          { title: l('What each bank charges to take over your mortgage', 'ما يتقاضاه كل بنك لنقل تمويلك إليه'), head: [H.bank, l('Set-up fee for a moved loan', 'رسوم الترتيب للتمويل المنقول'), l('Good to know', 'معلومة مفيدة')],
            rows: rules(ar
              ? [['fab', 'لا شيء', 'أول دفعة بعد 180 يوماً للمواطن، و90 إلى 120 يوماً للوافد'], ['cbd', 'لا شيء', '1% مع الضريبة على أي مبلغ إضافي'], ['cbi', 'لا شيء', 'سداد مبكر حتى 40% سنوياً دون رسوم'], ['ajman', 'لا شيء', 'بنك إسلامي'], ['al-hilal', 'لا شيء', 'بنك إسلامي'], ['arab-bank', 'لا شيء', 'السداد الإضافي يخضع لرسوم 1%'], ['hsbc', '2,625 درهماً', 'سداد مبكر حتى 25% سنوياً دون رسوم']]
              : [['fab', 'Nothing', 'First payment after 180 days for nationals, 90 to 120 for expats'], ['cbd', 'Nothing', '1% plus VAT on any extra cash you take'], ['cbi', 'Nothing', 'Repay up to 40% a year early for free'], ['ajman', 'Nothing', 'Islamic finance'], ['al-hilal', 'Nothing', 'Islamic finance'], ['arab-bank', 'Nothing', 'Charges 1% on extra payments'], ['hsbc', 'AED 2,625', 'Repay up to 25% a year early for free']]), note: BANK_NOTE },
        ],
      };
    }

    case 'equity-release': {
      const value = 2_000_000;
      const room = (share: number, owed: number) => { const x = (value * share) / 100 - owed; return x > 0 ? m(x) : l('Nothing', 'لا شيء'); };
      return {
        card: {
          label: l('Most you could borrow on an AED 2 million home', 'أعلى تمويل على مسكن بقيمة مليوني درهم'), value: m(1_600_000), meta: l('80%, for an expat with no mortgage on it', '80% لوافد دون رهن على المسكن'),
          rows: [[l('If you still owe AED 800,000', 'إذا كان المتبقي 800,000 درهم'), room(80, 800_000)], [l('If it counts as a second home', 'إذا عُدّ مسكناً ثانياً'), l('Up to 60%', 'حتى 60%')], [l('Smallest top-up', 'أقل مبلغ إضافي'), l('AED 50,000 at HSBC', '50,000 درهم لدى HSBC')], [l('Longest term', 'أطول مدة'), l('25 years', '25 سنة')]],
        },
        tables: [
          { title: l('How much cash an AED 2 million home could release', 'كم يمكن أن يوفر مسكن بقيمة مليوني درهم'), intro: l('The Central Bank’s limit less what you owe. A bank can offer less, and your income has to carry the payment.', 'سقف المصرف المركزي ناقصاً المتبقي عليك. قد يعرض البنك أقل، ويجب أن يغطي دخلك القسط.'), head: [l('You still owe', 'المتبقي عليك'), l('Expat, first home (80%)', 'وافد، مسكن أول (80%)'), l('UAE national, first home (85%)', 'مواطن، مسكن أول (85%)'), l('Expat, second home (60%)', 'وافد، مسكن ثانٍ (60%)')],
            rows: [0, 400_000, 800_000, 1_200_000].map((owed) => ({ name: owed ? m(owed) : l('Nothing', 'لا شيء'), cells: [room(80, owed), room(85, owed), room(60, owed)] })) },
          { title: l('Banks that lend against a home you own', 'بنوك تموّل بضمان مسكن تملكه'), head: [H.bank, l('What it offers', 'ما يقدمه'), l('Fee on the new cash', 'الرسوم على المبلغ الجديد')],
            rows: rules(ar
              ? [['hsbc', 'تحرير السيولة وزيادة التمويل القائم من 50,000 درهم', 'حتى 1.05%'], ['cbd', 'إعادة تمويل مسكن جاهز، أو سيولة عند نقل التمويل', '1.05%'], ['mashreq', 'إعادة تمويل للمقيمين والمواطنين', '1.05% من الزيادة'], ['adib', 'تمويل بضمان العقار لشراء مسكن آخر أو البناء أو الترميم', 'دفعة إيجار مقدمة حتى 2%'], ['dib', 'برنامج يشمل المقيمين في الخارج، للترميم أو شراء مسكن آخر', 'غير معلن'], ['fab', 'زيادة التمويل القائم', '1.05%، بحد أدنى 5,250 درهماً'], ['nbf', 'زيادة التمويل القائم', '1%، بحد أدنى 500 درهم، مع الضريبة']]
              : [['hsbc', 'Equity release, and top-ups from AED 50,000', 'Up to 1.05%'], ['cbd', 'Refinances a finished home, or gives cash when you move your loan', '1.05%'], ['mashreq', 'Refinancing for residents and UAE nationals', '1.05% of the increase'], ['adib', 'Finance against your home to buy another, build or renovate', 'Advance rent of up to 2%'], ['dib', 'A plan open to owners abroad, to renovate or buy another home', 'Not published'], ['fab', 'Top-up of an existing loan', '1.05%, at least AED 5,250'], ['nbf', 'Top-up of an existing loan', '1%, at least AED 500, plus VAT']]), note: BANK_NOTE },
        ],
      };
    }

    case 'second-home-investment': {
      const rows = [1_000_000, 1_500_000, 2_000_000, 3_000_000].map((price) => {
        const [first, second, national] = [purchase(price, 80), purchase(price, 60), purchase(price, 65)];
        return { name: m(price), cells: [cash(first.total), cash(second.total), cash(national.total), monthly(second.monthly)] };
      });
      const lets = pricedPlaces().filter((x) => x.place.rent).map(({ community, place }) => ({ community, place, rent: place.rent! / 12, pay: purchase(place.price, 60).monthly }));
      const covered = lets.filter((x) => x.rent >= x.pay).length;
      const p = purchase(1_500_000, 60);
      return {
        card: {
          label: l('Cash for a second home at AED 1.5 million', 'النقد لمسكن ثانٍ بسعر 1.5 مليون درهم'), value: cash(p.total), meta: l('40% deposit and purchase costs, for an expat', 'دفعة أولى 40% ورسوم الشراء، للوافد'),
          rows: [[l('Same home as a first purchase', 'المسكن نفسه كمسكن أول'), cash(purchase(1_500_000, 80).total)], [l('Expats borrow', 'تمويل الوافد'), l('Up to 60%', 'حتى 60%')], [l('UAE nationals borrow', 'تمويل المواطن'), l('Up to 65%', 'حتى 65%')], [H.monthly, monthly(p.monthly)]],
        },
        tables: [
          { title: l('A second home needs much more cash', 'المسكن الثاني يحتاج نقداً أكثر بكثير'), head: [H.price, l('First home, expat', 'مسكن أول، وافد'), l('Second home, expat', 'مسكن ثانٍ، وافد'), l('Second home, UAE national', 'مسكن ثانٍ، مواطن'), l('Payment at 60%', 'القسط عند تمويل 60%')], rows, note: COSTS },
          { title: l('Does the rent cover the payment?', 'هل يغطي الإيجار القسط؟'), intro: l(`Typical apartments with a 60% loan. The rent is higher than the payment in ${covered === lets.length ? `all ${lets.length}` : `${covered} of ${lets.length}`} places, but service charges, repairs and empty weeks still come out of the difference.`, `شقق نموذجية بتمويل 60%. يزيد الإيجار على القسط في ${covered === lets.length ? `كل المناطق وعددها ${lets.length}` : `${covered} من ${lets.length} منطقة`}، لكن رسوم الخدمات والصيانة وفترات الشغور تُخصم من الفرق.`), head: [l('Place', 'المنطقة'), l('Typical price', 'السعر المعتاد'), l('Typical rent a month', 'الإيجار الشهري المعتاد'), H.monthly, l('Rent less payment', 'الإيجار ناقص القسط')],
            rows: lets.map(({ community, place, rent, pay }) => ({ name: ar ? AR_PLACES[place.label] ?? community.ar ?? place.label : place.label, href: !ar ? `/areas/${community.emirate}/${community.slug}` : AR_COMMUNITIES.includes(community.slug) ? `/ar/areas/${community.emirate}/${community.slug}` : undefined, cells: [m(place.price), monthly(rent), monthly(pay), (rent >= pay ? '+' : '−') + m(Math.abs(r10(rent) - r10(pay)))] })),
            note: l(`Median apartment prices and new leases registered with the Dubai Land Department, from ${PRICE_SOURCE.name}, to ${longDate(PRICE_SOURCE.through)}. The homes sold and the homes let are not the same ones, so treat this as a first look.`, `متوسط أسعار الشقق وعقود الإيجار الجديدة المسجلة لدى دائرة الأراضي والأملاك حتى ${longDate(PRICE_SOURCE.through, 'ar')}، من موقع dubairealestatedata.com. المساكن المباعة ليست هي المؤجرة نفسها، فاعتبرها نظرة أولى.`) },
        ],
      };
    }

    case 'land-plot-construction': {
      const land = purchase(2_000_000, 70);
      return {
        card: {
          label: 'Cash for an AED 2 million residential plot', value: cash(land.total), meta: '30% deposit and purchase costs, for an expat at Ajman Bank’s share',
          rows: [['UAE nationals borrow', 'Up to 75%'], ['Expats borrow', 'Up to 70%'], ['Largest loan for land', 'AED 8 million'], ['Pre-approval for land', 'AED 5,250']],
        },
        tables: [
          { title: 'Who lends on plots and building work', head: [H.bank, 'Buying a plot', 'Building a home', 'Who can apply'],
            rows: rules([
              ['adib', 'Yes, with its plot finance', 'Yes, on vacant land, and renovation', 'Nationals can build on gifted land too'],
              ['cbd', 'Yes, and farm houses', 'Not published', 'Nationals; expats on plots in Dubai from selected developers'],
              ['dib', 'Not published', 'Yes, self-construction', 'Has a construction plan for nationals'],
              ['ajman', 'Yes, residential and commercial', 'Yes, up to AED 8 million', 'Nationals and expats who live in the UAE'],
              ['adcb', 'Not published', 'Yes, a construction loan', 'Works with the national housing programmes'],
            ]), note: BANK_NOTE },
          { title: 'Ajman Bank’s terms for land', intro: 'The only bank in our list that puts numbers on land. They come from an older question sheet on its website, so confirm them before you make an offer.', head: ['', 'UAE nationals', 'Expats living in the UAE'],
            rows: [
              { name: 'Share of a residential plot', cells: ['Up to 75%', 'Up to 70%'] },
              { name: 'Share of a commercial plot', cells: ['Up to 65%', 'Up to 60%'] },
              { name: 'Lowest income, employed', cells: ['AED 30,000 a month', 'AED 40,000 a month'] },
              { name: 'Lowest income, business owner', cells: ['AED 60,000 a month', 'AED 60,000 a month'] },
              { name: 'Longest term, residential', cells: ['20 years', '15 years, or 12 for business owners'] },
              { name: 'How many plots', cells: ['One, or two if you earn over AED 50,000', 'One, or two if you earn over AED 50,000'] },
            ] },
        ],
      };
    }

    case 'under-construction-off-plan': {
      const price = 1_500_000;
      const reg = price * 0.04;
      const half = price / 2;
      const last = REGISTER_MORTGAGE(half) + VALUATION_ALLOWANCE + 580;
      const pay = emi(half, ILLUSTRATIVE_RATE, TERM_YEARS);
      return {
        card: {
          label: l('Your own money on an AED 1.5 million home', 'أموالك الخاصة في مسكن بسعر 1.5 مليون درهم'), value: m(half + reg), meta: l('half the price and the 4% registration, before the bank pays', 'نصف السعر ورسوم التسجيل 4%، قبل أن يدفع البنك'),
          rows: [[l('While it is being built', 'أثناء البناء'), l('Up to 50%', 'حتى 50%')], [l('At handover, expats', 'عند التسليم، الوافد'), l('Up to 80%', 'حتى 80%')], [l('At handover, nationals', 'عند التسليم، المواطن'), l('Up to 85%', 'حتى 85%')], [l('Payment on the other half', 'القسط على النصف الآخر'), l(`${monthly(pay)} a month`, `${monthly(pay)} شهرياً`)]],
        },
        tables: [
          { title: l('What ten banks say about off-plan homes', 'ما تقوله عشرة بنوك عن العقارات على الخارطة'), head: [H.bank, l('Share while it is built', 'النسبة أثناء البناء'), l('Its rule', 'شرط البنك')],
            rows: rules(ar
              ? [['dib', 'حتى 50%', 'مشروع معتمد منجز بنسبة 35% على الأقل، بعد دفعك نصف السعر'], ['mashreq', 'حتى 50%', 'إنجاز 35% على الأقل، ولا يشمل الشراء من مشترٍ آخر'], ['adcb', 'حتى 50%', 'من كبار المطورين، والموافقة 12 شهراً قابلة للتجديد'], ['ajman', 'حتى 50%', 'حتى 8 ملايين درهم في المشاريع المعتمدة'], ['adib', 'غير معلن', 'يموّل أيضاً الدفعة الأخيرة للمطور'], ['cbd', 'غير معلن', 'يموّل العقارات قيد الإنشاء'], ['rakbank', 'غير معلن', 'مشاريع دبي فقط'], ['nbf', 'غير معلن', 'مشاريع مختارة'], ['hsbc', 'الدفعة الأخيرة فقط', 'لا يموّل الدفعات السابقة'], ['cbi', 'لا يموّل', 'يجب أن يكون المسكن مكتملاً']]
              : [['dib', 'Up to 50%', 'Approved project, at least 35% built, after you have paid half the price'], ['mashreq', 'Up to 50%', 'At least 35% built. Not for a home bought from another buyer'], ['adcb', 'Up to 50%', 'Leading developers. The approval lasts 12 months and can be renewed'], ['ajman', 'Up to 50%', 'Up to AED 8 million, in projects it has approved'], ['adib', 'Not published', 'Also finances the last payment to the developer'], ['cbd', 'Not published', 'Lends on homes under construction'], ['rakbank', 'Not published', 'Projects in Dubai only'], ['nbf', 'Not published', 'Selected projects'], ['hsbc', 'Last payment only', 'You pay the earlier ones yourself'], ['cbi', 'Does not lend', 'The home must be complete']]), note: BANK_NOTE },
          { title: l('An AED 1.5 million home with half left at handover', 'مسكن بسعر 1.5 مليون درهم يبقى نصفه عند التسليم'), intro: l('A common plan: you pay the developer half while it is built, and a mortgage pays the rest.', 'خطة شائعة: تدفع للمطور النصف أثناء البناء، ويدفع التمويل الباقي.'), head: [l('When', 'متى'), l('What you pay', 'ما تدفعه'), l('Amount', 'المبلغ')],
            rows: [{ name: l('At booking', 'عند الحجز'), cells: [l('4% registration at the Land Department', 'رسوم تسجيل 4% لدى دائرة الأراضي'), m(reg)] }, { name: l('While it is built', 'أثناء البناء'), cells: [l('Half the price, in stages, to the developer', 'نصف السعر للمطور على مراحل'), m(half)] }, { name: l('At handover', 'عند التسليم'), cells: [l('Title deed, mortgage registration, trustee office and valuation', 'سند الملكية وتسجيل الرهن وأمين التسجيل والتقييم'), m(Math.round(last))] }, { name: l('Every month after', 'كل شهر بعد ذلك'), cells: [l(`Mortgage on the other half, ${ILLUSTRATIVE_RATE}% example rate, ${TERM_YEARS} years`, `قسط النصف الآخر بمعدل مثال ${ILLUSTRATIVE_RATE}% لمدة ${TERM_YEARS} سنة`), monthly(pay)] }],
            note: l('The developer can add its own registration and handover charges. They are in the sale agreement.', 'قد يضيف المطور رسوم تسجيل وتسليم خاصة به، وتجدها في عقد البيع.') },
        ],
      };
    }

    case 'mega-loans-luxury-villas': {
      const loan = 7_000_000;
      const max = (t: BankTerms) => t.loanMax ?? 0;
      const large = COMPARED.filter((t) => max(t) >= 13_000_000).sort((a, b) => max(b) - max(a));
      const p = purchase(10_000_000, 70);
      return {
        card: {
          label: 'Cash to buy an AED 10 million home', value: cash(p.total), meta: '30% deposit and purchase costs, expat, first home',
          rows: [['Monthly payment', monthly(p.monthly)], ['Loan', million(7_000_000)], ['Same home, UAE national', cash(purchase(10_000_000, 75).total)], ['Largest loan in our table', 'AED 30 million, ADIB']],
        },
        tables: [
          { title: 'What a large home takes', intro: 'For an expat resident buying a first home with a 70% loan.', head: [H.price, H.deposit, H.costs, H.cash, H.monthly, H.income],
            rows: [6_000_000, 10_000_000, 15_000_000, 25_000_000].map((price) => { const x = purchase(price, 70); return { name: million(price), cells: [m(x.down), cash(x.fees), cash(x.total), monthly(x.monthly), m(incomeFor(x.loan))] }; }), note: COSTS },
          { title: 'Largest loan, and the fee on AED 7 million', intro: 'Largest loan first. The fee includes VAT.', head: [H.bank, 'Largest loan', 'Set-up fee on AED 7 million', 'Good to know'],
            rows: large.map((t) => {
              const fee = feeOn(t, loan);
              const notes: Record<string, string> = { adib: 'An advance rental payment, not a set-up fee. A higher profit rate above AED 10 million', cbd: 'AED 15 million on one home for UAE nationals', adcb: 'The fee never goes above this', fab: 'AED 10 million if you live abroad', nbf: 'No upper limit on the fee', cbi: 'Its website mentions lower limits, so get it in writing', ajman: 'The percentage falls as the loan grows', mashreq: 'Homes in Dubai and Abu Dhabi', rakbank: '30% deposit from AED 5 million' };
              return bankRow(t, [million(max(t)), fee === null ? orNone(null) : `${t.fee?.upTo ? 'Up to ' : ''}${m(fee)}`, notes[t.key] ?? '']);
            }), note: BANK_NOTE },
        ],
      };
    }

    case 'portfolio-consolidation': {
      const rows = ([[1, 2_400_000], [2, 1_200_000], [3, 800_000], [4, 600_000]] as const).map(([n, b]) => ({ name: n === 1 ? `One loan of ${m(b)}` : `${['', '', 'Two', 'Three', 'Four'][n]} loans of ${m(b)}`, cells: [m(Math.round(earlySettlementFee(b) * n)), m(Math.round(REGISTER_MORTGAGE(b) * n)), m(VALUATION_ALLOWANCE * n), m(Math.round(switchingCost(b) * n))] }));
      const years = 15;
      const gap = [0.25, 0.5, 1].map((d) => { const save = emi(800_000, ILLUSTRATIVE_RATE + d, years) - emi(800_000, ILLUSTRATIVE_RATE, years); return { name: `${d} point${d === 1 ? '' : 's'} lower`, cells: [monthly(save), m(Math.round(switchingCost(800_000))), `${Math.ceil(switchingCost(800_000) / save)} months`] }; });
      return {
        card: {
          label: 'Cost to move three loans of AED 800,000', value: rows[2].cells[3], meta: 'to banks that charge no set-up fee',
          rows: [['One loan of the same total', rows[0].cells[3]], ['Exit fee per loan, at most', m(10_500)], ['Trustee office, per home', m(4_200)], ['Valuation, per home', m(VALUATION_ALLOWANCE)]],
        },
        tables: [
          { title: 'The same debt costs more to move in pieces', intro: 'AED 2.4 million of mortgages, split across one to four homes.', head: ['Your loans', 'Exit fees', 'New registration', 'Valuations', 'Total'], rows, note: 'Exit fees are 1% of each loan, up to AED 10,000, plus VAT. Registration is 0.25% of each loan, AED 290 of small fees and AED 4,200 at the trustee office. A bank with a set-up fee adds up to 1.05%.' },
          { title: 'How much lower the rate has to be', intro: `One loan of AED 800,000 with ${years} years left.`, head: ['New rate', 'Saved each month', 'Cost to move it', 'Paid back in'], rows: gap, note: `Compared with a new example rate of ${ILLUSTRATIVE_RATE}%. If you plan to sell before the last column, leave the loan where it is.` },
        ],
      };
    }
  }
  throw new Error(`No figures for ${slug}`);
}

/** The banks quoted on a page, for its list of documents. */
export const quotedBanks = (slug: string) => {
  const hrefs = figures(slug).tables.flatMap((t) => t.rows.flatMap((r) => r.href ?? []));
  return COMPARED.filter((t) => hrefs.includes(`/rates/${bankOf(t).slug}`));
};
export const relatedTo = (slug: string) => PRODUCTS.find((p) => p.slug === slug)!.related.map((s) => PRODUCTS.find((p) => p.slug === s)!);
