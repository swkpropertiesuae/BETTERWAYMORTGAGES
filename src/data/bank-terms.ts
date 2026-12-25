// What each bank publishes about its home loans, read from the bank's own documents. No interest or profit rates here:
// the site does not publish them. A figure stays out unless the bank's own document or page states it, and every fee is
// shown with 5% VAT. To refresh a bank: open its sources, change the figures and the document date, move CHECKED.

export const CHECKED = '2026-12-25';

type Both = { en: string; ar: string };
export type Source = { name: string; url: string; /** month of the document, YYYY-MM */ dated?: string };
export type BankTerms = {
  key: string;
  /** Two sentences for the top of the page. */
  summary: string;
  /** Lowest monthly income the bank publishes, AED. */
  income?: number;
  incomeText?: Both;
  loanMin?: number;
  loanMax?: number;
  years: number;
  /** Oldest age when the last payment falls due. */
  age?: Both;
  /** Buyers living outside the UAE; share is the most the bank lends, % of the price. */
  abroad?: { ok: boolean; share?: number };
  offPlan?: { ok: boolean; share?: number; text?: Both };
  /** Set-up fee, % of the loan with VAT. */
  fee?: { pct: number; upTo?: boolean; min?: number; max?: number };
  /** Where the bank gives limits but no percentage. */
  feeText?: Both;
  valuation?: number;
  approval?: Both;
  /** Share of the loan that can be paid back early each year without a charge. 0 = always charged. */
  extra?: number;
  /** Does the bank require the borrower's salary to be paid into it? */
  salary?: 'no' | 'yes' | 'may';
  /** Can the borrower bring life cover from another insurer? */
  ownCover?: boolean;
  /** How long the rate can be fixed, in years, and what it follows afterwards. */
  fixed?: string;
  follows?: string;
  lowest?: boolean;
  /** Full answers, one per question on the page. */
  who: string;
  abroadNote: string;
  offPlanNote: string;
  cost: string;
  early: string;
  cover?: string;
  /** What stands out about this bank. */
  notes: [title: string, text: string][];
  sources: Source[];
  /** The bank this one is a brand of. */
  partOf?: string;
  /** Shown on its own page only, not beside the others: the page may describe homes outside the UAE. */
  apart?: boolean;
};

const EARLY = 'Paying the whole loan off early costs 1% of what is left, never more than AED 10,000, plus VAT. That is also the Central Bank’s limit.';

const RAKBANK: BankTerms = {
  key: 'rakbank',
  summary:
    'RAKBANK lends up to AED 13 million on homes in Dubai, Abu Dhabi and Ras Al Khaimah to people earning AED 15,000 a month or more. It is one of the few banks to publish the credit score it asks for: 541 or higher.',
  income: 15_000,
  loanMax: 13_000_000,
  years: 25,
  abroad: { ok: true },
  offPlan: { ok: true, text: { en: 'Yes, in Dubai', ar: 'نعم، في دبي' } },
  fee: { pct: 1.05 },
  valuation: 3_150,
  approval: { en: 'AED 5,250, waived until 31 December 2026', ar: '5,250 درهم، معفاة حتى 31 ديسمبر 2026' },
  extra: 0,
  salary: 'yes',
  fixed: '3 years in its example',
  follows: '3-month EIBOR',
  lowest: true,
  who: 'You need to be at least 21, earn AED 15,000 a month or more and have an Al Etihad Credit Bureau score of 541 or higher. Your salary, if you have one, goes to a RAKBANK account until the loan is repaid. The home must be in Dubai, Abu Dhabi or Ras Al Khaimah.',
  abroadNote: 'Yes. RAKBANK has a non-resident loan for employees, business owners and people on other income. It does not publish how much of the price it lends to buyers abroad.',
  offPlanNote: 'Yes, for projects in Dubai only.',
  cost: 'The set-up fee is 1.05% of the loan with VAT, and the valuation is AED 3,150. Approval in principle is free until 31 December 2026 under an offer; the bank’s fee guide lists AED 5,250 for it, not refundable.',
  early: `${EARLY} RAKBANK charges the same 1% on extra payments, so there is no free allowance.`,
  notes: [
    ['A published credit score', 'Ask for your Al Etihad Credit Bureau report before you apply. Below 541, this bank is not the place to start.'],
    ['Income that is not a salary', 'Its alternate income programme is for people whose income does not come as a monthly salary. Approval in principle costs AED 787.50 there.'],
    ['14 business days', 'RAKBANK says it processes the loan within 14 business days once you have signed.'],
    ['30% down from AED 5 million', 'The deposit is at least 20% for homes below AED 5 million and at least 30% from AED 5 million.'],
  ],
  sources: [
    { name: 'RAKBANK home loan key facts statement', url: 'https://www.rakbank.ae/globalassets/rakbank/all-pdfs/001---key-fact-statements/bilingual/kfs033-term-loan-mortgage-loan1.pdf', dated: '2026-10' },
    { name: 'RAKBANK mortgage service and price guide', url: 'https://www.rakbank.ae/globalassets/rakbank/all-pdfs/001---service-and-price-guides/bilingual/017-sp-vat-homemortgage.pdf' },
    { name: 'RAKBANK home loan page', url: 'https://www.rakbank.ae/en/loans/home-loans/home-loan' },
  ],
};

export const BANK_TERMS: BankTerms[] = [
  {
    key: 'hsbc',
    summary:
      'HSBC lends from AED 350,000, over 5 to 25 years, to people earning AED 15,000 a month or more. Buyers living abroad can borrow up to 60% of the price if they hold, or qualify for, a Premier or Private Bank account.',
    income: 15_000,
    loanMin: 350_000,
    years: 25,
    age: { en: '70, or 65 if employed', ar: '70 سنة، أو 65 للموظفين' },
    abroad: { ok: true, share: 60 },
    offPlan: { ok: true, text: { en: 'The last payment only', ar: 'الدفعة الأخيرة فقط' } },
    fee: { pct: 1.05, upTo: true, min: 5_250 },
    valuation: 2_625,
    extra: 25,
    ownCover: false,
    fixed: '1, 2, 3 or 5 years',
    follows: '3-month EIBOR',
    who: 'You need to be between 18 and 70, or up to 65 if you are employed, and earn at least AED 15,000 a month. The smallest loan is AED 350,000.',
    abroadNote: 'Yes, up to 60% of the property’s value. You must already be an HSBC Premier or Private Bank customer, or qualify to become one, because the repayments come from that account.',
    offPlanNote: 'HSBC lists finance for the last payment to the developer, not for the earlier ones. You need another way to pay until handover.',
    cost: 'The set-up fee is up to 1.05% of the loan with VAT, and at least AED 5,250. Premier and Private Bank customers pay 0.525%, with the same minimum. The valuation is AED 2,625, and moving a loan from another bank costs AED 2,625.',
    early: `${EARLY} You can pay back up to 25% of the balance each year without a charge, in payments of AED 25,000 or more.`,
    cover: 'You need life and property insurance from one of HSBC’s approved insurers before the money is paid out.',
    notes: [
      ['Half the fee for Premier customers', 'On an AED 1.5 million loan the set-up fee falls from AED 15,750 to AED 7,875. Ask whether your salary or savings qualify you for Premier first.'],
      ['Three security cheques', 'HSBC asks for three dated cheques that together cover 120% of the loan.'],
      ['Room to pay back faster', 'A quarter of the balance can go back every year without a charge, which suits people paid in yearly bonuses.'],
    ],
    sources: [
      { name: 'HSBC home loan key facts statement', url: 'https://www.hsbc.ae/content/dam/hsbc/ae/docs/en/loans/kfs-home-loans.pdf', dated: '2026-11' },
      { name: 'HSBC mortgage fees page', url: 'https://www.hsbc.ae/mortgages/rates/' },
      { name: 'HSBC non-resident mortgage page', url: 'https://www.hsbc.ae/mortgages/non-resident/' },
    ],
  },
  {
    key: 'adib',
    summary:
      'ADIB starts at AED 10,000 a month if your salary moves to the bank and AED 15,000 if it does not. It finances up to AED 30 million, more than any other bank in our table, and accepts buyers who live abroad.',
    income: 10_000,
    incomeText: { en: 'AED 10,000 with salary transfer, 15,000 without', ar: '10,000 درهم مع تحويل الراتب، و15,000 دونه' },
    loanMax: 30_000_000,
    years: 25,
    age: { en: '70 for nationals and the self-employed, otherwise 65', ar: '70 سنة للمواطنين وأصحاب الأعمال، و65 لغيرهم' },
    abroad: { ok: true },
    offPlan: { ok: true },
    fee: { pct: 2.1, upTo: true, min: 5_250, max: 31_500 },
    valuation: 2_625,
    extra: 30,
    salary: 'no',
    ownCover: true,
    follows: '1-month EIBOR',
    lowest: true,
    who: 'Employees need AED 10,000 a month with their salary paid into ADIB, or AED 15,000 without. Business owners need a yearly turnover of AED 3 million. ADIB finances up to eight times yearly income for UAE nationals and seven times for expats.',
    abroadNote: 'Yes, from AED 15,000 a month, with the finance repaid by age 65. ADIB says buyers abroad pay a higher profit rate and a higher advance rental payment than residents.',
    offPlanNote: 'Yes. ADIB finances homes under construction, a home you build on your own land, and the last payment to the developer at handover.',
    cost: 'Instead of a set-up fee ADIB takes an advance rental payment of up to 2% of the finance, between AED 5,000 and AED 30,000, plus VAT. It says the payment is lower if your salary moves to the bank. The valuation is AED 2,500 plus VAT, or AED 3,500 if you need it in one working day.',
    early: `${EARLY} You can pay back up to 30% of the balance each calendar year without a charge.`,
    cover: 'Life takaful is required, but you can choose between three monthly plans or bring a single-payment policy from any takaful company. ADIB pays for the property takaful on finished homes.',
    notes: [
      ['Moving your salary is a choice', 'It is not required, but it lowers the income you need, the profit rate and the advance rental payment.'],
      ['Property cover paid by the bank', 'On finished homes ADIB pays the property takaful itself. At many other banks you pay it every year.'],
      ['Retired buyers', 'For people living on a pension, all debts together can take no more than 30% of it, not the usual 50%.'],
    ],
    sources: [
      { name: 'ADIB home finance key facts statement', url: 'https://www.adib.ae/-/media/Project/ADIB/ADIBSite/docs/kfs/adib-home-finance_kfs.pdf', dated: '2025-08' },
      { name: 'ADIB home finance page', url: 'https://www.adib.ae/en/personal/finance/home-finance/build-your-dream-home' },
    ],
  },
  {
    key: 'dib',
    summary:
      'Dubai Islamic Bank finances up to 85% of a finished home for UAE nationals and 80% for expats, without asking you to move your salary. For off-plan homes it finances up to 50%, once the project is at least 35% built.',
    income: 10_000,
    incomeText: { en: 'AED 10,000, for off-plan', ar: '10,000 درهم للعقار على الخارطة' },
    years: 25,
    age: { en: '70', ar: '70 سنة' },
    abroad: { ok: true },
    offPlan: { ok: true, share: 50 },
    feeText: { en: 'AED 5,250 to 105,000', ar: 'من 5,250 إلى 105,000 درهم' },
    approval: { en: 'Free', ar: 'مجاناً' },
    salary: 'no',
    fixed: '3 or 5 years',
    follows: '3, 6 or 12-month EIBOR, your choice',
    lowest: true,
    who: 'The bank publishes a minimum salary of AED 10,000 a month for its off-plan finance, repaid by age 70. It does not state one for finished homes. It also has a programme for business owners with few documents.',
    abroadNote: 'Yes. Its non-resident programme covers homes bought from an owner or a developer, and moving finance from another bank. The bank does not publish the share it finances for buyers abroad.',
    offPlanNote: 'Yes, up to 50% of the price, in all seven emirates. The project must be approved by the bank and at least 35% built, and you must have paid 50% of the price yourself. You pay only the profit until completion, or for two years if that comes first.',
    cost: 'The bank does not publish its set-up fee as a percentage. It gives the limits: at least AED 5,250 and at most AED 105,000 with VAT. Its first eligibility check is free.',
    early: EARLY,
    cover: 'Life takaful is required, and property takaful too once the home is finished. The bank offers a choice of insurers.',
    notes: [
      ['Clear off-plan rules', 'The bank says exactly when it will step in: 35% built, half the price paid, project on its approved list. Check all three before you sign with a developer.'],
      ['You choose how often the rate moves', 'After the fixed years the rate can follow 3, 6 or 12-month EIBOR. A longer period means fewer changes, and adds a little to the bank’s margin.'],
      ['Ask for the fee in writing', 'Between AED 5,250 and AED 105,000 is a wide gap, so get your own figure before you compare offers.'],
    ],
    sources: [
      { name: 'Dubai Islamic Bank home finance key facts statement', url: 'https://www.dib.ae/docs/default-source/cpr/kfs/home-finance-kfs-interim-pre-product-static.pdf?sfvrsn=7ee2fdf0_25', dated: '2026-11' },
      { name: 'Dubai Islamic Bank off-plan finance page', url: 'https://www.dib.ae/personal/home-finance/off-plan-finance' },
      { name: 'Dubai Islamic Bank home finance page', url: 'https://www.dib.ae/personal/home-finance' },
      { name: 'Dubai Islamic Bank non-resident programme', url: 'https://www.dib.ae/personal/home-finance/non-resident-program' },
    ],
  },
  {
    key: 'mashreq',
    summary:
      'Mashreq lends up to 65% of the price to buyers who live abroad, the highest share in our table, and up to AED 15 million in all. The home must be in Dubai or Abu Dhabi, and the lowest income is AED 15,000 a month.',
    income: 15_000,
    loanMax: 15_000_000,
    years: 25,
    age: { en: '70', ar: '70 سنة' },
    abroad: { ok: true, share: 65 },
    offPlan: { ok: true, share: 50 },
    fee: { pct: 1.05 },
    valuation: 2_625,
    approval: { en: 'AED 1,050', ar: '1,050 درهماً' },
    follows: '3-month EIBOR, set on the first day of each quarter',
    lowest: true,
    who: 'Employees and business owners can apply from AED 15,000 a month. The loan must be repaid by age 70. Business owners show two years of audited accounts. Mashreq lends on homes in Dubai and Abu Dhabi only.',
    abroadNote: 'Yes, up to 65% of the value, over up to 25 years. You need AED 15,000 a month, or an average bank balance of AED 25,000. You do not have to move your salary.',
    offPlanNote: 'Yes, up to 50% of the price once the project is at least 35% built. It does not lend on an off-plan home bought from another buyer.',
    cost: 'The set-up fee is 1.05% of the loan with VAT, the valuation AED 2,625 and the pre-approval AED 1,050.',
    early: `${EARLY} Mashreq does not publish an allowance for extra payments.`,
    cover: 'Life and property insurance are both required. Mashreq publishes the cost: 0.165% of the loan and 0.06% of the property value a year.',
    notes: [
      ['Strong for buyers abroad', 'The deposit can be 35%. First Abu Dhabi Bank publishes a 50% limit and HSBC 60%; the other banks that lend abroad do not publish a share.'],
      ['No off-plan resales', 'If you are buying an unfinished home from its first buyer, Mashreq’s off-plan loan does not apply.'],
      ['Insurance you can add up', 'On an AED 1.5 million loan for an AED 1.9 million home, the published costs come to about AED 3,600 in the first year.'],
    ],
    sources: [
      { name: 'Mashreq home loan key facts statement', url: 'https://www.mashreq.com/-/jssmedia/pdfs/neo/loans/kfs-tnc/Mortgage-KFS-English.ashx', dated: '2026-06' },
      { name: 'Mashreq home loan page', url: 'https://www.mashreq.com/en/uae/neo/loans/mortage-loans/mashreq-home-loans/' },
      { name: 'Mashreq non-resident home loan page', url: 'https://www.mashreq.com/en/uae/private/banking-solution/home-loans/home-loan-non-residents/' },
    ],
  },
  {
    key: 'cbd',
    summary:
      'Commercial Bank of Dubai starts at AED 12,000 a month for employees, below the AED 15,000 many banks ask for, and at AED 20,000 for business owners. It lends up to AED 25 million and accepts buyers who live abroad.',
    income: 12_000,
    incomeText: { en: 'AED 12,000, or 20,000 for business owners', ar: '12,000 درهم، أو 20,000 لأصحاب الأعمال' },
    loanMax: 25_000_000,
    years: 25,
    age: { en: '70 for nationals and the self-employed, otherwise 65', ar: '70 سنة للمواطنين وأصحاب الأعمال، و65 لغيرهم' },
    abroad: { ok: true },
    offPlan: { ok: true },
    fee: { pct: 1.05, min: 3_150 },
    valuation: 3_150,
    approval: { en: 'AED 1,575, or 2,100 for business owners and buyers abroad', ar: '1,575 درهماً، أو 2,100 لأصحاب الأعمال وغير المقيمين' },
    extra: 15,
    fixed: '1, 3 or 5 years',
    follows: 'EIBOR',
    who: 'Employees need AED 12,000 a month and six months in the job. Business owners need AED 20,000 a month and three years in business. The bank lends up to seven times yearly income for expats and eight times for UAE nationals.',
    abroadNote: 'Yes, repaid by age 65. The pre-approval costs AED 2,100 for employees and business owners alike.',
    offPlanNote: 'Yes, the bank lends on homes under construction. Expats can also finance plots in Dubai from selected developers.',
    cost: 'The set-up fee is 1% of the loan plus VAT, with a minimum of AED 3,150, and nothing for a loan moved from another bank. The valuation is AED 3,150. The pre-approval fee is taken off the set-up fee if you go ahead within 60 days.',
    early: `${EARLY} You can pay back up to 15% of the balance once a year without a charge.`,
    cover: 'The bank offers a choice of three life insurers and three property insurers.',
    notes: [
      ['Below the usual AED 15,000', 'AED 12,000 a month opens the door here, and the key facts statement does not tie it to moving your salary. ADIB’s AED 10,000 does.'],
      ['A limit on one home', 'UAE nationals can borrow AED 25 million in all, but no more than AED 15 million on a single property. For expats the AED 25 million limit applies to one home as well.'],
      ['Free to move your loan here', 'The bank charges no set-up fee when it takes over a mortgage from another bank.'],
    ],
    sources: [
      { name: 'Commercial Bank of Dubai mortgage key facts statement', url: 'https://www.cbd.ae/docs/default-source/default-document-library/key-facts_t-c/mobile/conv/kfs_financing---mortgages-en.pdf', dated: '2025-10' },
      { name: 'Commercial Bank of Dubai home loan page', url: 'https://www.cbd.ae/personal/loans/home-loan' },
    ],
  },
  {
    key: 'nbf',
    summary:
      'National Bank of Fujairah lends from AED 100,000 to AED 20 million to UAE nationals and expats with UAE residency. You can bring your own life and property insurance from any insurer licensed here.',
    loanMin: 100_000,
    loanMax: 20_000_000,
    years: 25,
    abroad: { ok: false },
    offPlan: { ok: true, text: { en: 'Selected projects', ar: 'مشاريع مختارة' } },
    fee: { pct: 1.05, upTo: true },
    valuation: 2_625,
    approval: { en: 'AED 1,050', ar: '1,050 درهماً' },
    extra: 0,
    salary: 'may',
    ownCover: true,
    fixed: 'Up to 3 years',
    follows: '3-month EIBOR',
    lowest: true,
    who: 'Employees and business owners can apply. The bank does not publish a minimum salary; it says a minimum time in the job or in business may apply. Moving your salary is not a rule, but the bank can make it a condition of your approval.',
    abroadNote: 'No. The key facts statement limits the loan to UAE nationals and expats with UAE residency.',
    offPlanNote: 'Yes, for selected projects. Ask for the list before you commit to a developer.',
    cost: 'The set-up fee is up to 1% of the loan plus VAT, with no upper limit, and 0.75% for Priority Banking customers. The pre-approval is AED 1,000 and the valuation AED 2,500, both plus VAT.',
    early: `${EARLY} Extra payments carry the same 1% charge.`,
    cover: 'Life and property insurance are required, but you can take them from any insurer operating legally in the UAE. The policy is assigned to the bank and you show proof that the premium is paid.',
    notes: [
      ['Bring your own insurance', 'If you already have life cover, compare it with the bank’s plan. Over 25 years the difference can be larger than the set-up fee.'],
      ['No cap on the fee', 'One percent of an AED 5 million loan is AED 50,000 plus VAT. Large borrowers should compare with banks that set a limit.'],
      ['Small loans welcome', 'Loans start at AED 100,000, the lowest published starting point in our table, shared with CBI. HSBC starts at AED 350,000.'],
    ],
    sources: [
      { name: 'National Bank of Fujairah home loan key facts statement', url: 'https://nbf.ae/wp-content/uploads/2025/07/KFS_Home-Loan_-08012026.pdf', dated: '2026-11' },
      { name: 'National Bank of Fujairah schedule of charges', url: 'https://nbf.ae/wp-content/uploads/2025/05/NBF-Personal-Banking-SOC_Conventional.pdf' },
      { name: 'National Bank of Fujairah home loan page', url: 'https://nbf.ae/personal/loans/home-loan/' },
    ],
  },
  {
    key: 'cbi',
    summary:
      'Commercial Bank International lets you pay back up to 40% of the loan each year without a charge, the largest allowance in our table. It lends to UAE nationals and residents, on finished homes only.',
    income: 10_000,
    incomeText: { en: 'AED 10,000 to 20,000', ar: 'من 10,000 إلى 20,000 درهم' },
    loanMin: 100_000,
    loanMax: 20_000_000,
    years: 25,
    age: { en: '65', ar: '65 سنة' },
    abroad: { ok: false },
    offPlan: { ok: false },
    fee: { pct: 1.05 },
    valuation: 2_625,
    approval: { en: 'AED 1,000, taken off the set-up fee', ar: '1,000 درهم تُخصم من رسوم الترتيب' },
    extra: 40,
    salary: 'no',
    ownCover: true,
    follows: '3-month EIBOR',
    who: 'The bank publishes two answers. Its key facts statement says AED 10,000 a month. Its website says AED 15,000 if your salary moves to the bank and AED 20,000 if it does not. Ask which one applies to you before you pay any fee. The loan must be repaid by age 65.',
    abroadNote: 'No. The loan is for UAE nationals and people who live in the UAE.',
    offPlanNote: 'No. The home must be complete and have a title deed or Oqood.',
    cost: 'The set-up fee is 1% of the loan plus VAT and the valuation is AED 2,500 plus VAT. The application fee of AED 1,000 is taken off the set-up fee when the loan is paid out. There is no set-up fee for a loan moved from another bank.',
    early: `${EARLY} You can pay back up to 40% a year without a charge.`,
    cover: 'Life cover is required, and the bank accepts a policy from another insurer if you show the certificate. The bank says it includes property insurance free of charge.',
    notes: [
      ['For people who plan to repay early', 'At 40% a year, most of the loan could be repaid within a few years at no charge.'],
      ['Business owners', 'The bank asks for yearly turnover of AED 5 million for a trading or service company and AED 2 million for a professional practice.'],
      ['Three different upper limits', 'The key facts statement says AED 20 million, the loan page AED 15 million and the questions page AED 10 million. Large borrowers should get the figure in writing.'],
    ],
    sources: [
      { name: 'CBI home loan key facts statement', url: 'https://www.cbiuae.com/media/dfqbn50l/cbi-home-loan-key-facts-statement-april-2026.pdf', dated: '2026-03' },
      { name: 'CBI home loan page', url: 'https://www.cbiuae.com/en/personal/products-and-services/loans/home-loans/home-loan/' },
      { name: 'CBI home loan for business owners', url: 'https://www.cbiuae.com/en/personal/products-and-services/loans/home-loans/home-loan-for-business-owners/' },
    ],
  },
  {
    key: 'al-hilal',
    summary:
      'Al Hilal Bank offers Ijarah home finance, a lease that ends in ownership, over up to 25 years. It is open to UAE and GCC nationals and to expats with a UAE residence visa, aged 18 to 70.',
    years: 25,
    abroad: { ok: false },
    fee: { pct: 1.05, min: 5_250 },
    valuation: 3_150,
    approval: { en: 'Up to AED 1,050, taken off the set-up fee', ar: 'حتى 1,050 درهماً تُخصم من رسوم الترتيب' },
    follows: '3-month EIBOR',
    who: 'You need to be aged 18 to 70, and a UAE or GCC national or an expat with an Emirates ID and residence visa. The bank does not publish a minimum salary.',
    abroadNote: 'No. Expats need an Emirates ID and a UAE residence visa.',
    offPlanNote: 'The bank does not say in its key facts statement. Ask before you reserve an unfinished home.',
    cost: 'The set-up fee is 1.05% of the finance with VAT and at least AED 5,250, and nothing for finance moved from another bank. The valuation is AED 3,150. The pre-approval costs up to AED 1,050 for a home you will live in and up to AED 5,025 for an investment, both taken off the set-up fee.',
    early: `${EARLY} Employees of the Ministry of Defence and the armed forces’ general headquarters pay no early settlement fee.`,
    cover: 'Life takaful is required, with a choice of three companies: Salama, Watania and Sukoon.',
    notes: [
      ['Two price lists', 'A home to live in and a home to rent out are treated separately, and the pre-approval for an investment can cost almost five times as much.'],
      ['Free for the armed forces', 'Ministry of Defence and general headquarters staff can settle early without the 1% fee.'],
      ['Part of ADCB Group', 'If you want a conventional loan as well as an Islamic one to compare, ADCB offers both.'],
    ],
    sources: [
      { name: 'Al Hilal Bank home finance key facts statement', url: 'https://www.alhilalbank.ae/en/Images/ahb-home-finance-key-facts-statement-bilingual_tcm50-589816.pdf', dated: '2026-03' },
    ],
  },
  RAKBANK,
  {
    ...RAKBANK,
    key: 'rakislamic',
    partOf: 'rakbank',
    summary:
      'RAKislamic is the Islamic side of RAKBANK, not a separate bank. RAKBANK’s key facts statement covers its home loan in both forms, conventional and Islamic, so the income, fees and limits below are the same.',
    notes: [
      ['One bank, two contracts', 'Choose RAKislamic if you want a Sharia-compliant contract. The bank behind it, the fees and the people who decide are RAKBANK’s.'],
      ['Compare it with Islamic banks', 'Since the fees match RAKBANK’s, the useful comparison is with ADIB, Dubai Islamic Bank, Ajman Bank and Al Hilal.'],
      ['Check the contract type', 'Ask whether you are offered Ijara, a lease that ends in ownership, or Murabaha, a sale paid over time. They differ if you want to sell or repay early.'],
    ],
  },
  {
    key: 'adcb',
    summary:
      'ADCB has the lowest set-up fee in our table, 0.7875% of the loan with VAT, and 0.525% for Excellency customers. It lends from AED 250,000 to AED 24 million, conventional or Islamic.',
    loanMin: 250_000,
    loanMax: 24_000_000,
    years: 25,
    age: { en: '70, or 65 if employed and paid elsewhere', ar: '70 سنة، أو 65 للموظف الذي لا يحوّل راتبه' },
    abroad: { ok: true },
    offPlan: { ok: true, share: 50 },
    fee: { pct: 0.7875, max: 52_500 },
    valuation: 3_150,
    approval: { en: 'Free', ar: 'مجاناً' },
    extra: 30,
    ownCover: true,
    fixed: 'Up to 5 years',
    follows: 'EIBOR',
    who: 'You need to be at least 21. Employees repay by 65, or by 70 if their salary is paid into ADCB; business owners by 70. The bank does not publish a minimum salary. You can apply without an account, but you need an ADCB current account for the repayments.',
    abroadNote: 'Yes, for up to two finished homes. The loan runs for up to 15 years and must be repaid by age 60. Homes under construction are not open to buyers abroad.',
    offPlanNote: 'Yes, up to 50% of the price, from leading developers. The pre-approval lasts 12 months and can be renewed every year until handover. Each customer can finance one unfinished home.',
    cost: 'The set-up fee is 0.7875% of the loan with VAT, or 0.525% for Excellency customers, and never more than AED 52,500. The valuation is AED 3,150, and the online pre-approval is free.',
    early: `${EARLY} You can pay back up to 30% of the balance each year without a charge.`,
    cover: 'ADCB publishes a fee of AED 5,250 for assigning a life or property policy from another insurer to the bank.',
    notes: [
      ['A quarter less to set up', 'On an AED 1.5 million loan the fee is AED 11,813, against AED 15,750 at a bank charging 1% plus VAT.'],
      ['Approval that waits for handover', 'The off-plan pre-approval lasts 12 months and can be renewed. For a finished home, ADCB’s pre-approval lasts 60 days.'],
      ['A price on your own insurance', 'Moving a policy to ADCB costs AED 5,250, so your own cover has to save more than that to be worth it.'],
    ],
    sources: [
      { name: 'ADCB schedule of fees', url: 'https://www.adcb.com/en/multimedia/sof/cb-sof-current-charges-fees.pdf', dated: '2026-09' },
      { name: 'ADCB off-plan mortgage announcement', url: 'https://www.adcb.com/en/multimedia/pdfs/2026/april/off-plan-mortgage-press-release-en.pdf', dated: '2026-04' },
      { name: 'ADCB guide to your dream home', url: 'https://www.adcb.com/en/Multimedia/PDFS/2025/june/adcb-dream-home-faqs.pdf', dated: '2025-05' },
    ],
  },
  {
    key: 'fab',
    summary:
      'First Abu Dhabi Bank lends up to AED 20 million to residents and lends to buyers who live abroad too, up to 50% of the price and AED 10 million. Your first payment can wait 60 days if you are an expat and 90 days if you are a UAE national.',
    loanMax: 20_000_000,
    years: 25,
    abroad: { ok: true, share: 50 },
    fee: { pct: 1.05, min: 5_250 },
    extra: 0,
    ownCover: false,
    fixed: '1, 2, 3 or 5 years',
    follows: '3-month EIBOR',
    lowest: true,
    who: 'UAE residents and people living abroad can apply. The bank publishes no minimum salary. It lends up to 85% of the value to UAE nationals and 80% to expats who live here.',
    abroadNote: 'Yes, up to 50% of the value and up to AED 10 million. The bank charges nothing for approval in principle on this loan.',
    offPlanNote: 'The key facts statement does not say. For its Elite customers the bank mentions buyers making the last payment to a developer, so ask about handover first.',
    cost: 'The set-up fee is 1.05% of the loan with VAT and at least AED 5,250, and nothing for a loan moved from another bank. The bank does not state its valuation fee in the key facts statement.',
    early: `${EARLY} Extra payments cost 1.05% of the amount you pay, up to AED 10,500. Elite customers can pay back up to 25% a year for free once the rate is no longer fixed.`,
    cover: 'Life insurance is chosen from three insurers approved by the bank. Property insurance is 0.0525% of the property value a year.',
    notes: [
      ['A slower start', 'A 60 or 90-day wait helps with moving costs, but interest builds from the first day and makes later payments a little higher.'],
      ['A fee offer that ends soon', 'Elite customers who move their salary and buy their first home can have the set-up fee waived, up to AED 25,000. The offer runs to 31 December 2026.'],
      ['Paying extra costs money', 'Only Elite customers get a free allowance, and only after the fixed years. HSBC, ADCB and ADIB let everyone pay back 25% to 30% a year without a charge.'],
    ],
    sources: [
      { name: 'First Abu Dhabi Bank mortgage key facts statement', url: 'https://www.bankfab.com/-/media/fab-uds/personal/key-facts-statements/loans/mortgage-loan-en.pdf?view=1', dated: '2026-09' },
      { name: 'First Abu Dhabi Bank mortgage page', url: 'https://www.bankfab.com/en-ae/personal/mortgages' },
      { name: 'First Abu Dhabi Bank non-resident mortgage page', url: 'https://www.bankfab.com/en-ae/personal/mortgages/mortgage-loan-for-non-uae-residents' },
      { name: 'First Abu Dhabi Bank Elite mortgage page', url: 'https://www.bankfab.com/en-ae/personal/elite/mortgage' },
    ],
  },
  {
    key: 'ajman',
    summary:
      'Ajman Bank starts at AED 12,000 a month for UAE nationals and AED 15,000 for expats who live here. It finances finished homes up to AED 15 million and homes under construction up to AED 8 million.',
    income: 12_000,
    incomeText: { en: 'AED 15,000, or 12,000 for UAE nationals', ar: '15,000 درهم، أو 12,000 للمواطنين' },
    loanMax: 15_000_000,
    years: 25,
    age: { en: '70 for UAE nationals, 65 for expats', ar: '70 سنة للمواطنين، و65 للوافدين' },
    abroad: { ok: false },
    offPlan: { ok: true, share: 50 },
    fee: { pct: 1.05, max: 105_000 },
    valuation: 2_625,
    approval: { en: 'AED 3,150, taken off the set-up fee', ar: '3,150 درهماً تُخصم من رسوم الترتيب' },
    ownCover: true,
    follows: '1, 3 or 6-month EIBOR',
    lowest: true,
    who: 'UAE nationals need AED 12,000 a month and expats who live here AED 15,000. An older question sheet from the bank gives higher figures, AED 15,000 and AED 20,000, and AED 25,000 for business owners, so confirm yours first.',
    abroadNote: 'The bank lists UAE nationals and expats who live in the UAE. It mentions nothing for buyers abroad.',
    offPlanNote: 'Yes, up to 50% of the price and AED 8 million, for projects the bank has approved. The 25 years include the construction period.',
    cost: 'The set-up fee is 1% of the finance up to AED 5 million, 0.80% from there to AED 10 million and 0.70% above that, never more than AED 100,000, plus VAT. The pre-approval is AED 3,000 and the valuation starts at AED 2,500, both plus VAT.',
    early: EARLY,
    cover: 'Life takaful is required, and property takaful too on a finished home. The 2026 key facts statement accepts your own cover if you prove it lasts for the whole term; an older question sheet said no, so ask first.',
    notes: [
      ['Larger loans cost less to set up', 'The fee percentage falls as the finance grows. On AED 6 million it is AED 48,000 plus VAT, not AED 60,000.'],
      ['Free to move your finance here', 'There is no set-up fee when Ajman Bank takes over finance from another bank.'],
      ['A pre-approval fee to plan for', 'AED 3,000 plus VAT is on the high side for a pre-approval, but it comes off the set-up fee if you go ahead.'],
    ],
    sources: [
      { name: 'Ajman Bank home finance key facts statement', url: 'https://www.ajmanbank.ae/site/files/483KFS_AR_EN_Home_Finance_HF.pdf', dated: '2026-02' },
      { name: 'Ajman Bank ready property page', url: 'https://www.ajmanbank.ae/site/ready-properties.html' },
      { name: 'Ajman Bank under construction page', url: 'https://www.ajmanbank.ae/site/2-under-construction-properties.html' },
      { name: 'Ajman Bank tariff of charges', url: 'https://www.ajmanbank.ae/site/tariff-of-charges-retail.html' },
    ],
  },
  {
    key: 'arab-bank',
    summary:
      'Arab Bank offers conventional loans only, on residential homes, over up to 25 years. You can repay by salary transfer or by direct debit from another bank, and the set-up fee is waived when you move a loan here.',
    years: 25,
    fee: { pct: 1.05, upTo: true },
    valuation: 3_150,
    extra: 0,
    salary: 'no',
    who: 'The bank does not publish a minimum salary or age. Its fact sheet says you must pay your full deposit first and show proof, and that it lends on the lower of the purchase price and the valuation.',
    abroadNote: 'The bank does not say. Ask before you apply from abroad.',
    offPlanNote: 'The bank does not say. Its fact sheet covers residential homes and asks for your full deposit before the loan starts.',
    cost: 'The set-up fee is up to 1% of the loan plus VAT, and nothing for a loan moved from another bank. The valuation is AED 3,000 plus VAT, or AED 3,500 plus VAT in Ajman City.',
    early: `${EARLY} Extra payments carry the same 1% charge.`,
    cover: 'Life and property insurance must stay active for the whole loan.',
    notes: [
      ['The deposit goes first', 'The bank pays out only after your full share is paid and proven. Plan your transfers around that.'],
      ['The lower value counts', 'If the valuation comes in below the price, the loan is worked out on the valuation and you cover the gap.'],
      ['Extra payments shorten the loan', 'Unless you ask otherwise, the bank uses an extra payment to cut the years, not the monthly amount.'],
    ],
    sources: [
      { name: 'Arab Bank mortgage fact sheet', url: 'https://www.arabbank.ae/docs/default-source/default-document-library/mortgage-english.pdf?sfvrsn=fb9be49f_0', dated: '2023-01' },
      { name: 'Arab Bank retail fees', url: 'https://www.arabbank.ae/docs/default-source/default-document-library/retail-en-fees.pdf?sfvrsn=23bfdf9f_1', dated: '2025-12' },
    ],
  },
  {
    key: 'bank-of-baroda',
    apart: true,
    summary:
      'Bank of Baroda’s UAE page opens with loans for homes in India. Ask first whether it will lend on the UAE home you want; the terms below are the ones it lists for people who live in the UAE.',
    loanMin: 200_000,
    loanMax: 60_000_000,
    years: 20,
    age: { en: '70, or 65 if employed', ar: '70 سنة، أو 65 للموظفين' },
    abroad: { ok: false },
    fee: { pct: 1.05, max: 26_250 },
    follows: '3-month EIBOR, reset every quarter',
    lowest: true,
    who: 'The page lists UAE nationals, expats, and people of Indian origin who have lived in the UAE for the last two years, aged 21 or over. Loans start at AED 200,000. It publishes no minimum salary.',
    abroadNote: 'No. You need to have lived in the UAE for the last two years.',
    offPlanNote: 'The page covers buying, building or renovating a house. It does not mention off-plan homes.',
    cost: 'The set-up fee is 1% of the loan, never more than AED 25,000, plus VAT. Moving a loan from another bank costs 0.25%, up to AED 10,000, plus VAT.',
    early: EARLY,
    notes: [
      ['A home in India or in the UAE?', 'The page describes both kinds of loan side by side, and some offers on it ended years ago. Confirm which one your figures belong to.'],
      ['A low cap on the fee', 'The fee stops at AED 25,000 plus VAT, which helps on loans above AED 2.5 million.'],
      ['20 years, not 25', 'The page mentions 25 years in one place and 20 in another. Plan with 20, which means higher monthly payments.'],
    ],
    sources: [{ name: 'Bank of Baroda UAE home loans page', url: 'https://www.bankofbarodauae.ae/personal-banking/loans/home-loans' }],
  },
];

/** Does the salary have to move to the bank, and what changes if it does? Same sources as above. */
export const SALARY_RULES: [key: string, rule: string, effect: string][] = [
  ['adib', 'Your choice', 'The lowest income falls from AED 15,000 to AED 10,000 a month. The bank also says the profit rate and the advance rental payment are lower.'],
  ['cbi', 'Your choice', 'The bank’s website asks for AED 15,000 a month with a salary transfer and AED 20,000 without.'],
  ['adcb', 'Your choice', 'Employees can repay until age 70 instead of 65, which can add years to the loan and lower the monthly payment.'],
  ['mashreq', 'Not required for buyers abroad', 'An offer refunds the AED 2,625 valuation fee after the loan is paid out if your salary moves to the bank.'],
  ['fab', 'Your choice', 'Elite customers buying a first home can have the set-up fee waived, up to AED 25,000, until 31 December 2026.'],
  ['arab-bank', 'Your choice', 'Without a transfer you repay by direct debit from another bank.'],
  ['dib', 'Not required', 'The bank says so for its home finance and its off-plan finance.'],
  ['nbf', 'Can be a condition', 'It is not a rule, but the bank can ask for it when it approves your loan.'],
  ['rakbank', 'Required if you earn a salary', 'The salary goes to a RAKBANK account until the loan is repaid.'],
];

/** Can the borrower bring life cover from another insurer? Same sources as above. */
export const COVER_RULES: [key: string, rule: string, detail: string][] = [
  ['nbf', 'Yes', 'Any insurer operating legally in the UAE, for both life and property cover. The policy is assigned to the bank.'],
  ['adib', 'Yes', 'A single-payment policy from any takaful company, or one of three monthly plans through the bank.'],
  ['cbi', 'Yes', 'You show the policy certificate and any papers the bank asks for.'],
  ['ajman', 'Yes, with proof', 'The cover must last for the whole term. An older question sheet from the bank said no, so confirm first.'],
  ['adcb', 'Yes, for a fee', 'Assigning a life or property policy to the bank costs AED 5,250.'],
  ['rakbank', 'Yes, for a fee', 'The fee guide lists AED 2,625 for assigning a life policy, where it applies.'],
  ['mashreq', 'At the start only', 'An existing policy from an insurer the bank names can be assigned when the loan begins, not later. A fee applies.'],
  ['hsbc', 'From a list', 'Life and property cover must come from one of the bank’s approved insurers.'],
  ['fab', 'From a list', 'You choose one of three approved insurers.'],
  ['cbd', 'From a list', 'The bank offers three life insurers and three property insurers.'],
  ['al-hilal', 'From a list', 'You choose Salama, Watania or Sukoon.'],
];

/** Which of two banks fits whom, for the comparison pages (by slug) where both publish their terms. */
export const PAIR_ADVICE: Record<string, { opening: string; a: string[]; b: string[] }> = {
  'dubai-islamic-bank-vs-adib-home-finance': {
    opening:
      'Both are Islamic banks that lend to buyers abroad and on off-plan homes, and neither makes you move your salary. ADIB is clearer about income and lets you repay 30% a year for free. Dubai Islamic Bank is clearer about off-plan.',
    a: [
      'You are buying off-plan in an approved project that is at least 35% built, and want to pay only the profit until completion.',
      'You are buying off-plan, earn from AED 10,000 a month and want to keep your salary where it is. ADIB asks for AED 15,000 then.',
      'You want to choose between 3, 6 and 12-month EIBOR after the fixed years. ADIB uses 1-month.',
    ],
    b: [
      'You can move your salary. The lowest income falls to AED 10,000 a month, and the bank says the profit rate and first payment are lower.',
      'You expect to repay early. Up to 30% of the balance a year is free.',
      'You already have life takaful, or want to pay for it once instead of every month.',
    ],
  },
  'mashreq-vs-cbd-non-resident-mortgage': {
    opening:
      'If you live abroad, Mashreq says more: up to 65% of the value, repaid by age 70. Commercial Bank of Dubai lends abroad too, but does not publish how much and stops at 65. For employees in the UAE, CBD asks for less income: AED 12,000 a month against AED 15,000. Mashreq lends in Dubai and Abu Dhabi only.',
    a: [
      'You live abroad and want a limit you can plan on: up to 65% of the value.',
      'You are an expat employee, or live abroad, and will be between 65 and 70 when the loan ends.',
      'You are buying off-plan and want a clear rule: up to 50% of the price once the project is 35% built.',
    ],
    b: [
      'You are an employee earning between AED 12,000 and AED 15,000 a month.',
      'You expect to pay back early. Up to 15% of the balance is free once a year; Mashreq does not publish an allowance.',
      'You need more than AED 15 million in all, across more than one property.',
    ],
  },
  'fab-vs-adcb-abu-dhabi-mortgage': {
    opening:
      'ADCB costs less to set up, 0.7875% of the loan against 1.05%, and lets you pay back 30% a year for free. First Abu Dhabi Bank publishes more for buyers abroad: up to 50% of the value and AED 10 million.',
    a: [
      'You live abroad and want to know your limit first: up to 50% of the value and AED 10 million. ADCB does not publish its share, and stops at 15 years and age 60.',
      'You want time before the first payment: 60 days for expats, 90 for UAE nationals.',
      'You are moving a loan from another bank, which costs no set-up fee here.',
    ],
    b: [
      'You want the lower set-up fee: AED 11,813 on an AED 1.5 million loan, against AED 15,750.',
      'You expect bonuses or other extra money. First Abu Dhabi Bank charges 1.05% on extra payments, unless you are an Elite customer past the fixed years.',
      'You are buying off-plan and want an approval you can renew every year until handover.',
    ],
  },
  'rakbank-vs-mashreq-self-employed-mortgage': {
    opening:
      'Both start at AED 15,000 a month and lend to business owners. RAKBANK has a programme for income that is not a salary and publishes the credit score it needs. Mashreq asks for two years of audited accounts and publishes what it lends to buyers abroad: up to 65% of the value.',
    a: [
      'Your income does not come as a monthly salary. The alternate income programme is made for that.',
      'You want to know where you stand first: the bank asks for a credit score of 541 or higher.',
      'The home is in Ras Al Khaimah, where Mashreq does not lend.',
    ],
    b: [
      'Your company has two years of audited accounts ready.',
      'You live abroad and want a limit you can plan on. RAKBANK does not publish its share for buyers abroad.',
      'You are buying off-plan in Abu Dhabi. RAKBANK’s off-plan loan is for Dubai only.',
    ],
  },
};

/** Lenders with no terms to show, and why. `site` is the page to check. */
export const NO_TERMS: Record<string, { why: 'closed' | 'no-loan' | 'no-figures'; site: string }> = {
  'emirates-nbd': { why: 'closed', site: 'https://www.emiratesnbd.com/en/loans/home-loans' },
  'emirates-islamic': { why: 'closed', site: 'https://www.emiratesislamic.ae/en/key-information/kfs-home-finance' },
  'standard-chartered': { why: 'closed', site: 'https://www.sc.com/ae/mortgages/' },
  sib: { why: 'closed', site: 'https://www.sib.ae/en/real-estate-finance-faqs' },
  uab: { why: 'closed', site: 'https://www.uab.ae/personal/loans/home-loan' },
  nbq: { why: 'closed', site: 'https://nbq.ae/personal/loans/mortgage-loan' },
  'invest-bank': { why: 'closed', site: 'https://www.investbank.ae/' },
  citi: { why: 'no-loan', site: 'https://www.citibank.ae/loans' },
  amlak: { why: 'no-figures', site: 'https://www.amlakfinance.com/' },
};
