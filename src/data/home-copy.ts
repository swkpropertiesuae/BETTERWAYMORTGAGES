import type { LocaleCode } from '@/data/i18n';
import { HOME_LONGFORM, type HomeUi } from '@/data/home-longform';

// Home page narrative. Long-form sections for non-English locales live in home-longform.ts and are merged below.
// Original note: outcome-led. Names the 24-bank panel but never ranks banks or quotes per-bank pricing.

type Item = { title: string; body: string };
type Service = Item & { href: string };

export type HomeCopy = {
  hero: { title: string; lead: string; words: string[]; sub: string; ctaPrimary: string; ctaSecondary: string; trust: string; metrics: [string, string][] };
  banks: { eyebrow: string; title: string; sub: string };
  why: { eyebrow: string; title: string; items: Item[] };
  vs: { title: string; sub: string; us: string; usItems: string[]; direct: string; directItems: string[] };
  services: { eyebrow: string; title: string; cta: string; items: Service[] };
  steps: { eyebrow: string; title: string; items: Item[] };
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
  checks: { eyebrow: string; title: string; sub: string; items: Item[] };
  talk: string;
  final: { title: string; sub: string; lead: string; words: string[] };
  reviews: { eyebrow: string; title: string; cta: string };
  /* Brand proof for the home hero strip and the experience band. Locales without it use hero.metrics. */
  experience?: { title: string; body: string; facts: [string, string][]; reach: [string, string][]; cta: string };
  /* Long-form sections. Rendered only for locales that have them; others fall back to the short layout. */
  intro?: { eyebrow: string; title: string; paragraphs: string[]; facts: [string, string][] };
  profiles?: {
    eyebrow: string;
    title: string;
    sub: string;
    items: { id: string; title: string; summary: string; body: string; facts: [string, string][]; docs: string[]; href: string }[];
  };
  process?: { eyebrow: string; title: string; sub: string; items: { kicker: string; title: string; body: string; list: string[] }[] };
  costs?: { eyebrow: string; title: string; sub: string; note: string };
  ui: HomeUi;
};

const HREFS = [
  '/mortgages/uae-residents',
  '/mortgages/uae-nationals',
  '/mortgages/non-resident-dubai',
  '/mortgages/mortgage-buyout-refinance',
  '/mortgages/equity-release',
  '/mortgages/under-construction-off-plan',
] as const;
const svc = (items: Item[]): Service[] => items.map((x, i) => ({ ...x, href: HREFS[i] }));

const en: Omit<HomeCopy, 'ui'> = {
  hero: {
    title: 'Stop overpaying for your UAE mortgage.',
    lead: 'Make UAE banks',
    words: ['compete for you.', 'say yes sooner.', 'put it in writing.', 'work to your budget.'],
    sub: 'Betterway is an independent mortgage broker in Dubai. We put your application in front of the UAE banks most likely to approve it, compare the written offers line by line and stay with you until the title deed is in your name.',
    ctaPrimary: 'Get my best rate',
    ctaSecondary: 'Help me find a property',
    trust: 'licensed UAE banks on our panel, conventional and Islamic',
    metrics: [
      ['AED 0', 'Broker fee to you. The lender pays us on completion.'],
      ['80%', 'Maximum loan for an expat’s first home under AED 5M'],
      ['50%', 'Debt-burden cap we check before any bank does'],
    ],
  },
  banks: {
    eyebrow: 'Our lender panel',
    title: 'One application. The whole UAE market.',
    sub: 'Emirates NBD, FAB, ADCB, Dubai Islamic Bank, Mashreq, HSBC and the rest of the panel each lend to a slightly different borrower. Some favour salaried staff at listed employers, some are comfortable with business owners, a few lend to buyers who live overseas. Knowing which is which is most of our job.',
  },
  intro: {
    eyebrow: 'What a mortgage broker in Dubai does',
    title: 'Your bank shows you its own products. We show you the market.',
    paragraphs: [
      'When you walk into a branch, you get that bank’s home loan, its rate and its view of your file. If its credit policy doesn’t like your employer, your length of service or the building you have chosen, the answer is no, and you start again somewhere else with a fresh enquiry on your AECB credit report.',
      'A mortgage broker in Dubai sits on the other side of the table. We look at your salary or business income, your existing commitments and the property, work out what each lender will actually approve under Central Bank of the UAE rules, and then send one well-prepared application to the banks that fit. You see the offers side by side: the fixed rate, what it reverts to once the fixed period ends, the EIBOR margin, the floor rate, the processing fee and the early-settlement terms.',
      'That comparison is free to you. Under our agreements with the lenders, the bank pays us when your loan completes, and the rate you are offered is the same as, or better than, the rate you would get by walking in yourself. We publish exactly how we are paid on the <a href="/how-we-get-paid">How we get paid</a> page.',
    ],
    facts: [
      ['Licensed mortgage broker', 'Registered with Dubai’s Department of Economy and Tourism'],
      ['Conventional and Islamic', 'Home loans, Ijara and Murabaha home finance'],
      ['All seven emirates', 'Dubai, Abu Dhabi, Sharjah, Ajman, RAK, UAQ, Fujairah'],
    ],
  },
  why: {
    eyebrow: 'Why borrowers use us',
    title: 'The bank works for the bank. We work for you.',
    items: [
      { title: 'One adviser owns your file, start to keys', body: 'No call-centre queue, no handoff to a junior processor, no app that declines you on a form field. The adviser who takes your first call prepares your file, argues it with each bank’s credit team and stays with you to the title deed. That matters most on the files automated platforms reject: self-employed owners, overseas income, commercial property and off-plan handovers on a deadline.' },
      { title: 'Offers you can actually compare', body: 'Rates in the UAE are quoted in different ways: fixed for one, three or five years, then EIBOR plus a margin with a floor. We line them up on a total-cost basis over the years you are likely to keep the loan, so the cheapest headline rate doesn’t hide the most expensive mortgage.' },
      { title: 'Problems found before the bank finds them', body: 'A late card payment, a recent job change, a co-borrower on a visit visa, a villa with an unregistered extension. We spot these early, explain them in the application and send the file to lenders whose policy can accept them.' },
      { title: 'People who have sat in credit', body: 'The advisers handling your file have worked inside UAE banks, so they know what an underwriter asks for and why. That shortens the back-and-forth and keeps your approval timeline realistic.' },
      { title: 'Handled through to transfer day', body: 'After approval comes valuation, the final offer letter, the Key Facts Statement, manager’s cheques and the appointment at the DLD trustee office. We coordinate the bank, the seller, the agent and the trustee so the transfer happens on the agreed date.' },
    ],
  },
  vs: {
    title: 'Using a broker vs going to one bank',
    sub: 'The lenders are the same. What changes is who is comparing them for you.',
    us: 'With Betterway',
    usItems: [
      'Your file is matched to the lenders whose credit policy fits it',
      'One set of documents, collected once',
      'Fixed, variable and Islamic offers compared on total cost',
      'Salaried, self-employed and non-resident buyers all covered',
      'The same adviser from first call to title deed',
      'No broker fee charged to you',
    ],
    direct: 'Going to one bank',
    directItems: [
      'One lender’s products and one lender’s policy',
      'New paperwork, and a new credit enquiry, at every bank you try',
      'You negotiate rate and fees on your own',
      'A decline tells you little about why or where to go next',
      'Different contacts for sales, credit and disbursement',
      'Nobody checking the offer against the rest of the market',
    ],
  },
  profiles: {
    eyebrow: 'Who we help',
    title: 'Mortgage advice for your situation, not a generic one',
    sub: 'Straightforward salaried cases are welcome. Where we earn our keep is the harder files: self-employed owners, overseas buyers, commercial property and off-plan handovers on a deadline. Choose the profile closest to yours to see the limits that apply and what the banks will ask for.',
    items: [
      {
        id: 'expat',
        title: 'Expat residents',
        summary: 'Salaried residents buying a first or second home in Dubai or anywhere in the UAE.',
        body: 'Most of our clients are salaried expatriates. Banks look closely at your employer, your length of service and whether you will transfer your salary to them. A minimum monthly income of AED 15,000 opens most of the market, and some lenders go lower for well-known employers.',
        facts: [['Max loan, first home ≤ AED 5M', '80%'], ['Max loan, first home > AED 5M', '70%'], ['Max loan, second home', '60%'], ['Longest term', '25 years, to age 65']],
        docs: ['Passport, visa and Emirates ID', 'Salary certificate', 'Six months’ bank statements', 'Three months’ payslips'],
        href: '/mortgages/uae-residents',
      },
      {
        id: 'nationals',
        title: 'UAE Nationals',
        summary: 'Higher loan-to-value limits and lenders that prioritise Emirati borrowers.',
        body: 'UAE Nationals can borrow a larger share of the purchase price and often qualify for longer terms. We also help you plan around housing-programme support where it applies, so the mortgage and any grant work together rather than against each other.',
        facts: [['Max loan, first home ≤ AED 5M', '85%'], ['Max loan, first home > AED 5M', '75%'], ['Max loan, second home', '65%'], ['Longest term', '25 years']],
        docs: ['Emirates ID and family book', 'Salary certificate or pension letter', 'Six months’ bank statements'],
        href: '/mortgages/uae-nationals',
      },
      {
        id: 'nonres',
        title: 'Non-residents',
        summary: 'Buying in Dubai from London, Mumbai, Riyadh or anywhere else, without moving.',
        body: 'Only some UAE banks lend to buyers who live abroad, and each has its own list of accepted countries and minimum income. Expect a larger deposit and a stricter document check. Most of the process runs remotely; you or a holder of power of attorney attend the transfer.',
        facts: [['Typical max loan', '50–60%'], ['Income evidence', 'Six to twelve months'], ['Property types', 'Ready, freehold areas'], ['Process', 'Mostly remote']],
        docs: ['Passport', 'Overseas credit report', 'Six months’ bank statements', 'Proof of income and address'],
        href: '/mortgages/non-resident-dubai',
      },
      {
        id: 'self',
        title: 'Self-employed and business owners',
        summary: 'Trade licence holders whose income does not fit a salary certificate.',
        body: 'Banks assess business owners on the company as well as the person: how long the licence has been active, turnover through company accounts and how much of it you draw. Presented well, a business owner’s file is approved as often as a salaried one. Presented badly, it is the most common decline we see.',
        facts: [['Trading history', 'Usually 2 years+'], ['Max loan, first home ≤ AED 5M', '80%'], ['Longest term', '25 years, to age 70'], ['Statements', 'Personal and company']],
        docs: ['Trade licence and MOA', 'Twelve months’ company statements', 'Audited accounts where available', 'Six months’ personal statements'],
        href: '/mortgages/self-employed',
      },
      {
        id: 'switch',
        title: 'Refinance and buyouts',
        summary: 'Moving an existing UAE mortgage to a lower rate or better terms.',
        body: 'When your fixed period ends, most loans move to EIBOR plus a margin, and that is when many owners overpay. We compare the cost of staying against the cost of switching, including the early-settlement fee, which the Central Bank caps at 1% of the outstanding balance or AED 10,000, whichever is lower.',
        facts: [['Early-settlement cap', '1% or AED 10,000'], ['Liability letter', 'Arranged by us'], ['Typical timeline', '3–5 weeks'], ['Cash-out', 'Possible on equity']],
        docs: ['Latest mortgage statement', 'Title deed', 'Income documents as for a purchase'],
        href: '/mortgages/mortgage-buyout-refinance',
      },
      {
        id: 'offplan',
        title: 'Off-plan handover',
        summary: 'Financing the final payment to the developer when your project completes.',
        body: 'Banks lend against off-plan property at handover, usually on a fresh valuation. If the unit has gained value, the loan can cover more of the balance than you expect; if valuation comes in low, you need to know early. We start eight to twelve weeks before your completion notice.',
        facts: [['Lending point', 'At or near handover'], ['Valuation', 'Fresh, at completion'], ['Start planning', '8–12 weeks ahead'], ['Developers', 'Emaar, DAMAC, Sobha and more']],
        docs: ['SPA and Oqood', 'Statement of account from developer', 'Income documents'],
        href: '/mortgages/under-construction-off-plan',
      },
    ],
  },
  services: {
    eyebrow: 'What we do',
    title: "Whatever you're buying, we'll finance it.",
    cta: 'Read more',
    items: svc([
      { title: 'First home', body: "Get approved before you fall in love with a property, not after." },
      { title: 'UAE Nationals', body: 'Up to 85% financing on your first home, with lenders that move fast for nationals.' },
      { title: 'Non-residents', body: 'Buying in the UAE from abroad? We work with the banks that lend to you, fully remote.' },
      { title: 'Switch & save', body: "Paying too much? Move your mortgage to a better deal. We handle the buyout." },
      { title: 'Equity release', body: 'Unlock cash from the home you already own, without selling it.' },
      { title: 'Off-plan handover', body: 'Handover coming up? Line up your mortgage before the final payment lands.' },
    ]),
  },
  steps: {
    eyebrow: 'How it works',
    title: 'From first call to title deed',
    items: [
      { title: 'A conversation about your numbers', body: 'Twenty minutes on the phone or WhatsApp. No credit check.' },
      { title: 'Pre-approval', body: 'One application to the lenders that fit your profile.' },
      { title: 'Property and valuation', body: 'The bank values the home you have chosen.' },
      { title: 'Transfer day', body: 'Cheques, trustee office, title deed.' },
    ],
  },
  process: {
    eyebrow: 'How a UAE mortgage works',
    title: 'From first call to title deed, in five stages',
    sub: 'A typical purchase with a mortgage in Dubai takes four to eight weeks from pre-approval to transfer. Here is what happens at each stage and what you need ready.',
    items: [
      {
        kicker: 'Day 1',
        title: 'We work out your real budget',
        body: 'We start with your income, existing loans and credit-card limits, because UAE banks count 5% of every card limit as a monthly debt whether you use it or not. From that we calculate the loan you can carry under the 50% debt-burden ratio, at each bank’s stress rate, and the cash you need on top of the deposit.',
        list: ['No credit enquiry at this stage', 'A written budget you can show an agent'],
      },
      {
        kicker: 'Days 2–7',
        title: 'Pre-approval from the right lenders',
        body: 'We prepare one complete application and submit it to the two or three banks most likely to approve it on the best terms. Pre-approval is usually valid for 60 to 90 days and tells sellers and agents that your offer is real.',
        list: ['Documents collected once, reused for every bank', 'Offers compared on total cost, not headline rate'],
      },
      {
        kicker: 'Weeks 1–3',
        title: 'Property, offer and valuation',
        body: 'Once you sign a Memorandum of Understanding (Form F) with the seller, the bank instructs an independent valuation. If it comes in below the agreed price, the loan is calculated on the lower figure, so we flag likely valuation gaps before you commit to a price.',
        list: ['Valuation fee around AED 2,500–3,500', 'Developer and building checked against bank lists'],
      },
      {
        kicker: 'Weeks 3–5',
        title: 'Final offer and Key Facts Statement',
        body: 'The bank issues a final offer letter and a Key Facts Statement setting out the rate, the revert rate, all fees and the early-settlement terms. We go through it with you line by line before you sign, and check it matches what was quoted at pre-approval.',
        list: ['Life and property insurance arranged', 'Any change from the quoted terms challenged'],
      },
      {
        kicker: 'Weeks 4–8',
        title: 'Transfer at the trustee office',
        body: 'We agree the date with the seller, the agent and, where the seller has a mortgage, their bank. You pay the 4% DLD transfer fee and the other closing costs, the bank releases its manager’s cheque, and you leave with the title deed in your name.',
        list: ['Seller’s liability letter and clearance tracked', 'Keys and title deed on the same day'],
      },
    ],
  },
  costs: {
    eyebrow: 'Buying costs in Dubai',
    title: 'What it costs to buy a AED 2,000,000 apartment with a mortgage',
    sub: 'The deposit is the largest cheque but not the only one. This is the cash an expat resident needs for a ready property at 80% loan-to-value, using the fees in force in Dubai today.',
    note: 'Indicative. Bank processing fees vary from zero to 1% of the loan (the calculator below leaves this fee out), and agency commission is negotiable. Sharjah, Abu Dhabi and the other emirates have their own registration fees. Use the calculator below for your own figures.',
  },
  faq: {
    eyebrow: 'Questions we are asked most',
    title: 'UAE mortgage questions, answered properly',
    items: [
      { q: 'How much does a mortgage broker in Dubai cost?', a: 'Nothing for buyers who use Betterway. The lender pays our fee when your loan completes, and that does not change the rate you are offered. Some brokers in the market do charge clients a fee, often around 1% of the loan, so it is worth asking before you start.' },
      { q: 'How much can I borrow on my salary?', a: 'Your total monthly debt repayments, including the new mortgage, cannot exceed 50% of your income under Central Bank rules. Banks also count 5% of every credit-card limit as a monthly debt. As a rough guide, a salary of AED 30,000 a month with no other loans supports a mortgage of around AED 2.2 million over 25 years, but the exact figure depends on the bank’s stress rate and your age.' },
      { q: 'What is the minimum salary for a mortgage in the UAE?', a: 'Most banks start at AED 15,000 a month for expatriates. A handful accept AED 10,000 to 12,000 for employees of approved companies. Self-employed applicants are assessed on business income over at least two years rather than a monthly salary.' },
      { q: 'How much deposit do I need to buy in Dubai?', a: 'At least 20% for an expatriate’s first home up to AED 5 million, 30% above that, and 15% for UAE Nationals. On top of the deposit, budget roughly 7% of the price for the 4% DLD fee, agency commission, mortgage registration, trustee and valuation fees.' },
      { q: 'Can non-residents get a mortgage in Dubai?', a: 'Yes. Several banks on our panel lend to buyers who live abroad, usually up to 50–60% of the property value. Accepted countries, minimum income and document requirements differ by bank, which is exactly where a broker saves time.' },
      { q: 'Fixed or variable: which is better in the UAE?', a: 'Fixed rates give you certainty for one to five years, after which the loan moves to EIBOR plus a margin. Variable loans track 3-month EIBOR from the start and are usually cheaper at first. The right choice depends on how long you plan to keep the property and how much payment movement you can absorb. We model both before you decide.' },
      { q: 'Do you arrange Islamic home finance?', a: 'Yes. We compare Ijara and Murabaha home finance from the Islamic banks and Islamic windows on our panel alongside conventional loans, so you can see the profit rate and total cost on the same basis.' },
      { q: 'Will speaking to you affect my credit score?', a: 'No. Our first conversation and your budget involve no credit check. Your AECB report is only pulled when you decide to apply, and we submit to a small number of well-matched banks rather than many, which keeps enquiries on your report to a minimum.' },
      { q: 'How long does mortgage pre-approval take?', a: 'Usually three to seven working days once your documents are complete. Salaried applicants with a salary transfer to the lending bank are typically fastest; self-employed files take a little longer because the bank reviews company accounts.' },
      { q: 'What happens to my rate after the fixed period?', a: 'Most UAE mortgages move to 3-month EIBOR plus a fixed margin, subject to a minimum floor rate written into your offer. We show you this revert rate before you sign, and we contact you before your fixed period ends to check whether switching would save you money.' },
    ],
  },
  checks: {
    eyebrow: 'Before you apply',
    title: 'Six things we check before a bank sees your file',
    sub: 'Most UAE mortgage declines are avoidable. They come from details the applicant did not know mattered. We look at all six before submitting anything.',
    items: [
      { title: 'Your real borrowing limit', body: 'Your debt-burden ratio at each bank’s stress rate, with 5% of every credit-card limit counted as a monthly payment, not just the balance you owe.' },
      { title: 'Your AECB credit report', body: 'We read it with you first. A late payment explained upfront is a footnote. The same late payment discovered by the bank is often a decline.' },
      { title: 'Your employer and length of service', body: 'Whether your company is on each bank’s approved list, whether you have passed probation and whether the bank needs your salary transferred.' },
      { title: 'The property and the building', body: 'Title type, developer, building age and a realistic valuation, so a low bank valuation does not shrink your loan the week before transfer.' },
      { title: 'Your cash on transfer day', body: 'Deposit plus the 4% DLD fee, registration, trustee, agency and bank fees: the full amount, so nothing is short on the day.' },
      { title: 'The loan after the fixed period', body: 'The revert rate, the floor, early-settlement terms and when refinancing is likely to make sense, before you sign.' },
    ],
  },
  talk: 'Talk to an adviser',
  final: {
    title: 'Find out what the banks will offer you',
    sub: 'Tell us about your income and the property you have in mind. We will come back with a realistic budget and the lenders worth applying to, usually the same day.',
    lead: 'Ready to',
    words: ['lower your rate?', 'get pre-approved?', 'compare every bank?', 'buy with confidence?'],
  },
  reviews: { eyebrow: 'Client reviews', title: 'What our clients say', cta: 'Read our reviews on Google' },
  experience: {
    title: 'Licensed since 2023. Led by 15+ years inside the banks.',
    body: 'Betterway has been a licensed Dubai mortgage broker since 2023. Our leadership spent more than fifteen years in in-house banking, so we know what each lender looks for, and one senior advisor prepares your file before any bank sees it.',
    facts: [
      ['15+ years', 'of in-house banking in our leadership'],
      ['24 lenders', 'conventional and Islamic, on one application'],
      ['AED 0', 'broker fee to you. The lender pays us.'],
    ],
    reach: [
      ['7 emirates', 'covered, from Dubai to Fujairah'],
      ['6 languages', 'English, Arabic, Russian, Chinese, French, Spanish'],
      ['Same day', 'budget and lender shortlist, in most cases'],
    ],
    cta: 'Meet the team',
  },
};

const ar: Omit<HomeCopy, 'ui'> = {
  hero: {
    title: 'توقّف عن دفع أكثر مما يجب على تمويلك العقاري.',
    lead: 'اجعل بنوك الإمارات',
    words: ['تتنافس من أجلك.', 'توافق أسرع.', 'تلتزم كتابياً.', 'تعمل وفق ميزانيتك.'],
    sub: 'نجعل 24 بنكاً تتنافس على ملفك، ونحصل لك على موافقة مبدئية بسرعة، ونتولى كل شيء حتى المفاتيح — وبتكلفة 0 درهم.',
    ctaPrimary: 'احصل على أفضل سعر',
    ctaSecondary: 'ساعدني في إيجاد عقار',
    trust: 'بنكاً مرخصاً في الإمارات ضمن شبكتنا — تقليدية وإسلامية',
    metrics: [
      ['0 درهم', 'رسوم استشارتنا. دائماً.'],
      ['1', 'طلب واحد. ونحن نتولى الباقي.'],
      ['+15 عاماً', 'خبرة مصرفية تعمل على ملفك'],
    ],
  },
  banks: {
    eyebrow: 'شبكتنا',
    title: '24 بنكاً. محادثة واحدة.',
    sub: 'تقليدية وإسلامية، من دبي إلى أبوظبي. نعرف من يوافق على ملفك — فلا تضطر لاكتشاف ذلك بالطريقة الصعبة.',
  },
  why: {
    eyebrow: 'لماذا بيترواي',
    title: 'البنك يعمل لمصلحة البنك. ونحن نعمل لمصلحتك.',
    items: [
      { title: 'مستشار واحد مسؤول عن ملفك حتى استلام المفاتيح', body: 'لا مركز اتصال، ولا تحويل إلى موظف مبتدئ، ولا تطبيق يرفضك بسبب خانة في نموذج. المستشار الذي يتلقى مكالمتك الأولى يجهّز ملفك ويناقشه مع لجنة الائتمان في كل بنك ويبقى معك حتى سند الملكية. وهذا أهم ما يكون في الملفات التي ترفضها المنصات الآلية: أصحاب الأعمال، والدخل من الخارج، والعقارات التجارية، وتسليم مشاريع على الخريطة بمواعيد ضيقة.' },
      { title: 'البنوك تتنافس. وأنت تربح.', body: 'نعرض ملفك على الشبكة كاملة — فترى عروضاً حقيقية، لا العرض الوحيد الذي يريد بنكك بيعه.' },
      { title: '0 درهم. حقاً.', body: 'استشارتنا مجانية. البنوك تدفع لنا عند إتمام تمويلك — وليس أنت.' },
      { title: 'مصرفيون سابقون إلى جانبك', body: 'فريقنا أمضى أكثر من 15 عاماً داخل بنوك رائدة. نعرف كيف تفكر لجان الائتمان — وكيف نصل إلى الموافقة.' },
      { title: 'من أول اتصال حتى المفاتيح', body: 'المستندات، التقييم، العرض النهائي، يوم النقل. نتابع كل شيء بدلاً عنك.' },
    ],
  },
  vs: {
    title: 'بيترواي مقابل الذهاب إلى البنك مباشرة',
    sub: 'البنوك نفسها. ونتيجة مختلفة تماماً.',
    us: 'مع بيترواي',
    usItems: ['مقارنة 24 بنكاً لأجلك', 'طلب واحد بدلاً من خمسة', 'نفاوض نيابةً عنك', 'موظف أو صاحب عمل أو غير مقيم — نغطيك', 'خبير واحد مخصص حتى استلام المفاتيح', 'رسوم استشارة 0 درهم'],
    direct: 'مباشرة مع البنك',
    directItems: ['بنك واحد وأسعار واحدة', 'أوراق من جديد في كل فرع', 'تفاوض وحدك', 'معايير قياسية وإجابات قياسية', 'شخص مختلف في كل اتصال', 'لا أحد يقارن لصالحك'],
  },
  services: {
    eyebrow: 'خدماتنا',
    title: 'مهما كان ما تشتريه، سنموّله.',
    cta: 'ابدأ الآن',
    items: svc([
      { title: 'المسكن الأول', body: 'احصل على الموافقة قبل أن تقع في حب العقار — لا بعده.' },
      { title: 'مواطنو الإمارات', body: 'تمويل حتى 85% لمسكنك الأول مع بنوك تتحرك بسرعة للمواطنين.' },
      { title: 'غير المقيمين', body: 'تشتري في الإمارات من الخارج؟ نعمل مع البنوك التي تموّلك — عن بُعد.' },
      { title: 'انقل ووفّر', body: 'تدفع أكثر مما يجب؟ انقل تمويلك إلى عرض أفضل ونحن نتولى الاستحواذ.' },
      { title: 'تحرير السيولة', body: 'استفد من قيمة منزلك الحالي دون بيعه.' },
      { title: 'تسليم المشاريع على الخارطة', body: 'موعد التسليم يقترب؟ رتّب تمويلك قبل استحقاق الدفعة الأخيرة.' },
    ]),
  },
  steps: {
    eyebrow: 'كيف نعمل',
    title: 'أربع خطوات. بلا تعقيد.',
    items: [
      { title: 'أخبرنا عنك', body: 'دقيقتان. بلا فحص ائتماني وبلا التزام.' },
      { title: 'نعرضك على 24 بنكاً', body: 'خبيرك يقدّم ملفك للبنوك الأقرب للموافقة.' },
      { title: 'احصل على الموافقة المبدئية', body: 'اعرف بالضبط كم يمكنك اقتراضه قبل تقديم عرضك.' },
      { title: 'استلم مفاتيحك', body: 'ندير التقييم والعرض النهائي ويوم النقل معك.' },
    ],
  },
  faq: {
    eyebrow: 'الأسئلة الشائعة',
    title: 'إجابات سريعة',
    items: [
      { q: 'كم تكلّف خدمات بيترواي؟', a: 'لا شيء. استشارتنا مجانية — يدفع لنا البنك عند إتمام تمويلك.' },
      { q: 'مع أي بنوك تعملون؟', a: '24 بنكاً مرخصاً في الإمارات، تقليدية وإسلامية. شاركنا ملفك وسنريك أيها يناسبك — وماذا ستعرض عليك.' },
      { q: 'هل يمكن لغير المقيمين الحصول على تمويل عقاري؟', a: 'نعم. عدة بنوك في شبكتنا تموّل غير المقيمين. سنؤكد أهليتك والمستندات المطلوبة بدقة.' },
      { q: 'كم الدفعة الأولى المطلوبة؟', a: 'عادةً من 20% للمقيمين الوافدين و15% للمواطنين على المسكن الأول دون 5 ملايين درهم، إضافة إلى تكاليف الشراء. سنحدد لك المبلغ النقدي المطلوب بدقة.' },
      { q: 'هل يؤثر التحدث معكم على سجلي الائتماني؟', a: 'لا. المحادثة الأولى والتقدير لا يتضمنان أي فحص ائتماني. لا نتقدم إلى البنك إلا عندما تكون مستعداً.' },
      { q: 'هل يمكنكم مساعدتي في إعادة التمويل؟', a: 'نعم. إن كنت تدفع أكثر مما يجب، نقارن خيارات النقل ونتولى الاستحواذ من البداية للنهاية.' },
    ],
  },
  checks: {
    eyebrow: "قبل أن تقدّم",
    title: "ست نقاط نتحقق منها قبل أن يرى أي بنك ملفك",
    sub: "معظم حالات رفض التمويل العقاري في الإمارات يمكن تجنبها. نكتشف المشكلة قبل البنك، فلا يذهب ملفك إلا إلى البنوك التي ستوافق.",
    items: [
      { title: "حدّ التمويل الحقيقي", body: "نحسب نسبة عبء الدين وفق معدل الضغط لدى كل بنك، مع احتساب حد كل بطاقة ائتمان كالتزام شهري، لا رصيدها فقط." },
      { title: "تقرير الاتحاد للمعلومات الائتمانية", body: "نراجعه معك أولاً. التأخر في السداد الموضّح مسبقاً مجرد ملاحظة، أما الذي يكتشفه البنك بنفسه فيعني الرفض." },
      { title: "جهة عملك وراتبك", body: "هل شركتك مدرجة لدى كل بنك، ومدة خدمتك، وهل يُشترط تحويل الراتب." },
      { title: "العقار نفسه", body: "نوع سند الملكية والمطوّر وعمر المبنى وتقييم واقعي، حتى لا يقلّص تقييم البنك المنخفض قيمة تمويلك في اللحظة الأخيرة." },
      { title: "السيولة المطلوبة يوم النقل", body: "الدفعة الأولى مع 4% رسوم دائرة الأراضي والتسجيل والأمين والوسيط ورسوم البنك. المبلغ الكامل، لا 20% فقط." },
      { title: "التمويل بعد السنة الثالثة", body: "النسبة التي يتحول إليها التمويل، والحد الأدنى، وتكلفة السداد المبكر، ومتى تكون إعادة التمويل مجدية، قبل أن توقّع." },
    ],
  },
  talk: 'تحدث إلى خبير',
  final: { title: 'هل أنت مستعد لجعل البنوك تتنافس؟', sub: 'دقيقتان للبدء. 0 درهم لاستشارتنا. خبير إلى جانبك حتى تستلم المفاتيح.', lead: 'هل أنت مستعد', words: ['لخفض سعرك؟', 'للتفوق على عرض بنكك؟', 'لموافقة مبدئية سريعة؟', 'للتوقف عن الدفع الزائد؟'] },
  reviews: { eyebrow: 'قصص عملائنا', title: 'لا تكتفِ بكلامنا.', cta: 'اقرأ تقييماتنا على Google' },
  experience: {
    title: 'مرخّصون منذ 2023، بقيادة خبرة مصرفية تتجاوز 15 عاماً',
    body: 'بيترواي وسيط تمويل عقاري مرخّص في دبي منذ 2023. أمضت قيادتنا أكثر من خمسة عشر عاماً في العمل المصرفي، لذلك نعرف ما يبحث عنه كل بنك، ويجهّز مستشار أول ملفك بعناية قبل أن يراه أي بنك.',
    facts: [
      ['+15 عاماً', 'خبرة مصرفية لدى قيادتنا'],
      ['24 بنكاً', 'تقليدية وإسلامية، بطلب واحد'],
      ['0 درهم', 'رسوم وساطة عليك. البنك يدفع لنا.'],
    ],
    reach: [
      ['7 إمارات', 'من دبي إلى الفجيرة'],
      ['6 لغات', 'العربية والإنجليزية والروسية والصينية والفرنسية والإسبانية'],
      ['في اليوم نفسه', 'ميزانية واقعية وقائمة بالبنوك المناسبة، في معظم الحالات'],
    ],
    cta: 'تعرّف على الفريق',
  },
};

const ru: Omit<HomeCopy, 'ui'> = {
  hero: {
    title: 'Хватит переплачивать за ипотеку в ОАЭ.',
    lead: 'Пусть банки ОАЭ',
    words: ['борются за вас.', 'одобряют быстрее.', 'отвечают письменно.', 'считаются с бюджетом.'],
    sub: '24 банка соревнуются за ваше досье, мы быстро получаем предодобрение и ведём сделку до ключей — за 0 AED.',
    ctaPrimary: 'Узнать мою лучшую ставку',
    ctaSecondary: 'Помогите найти объект',
    trust: 'лицензированных банков ОАЭ в нашей сети — классических и исламских',
    metrics: [
      ['0 AED', 'За нашу консультацию. Всегда.'],
      ['1', 'Заявка. Остальное делаем мы.'],
      ['15+ лет', 'Банковского опыта в вашем деле'],
    ],
  },
  banks: {
    eyebrow: 'Наша сеть',
    title: '24 банка. Один разговор.',
    sub: 'Классические и исламские, от Дубая до Абу-Даби. Мы знаем, кто одобрит именно ваш профиль — без проб и ошибок.',
  },
  why: {
    eyebrow: 'Почему Betterway',
    title: 'Банк работает на банк. Мы работаем на вас.',
    items: [
      { title: 'Один консультант ведёт ваше дело до ключей', body: 'Никакого колл-центра, передачи младшему сотруднику или приложения, которое отказывает из-за одного поля в анкете. Консультант, принявший ваш первый звонок, готовит досье, отстаивает его перед кредитным отделом каждого банка и остаётся с вами до получения права собственности. Особенно это важно там, где автоматические платформы отказывают: собственники бизнеса, доход из-за рубежа, коммерческая недвижимость и сдача off-plan в сжатые сроки.' },
      { title: 'Банки соревнуются. Вы выигрываете.', body: 'Ваше досье видит вся сеть — и вы получаете реальные предложения, а не одно, которое хочет продать ваш банк.' },
      { title: '0 AED. Правда.', body: 'Наша консультация бесплатна. Нам платит банк после выдачи ипотеки — не вы.' },
      { title: 'Бывшие банкиры на вашей стороне', body: 'Наша команда 15+ лет работала в ведущих банках. Мы знаем, как думают кредитные комитеты, и как получить «да».' },
      { title: 'От первого звонка до ключей', body: 'Документы, оценка, финальное предложение, день передачи — всё ведём мы.' },
    ],
  },
  vs: {
    title: 'Betterway или поход в банк',
    sub: 'Те же банки. Совсем другой результат.',
    us: 'С Betterway',
    usItems: ['Сравниваем 24 банка за вас', 'Одна заявка вместо пяти', 'Ведём переговоры от вашего имени', 'Работаем по найму, бизнес, нерезиденты — да', 'Один персональный эксперт до ключей', 'Консультация 0 AED'],
    direct: 'Напрямую в банк',
    directItems: ['Один банк — одни ставки', 'Документы заново в каждом отделении', 'Торгуетесь в одиночку', 'Стандартные критерии и ответы', 'Каждый раз новый сотрудник', 'Никто не сравнивает в вашу пользу'],
  },
  services: {
    eyebrow: 'Что мы делаем',
    title: 'Что бы вы ни покупали — профинансируем.',
    cta: 'Начать',
    items: svc([
      { title: 'Первое жильё', body: 'Получите одобрение до того, как влюбитесь в квартиру, а не после.' },
      { title: 'Граждане ОАЭ', body: 'До 85% финансирования первого жилья с банками, которые быстро работают с гражданами.' },
      { title: 'Нерезиденты', body: 'Покупаете в ОАЭ из-за рубежа? Работаем с банками, которые вас кредитуют — дистанционно.' },
      { title: 'Рефинансирование', body: 'Переплачиваете? Переведите ипотеку на лучшие условия — выкуп берём на себя.' },
      { title: 'Кредит под залог', body: 'Получите деньги под уже имеющееся жильё — без продажи.' },
      { title: 'Сдача off-plan', body: 'Скоро передача ключей? Оформите ипотеку до последнего платежа.' },
    ]),
  },
  steps: {
    eyebrow: 'Как это работает',
    title: 'Четыре шага. Без беготни.',
    items: [
      { title: 'Расскажите о себе', body: 'Две минуты. Без кредитной проверки и обязательств.' },
      { title: 'Мы опрашиваем 24 банка', body: 'Эксперт подаёт ваш профиль туда, где одобрят с наибольшей вероятностью.' },
      { title: 'Предодобрение', body: 'Точно знайте свой бюджет до того, как делать предложение.' },
      { title: 'Получите ключи', body: 'Оценка, финальное предложение и день сделки — вместе с нами.' },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Коротко о главном',
    items: [
      { q: 'Сколько стоят услуги Betterway?', a: 'Ничего. Консультация бесплатна — нам платит банк после выдачи ипотеки.' },
      { q: 'С какими банками вы работаете?', a: '24 лицензированных банка ОАЭ, классических и исламских. Расскажите о себе — покажем, какие подходят и что они вам предложат.' },
      { q: 'Может ли нерезидент получить ипотеку в ОАЭ?', a: 'Да. Несколько банков нашей сети кредитуют нерезидентов. Подтвердим вашу пригодность и точный список документов.' },
      { q: 'Какой нужен первоначальный взнос?', a: 'Обычно от 20% для экспатов-резидентов и от 15% для граждан ОАЭ на первое жильё до 5 млн AED, плюс расходы на покупку. Рассчитаем точную сумму.' },
      { q: 'Повлияет ли разговор с вами на кредитную историю?', a: 'Нет. Первая консультация и расчёт — без кредитной проверки. В банк подаём только когда вы готовы.' },
      { q: 'Поможете с рефинансированием?', a: 'Да. Если вы переплачиваете, сравним варианты и проведём выкуп от начала до конца.' },
    ],
  },
  checks: {
    eyebrow: "Перед подачей заявки",
    title: "Шесть проверок до того, как банк увидит ваше дело",
    sub: "Большинство отказов по ипотеке в ОАЭ можно предотвратить. Мы находим проблему раньше банка, и ваше дело уходит только в те банки, которые одобрят.",
    items: [
      { title: "Ваш реальный лимит", body: "Долговая нагрузка по стресс-ставке каждого банка, где лимит каждой кредитной карты считается ежемесячным долгом, а не только остаток." },
      { title: "Кредитная история AECB", body: "Сначала мы изучаем её вместе с вами. Просрочка, объяснённая заранее, — сноска; найденная банком самостоятельно — отказ." },
      { title: "Работодатель и зарплата", body: "Есть ли ваша компания в списке одобренных у каждого банка, ваш стаж и нужен ли перевод зарплаты." },
      { title: "Сам объект", body: "Тип права собственности, застройщик, возраст здания и реалистичная оценка, чтобы низкая оценка банка не урезала кредит в последний момент." },
      { title: "Деньги в день сделки", body: "Первый взнос плюс 4% DLD, регистрация, трасти, агентство и сборы банка. Полная сумма, а не только 20%." },
      { title: "Кредит после третьего года", body: "Ставка после фиксированного периода, минимальная ставка, стоимость досрочного погашения и когда выгодно рефинансирование — до подписания." },
    ],
  },
  talk: 'Поговорить с экспертом',
  final: { title: 'Готовы заставить банки соревноваться?', sub: 'Две минуты на старт. 0 AED за консультацию. Эксперт рядом с вами до получения ключей.', lead: 'Готовы', words: ['снизить ставку?', 'обойти предложение банка?', 'быстро получить предодобрение?', 'перестать переплачивать?'] },
  reviews: { eyebrow: 'Отзывы клиентов', title: 'Не верьте нам на слово.', cta: 'Читать отзывы в Google' },
  experience: {
    title: 'Лицензия с 2023 года. Руководство — 15+ лет в банках',
    body: 'Betterway — лицензированный ипотечный брокер в Дубае с 2023 года. Наше руководство более пятнадцати лет проработало в банках, поэтому мы знаем, что важно каждому банку, а старший консультант готовит ваше досье до того, как его увидит банк.',
    facts: [
      ['15+ лет', 'банковского опыта у руководства'],
      ['24 банка', 'традиционные и исламские, одна заявка'],
      ['0 AED', 'комиссия брокера для вас. Платит банк.'],
    ],
    reach: [
      ['7 эмиратов', 'от Дубая до Фуджейры'],
      ['6 языков', 'английский, арабский, русский, китайский, французский, испанский'],
      ['В тот же день', 'реалистичный бюджет и список подходящих банков, в большинстве случаев'],
    ],
    cta: 'Познакомиться с командой',
  },
};

const zh: Omit<HomeCopy, 'ui'> = {
  hero: {
    title: '别再为阿联酋按揭多付钱。',
    lead: '让阿联酋的银行',
    words: ['为您竞争。', '更快批复。', '书面承诺。', '匹配您的预算。'],
    sub: '我们让 24 家银行竞争您的申请，快速拿到预批，并全程办理至交钥匙 —— 您只需支付 0 迪拉姆。',
    ctaPrimary: '获取我的最优利率',
    ctaSecondary: '帮我找房',
    trust: '家阿联酋持牌银行加入我们的合作网络 —— 传统与伊斯兰',
    metrics: [
      ['0 AED', '咨询费用，永远免费'],
      ['1', '次申请，其余交给我们'],
      ['15+ 年', '银行从业经验为您服务'],
    ],
  },
  banks: {
    eyebrow: '合作银行',
    title: '24 家银行，一次沟通。',
    sub: '传统与伊斯兰银行，从迪拜到阿布扎比。我们清楚哪家会批准您的资料 —— 无需您反复试错。',
  },
  why: {
    eyebrow: '为什么选择 Betterway',
    title: '银行为银行着想，我们为您着想。',
    items: [
      { title: '一位顾问负责到底，直到交钥匙', body: '没有呼叫中心排队，不会转交给初级专员，也不会因为表格中的一个字段被应用程序自动拒绝。接听您第一通电话的顾问负责准备资料、与每家银行的信贷团队沟通，并一路陪您到产权过户。这在自动化平台常常拒绝的情况下尤为重要：企业主、境外收入、商业地产以及期限紧迫的期房交付。' },
      { title: '银行竞争，您受益', body: '您的资料同时提交给整个合作网络 —— 看到真实报价，而不只是您的银行想卖给您的那一个。' },
      { title: '0 迪拉姆，真的', body: '我们的咨询免费。按揭完成后由银行支付我们 —— 从不向您收费。' },
      { title: '前银行家站在您这边', body: '我们的团队在顶尖银行工作超过 15 年，深知信贷审批的思路，以及如何拿到批准。' },
      { title: '从第一通电话到拿钥匙', body: '文件、估值、正式批贷、过户当天 —— 全部由我们跟进。' },
    ],
  },
  vs: {
    title: 'Betterway 与直接找银行',
    sub: '同样的银行，截然不同的结果。',
    us: '选择 Betterway',
    usItems: ['为您比较 24 家银行', '一次申请，而非五次', '代表您进行谈判', '受薪、自雇或非居民 —— 均可', '专属顾问全程跟进至交钥匙', '0 迪拉姆咨询费'],
    direct: '直接找银行',
    directItems: ['一家银行，一种利率', '每家网点重复提交材料', '独自谈判', '标准条件，标准答复', '每次来电都是新面孔', '没有人站在您这边比较'],
  },
  services: {
    eyebrow: '我们的服务',
    title: '无论您买什么，我们都能融资。',
    cta: '立即开始',
    items: svc([
      { title: '首套房', body: '在爱上一套房之前就拿到批准 —— 而不是之后。' },
      { title: '阿联酋公民', body: '首套房最高 85% 融资，对接为公民快速审批的银行。' },
      { title: '非居民', body: '在海外购买阿联酋房产？我们对接愿意为您放贷的银行 —— 全程远程。' },
      { title: '转贷省钱', body: '利息付多了？转到更优方案，转贷手续由我们处理。' },
      { title: '房产套现', body: '无需出售，即可释放现有房产的价值。' },
      { title: '期房交付', body: '即将交房？在尾款到期前安排好按揭。' },
    ]),
  },
  steps: {
    eyebrow: '服务流程',
    title: '四步完成，不再奔波。',
    items: [
      { title: '告诉我们您的情况', body: '两分钟。不查征信，无需承诺。' },
      { title: '我们询价 24 家银行', body: '顾问将您的资料提交给最可能批准的银行。' },
      { title: '获得预批', body: '出价前就清楚自己能贷多少。' },
      { title: '领取钥匙', body: '估值、正式批贷与过户当天，我们与您同行。' },
    ],
  },
  faq: {
    eyebrow: '常见问题',
    title: '快速解答',
    items: [
      { q: 'Betterway 收费吗？', a: '不收费。咨询免费 —— 按揭完成后由银行支付我们。' },
      { q: '你们与哪些银行合作？', a: '24 家阿联酋持牌银行，包括传统与伊斯兰银行。告诉我们您的情况，我们会告诉您哪些适合 —— 以及它们会给您什么报价。' },
      { q: '非居民能在阿联酋申请按揭吗？', a: '可以。我们网络中有多家银行为非居民放贷。我们会确认您的资格及所需文件。' },
      { q: '首付需要多少？', a: '500 万迪拉姆以下首套房，外籍居民通常 20% 起，阿联酋公民 15% 起，另加购房费用。我们会为您算清所需现金。' },
      { q: '咨询会影响我的信用记录吗？', a: '不会。首次沟通和估算不查征信。只有在您准备好后我们才会提交银行。' },
      { q: '可以帮我转贷吗？', a: '可以。如果您付得太多，我们会比较转贷方案并全程办理。' },
    ],
  },
  checks: {
    eyebrow: "申请之前",
    title: "在任何银行看到您的资料之前，我们先做六项核查",
    sub: "阿联酋的大多数房贷拒批都可以避免。我们比银行更早发现问题，只把您的资料递交给会批准的银行。",
    items: [
      { title: "您真实的贷款额度", body: "按各银行的压力利率计算负债比，并把每张信用卡的额度（而不只是欠款）计为每月负债。" },
      { title: "您的 AECB 信用报告", body: "我们先和您一起查看。提前说明的逾期只是备注；被银行自己发现的逾期则意味着拒批。" },
      { title: "雇主与薪资", body: "您的公司是否在各银行的认可名单上、您的在职时长，以及是否要求工资转账。" },
      { title: "房产本身", body: "产权类型、开发商、楼龄和合理估值，避免银行估值偏低在最后一刻缩减您的贷款。" },
      { title: "过户当天需要的现金", body: "首付加上 4% 土地局费用、登记费、托管费、中介费和银行费用。是全部金额，而不只是 20%。" },
      { title: "第三年之后的贷款", body: "固定期结束后的利率、最低利率、提前还款成本以及何时适合转贷，签约前全部说清。" },
    ],
  },
  talk: '咨询专家',
  final: { title: '准备好让银行为您竞争了吗？', sub: '两分钟开始。咨询 0 迪拉姆。专家全程陪伴，直到您拿到钥匙。', lead: '准备好', words: ['降低您的利率了吗？', '超越银行报价了吗？', '快速拿到预批了吗？', '不再多付钱了吗？'] },
  reviews: { eyebrow: '客户心声', title: '听听客户怎么说。', cta: '在 Google 上查看评价' },
  experience: {
    title: '2023年起持牌经营，管理层拥有15年以上银行经验',
    body: 'Betterway 自2023年起为迪拜持牌按揭经纪。我们的管理层在银行内部工作超过十五年，了解每家银行的审核重点，并由资深顾问在任何银行看到您的资料之前将其准备妥当。',
    facts: [
      ['15+ 年', '管理层银行从业经验'],
      ['24 家银行', '传统与伊斯兰银行，一次申请'],
      ['0 迪拉姆', '您无需支付经纪费，由银行支付。'],
    ],
    reach: [
      ['7 个酋长国', '从迪拜到富查伊拉'],
      ['6 种语言', '英语、阿拉伯语、俄语、中文、法语、西班牙语'],
      ['当天', '大多数情况下当天给出可行预算和合适银行名单'],
    ],
    cta: '认识我们的团队',
  },
};

const fr: Omit<HomeCopy, 'ui'> = {
  hero: {
    title: 'Arrêtez de trop payer votre prêt immobilier aux EAU.',
    lead: 'Que les banques',
    words: ['rivalisent pour vous.', 'disent oui plus vite.', 's’engagent par écrit.', 'suivent votre budget.'],
    sub: 'Nous mettons 24 banques en concurrence sur votre dossier, obtenons vite votre pré-approbation et gérons tout jusqu’aux clés — pour 0 AED.',
    ctaPrimary: 'Obtenir mon meilleur taux',
    ctaSecondary: 'Trouver un bien',
    trust: 'banques agréées aux EAU dans notre réseau — conventionnelles et islamiques',
    metrics: [
      ['0 AED', 'De frais de conseil. Jamais.'],
      ['1', 'Demande. On s’occupe du reste.'],
      ['15+ ans', 'D’expérience bancaire sur votre dossier'],
    ],
  },
  banks: {
    eyebrow: 'Notre réseau',
    title: '24 banques. Une seule conversation.',
    sub: 'Conventionnelles et islamiques, de Dubaï à Abu Dhabi. Nous savons qui dira oui à votre profil — sans essais ratés.',
  },
  why: {
    eyebrow: 'Pourquoi Betterway',
    title: 'La banque travaille pour la banque. Nous, pour vous.',
    items: [
      { title: 'Un seul conseiller, du premier appel aux clés', body: 'Pas de centre d’appels, pas de transfert à un junior, pas d’application qui vous refuse sur un champ de formulaire. Le conseiller qui prend votre premier appel prépare votre dossier, le défend auprès du service crédit de chaque banque et vous accompagne jusqu’au titre de propriété. C’est décisif pour les dossiers que les plateformes automatisées refusent : dirigeants d’entreprise, revenus à l’étranger, immobilier commercial et remises de clés sur plan à échéance serrée.' },
      { title: 'Les banques rivalisent. Vous gagnez.', body: "Votre dossier va à tout le réseau — vous voyez de vraies offres, pas seulement celle que votre banque veut vendre." },
      { title: '0 AED. Vraiment.', body: 'Notre conseil est gratuit. La banque nous rémunère quand votre prêt est signé — jamais vous.' },
      { title: 'D’ex-banquiers à vos côtés', body: 'Notre équipe a passé 15+ ans dans de grandes banques. Nous savons comment pensent les comités de crédit — et comment obtenir un oui.' },
      { title: 'Du premier appel aux clés', body: 'Documents, évaluation, offre finale, jour du transfert. On relance tout, à votre place.' },
    ],
  },
  vs: {
    title: 'Betterway ou aller seul à la banque',
    sub: 'Les mêmes banques. Un résultat très différent.',
    us: 'Avec Betterway',
    usItems: ['24 banques comparées pour vous', 'Une demande au lieu de cinq', 'Nous négocions pour vous', 'Salarié, indépendant ou non-résident — couvert', 'Un expert dédié jusqu’aux clés', '0 AED de frais de conseil'],
    direct: 'En direct',
    directItems: ['Une banque, une grille de taux', 'Les mêmes papiers à chaque agence', 'Vous négociez seul', 'Critères standard, réponses standard', 'Un nouvel interlocuteur à chaque appel', 'Personne ne compare pour vous'],
  },
  services: {
    eyebrow: 'Nos solutions',
    title: 'Quel que soit votre achat, on le finance.',
    cta: 'Commencer',
    items: svc([
      { title: 'Premier logement', body: 'Soyez pré-approuvé avant de tomber amoureux d’un bien — pas après.' },
      { title: 'Ressortissants des EAU', body: 'Jusqu’à 85 % de financement sur votre premier logement, avec des banques rapides pour les nationaux.' },
      { title: 'Non-résidents', body: 'Vous achetez aux EAU depuis l’étranger ? Nous travaillons avec les banques qui vous prêtent — à distance.' },
      { title: 'Rachat de crédit', body: 'Vous payez trop ? Transférez votre prêt vers une meilleure offre. On gère le rachat.' },
      { title: 'Libération de capital', body: 'Débloquez de la trésorerie sur votre bien — sans le vendre.' },
      { title: 'Remise des clés off-plan', body: 'Livraison imminente ? Bouclez votre prêt avant le dernier paiement.' },
    ]),
  },
  steps: {
    eyebrow: 'Comment ça marche',
    title: 'Quatre étapes. Zéro galère.',
    items: [
      { title: 'Parlez-nous de vous', body: 'Deux minutes. Sans vérification de crédit, sans engagement.' },
      { title: 'On sollicite 24 banques', body: 'Votre expert présente votre profil aux banques les plus susceptibles de dire oui.' },
      { title: 'Pré-approbation', body: 'Sachez exactement combien emprunter avant de faire une offre.' },
      { title: 'Récupérez vos clés', body: 'Évaluation, offre finale et transfert — on les gère avec vous.' },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Réponses rapides',
    items: [
      { q: 'Combien coûte Betterway ?', a: 'Rien. Notre conseil est gratuit — la banque nous rémunère à la signature de votre prêt.' },
      { q: 'Avec quelles banques travaillez-vous ?', a: '24 banques agréées aux EAU, conventionnelles et islamiques. Partagez votre profil : nous vous dirons lesquelles conviennent — et ce qu’elles vous proposeront.' },
      { q: 'Un non-résident peut-il emprunter aux EAU ?', a: 'Oui. Plusieurs banques de notre réseau prêtent aux non-résidents. Nous confirmons votre éligibilité et les documents exacts.' },
      { q: 'Quel apport faut-il ?', a: 'Généralement 20 % pour les expatriés résidents et 15 % pour les nationaux sur un premier logement de moins de 5 M AED, plus les frais d’achat. Nous calculons votre besoin exact.' },
      { q: 'Vous parler affecte-t-il mon score de crédit ?', a: 'Non. Le premier échange et l’estimation se font sans vérification de crédit. Nous allons à la banque seulement quand vous êtes prêt.' },
      { q: 'Pouvez-vous m’aider à renégocier ?', a: 'Oui. Si vous payez trop, nous comparons les options et gérons le rachat de bout en bout.' },
    ],
  },
  checks: {
    eyebrow: "Avant votre demande",
    title: "Six vérifications avant qu’une banque ne voie votre dossier",
    sub: "La plupart des refus de prêt aux EAU sont évitables. Nous repérons le problème avant la banque, et votre dossier ne part qu’aux banques qui diront oui.",
    items: [
      { title: "Votre vraie capacité d’emprunt", body: "Taux d’endettement calculé au taux de stress de chaque banque, chaque plafond de carte de crédit compté comme une dette mensuelle, pas seulement le solde." },
      { title: "Votre rapport de crédit AECB", body: "Nous le lisons d’abord avec vous. Un retard expliqué en amont est une note ; découvert par la banque, c’est un refus." },
      { title: "Votre employeur et votre salaire", body: "Votre entreprise est-elle agréée par chaque banque, depuis quand y travaillez-vous, et faut-il domicilier votre salaire." },
      { title: "Le bien lui-même", body: "Type de titre, promoteur, âge de l’immeuble et évaluation réaliste, pour qu’une estimation basse de la banque ne réduise pas votre prêt au dernier moment." },
      { title: "Votre apport le jour du transfert", body: "Apport plus 4 % DLD, enregistrement, trustee, agence et frais bancaires. Le montant total, pas seulement les 20 %." },
      { title: "Le prêt après la troisième année", body: "Le taux après la période fixe, le taux plancher, le coût d’un remboursement anticipé et le bon moment pour renégocier, avant de signer." },
    ],
  },
  talk: 'Parler à un expert',
  final: { title: 'Prêt à mettre les banques en concurrence ?', sub: 'Deux minutes pour commencer. 0 AED de conseil. Un expert à vos côtés jusqu’aux clés.', lead: 'Prêt à', words: ['baisser votre taux ?', 'battre l’offre de votre banque ?', 'être pré-approuvé vite ?', 'arrêter de trop payer ?'] },
  reviews: { eyebrow: 'Avis clients', title: 'Ne nous croyez pas sur parole.', cta: 'Lire nos avis Google' },
  experience: {
    title: 'Agréés depuis 2023. Dirigés par 15+ ans d’expérience bancaire',
    body: 'Betterway est un courtier en crédit immobilier agréé à Dubaï depuis 2023. Notre direction a passé plus de quinze ans en banque : nous savons ce que chaque banque attend, et un conseiller senior prépare votre dossier avant qu’une banque ne le voie.',
    facts: [
      ['15+ ans', 'd’expérience bancaire de notre direction'],
      ['24 banques', 'conventionnelles et islamiques, une seule demande'],
      ['0 AED', 'de frais de courtage pour vous. La banque nous rémunère.'],
    ],
    reach: [
      ['7 émirats', 'de Dubaï à Fujaïrah'],
      ['6 langues', 'anglais, arabe, russe, chinois, français, espagnol'],
      ['Le jour même', 'budget réaliste et banques adaptées, dans la plupart des cas'],
    ],
    cta: 'Rencontrer l’équipe',
  },
};

const es: Omit<HomeCopy, 'ui'> = {
  hero: {
    title: 'Deja de pagar de más por tu hipoteca en EAU.',
    lead: 'Que los bancos',
    words: ['compitan por usted.', 'aprueben antes.', 'se comprometan por escrito.', 'sigan su presupuesto.'],
    sub: 'Ponemos a 24 bancos a competir por tu expediente, conseguimos tu preaprobación rápido y gestionamos todo hasta las llaves — por 0 AED.',
    ctaPrimary: 'Obtener mi mejor tasa',
    ctaSecondary: 'Ayúdame a encontrar vivienda',
    trust: 'bancos autorizados en EAU en nuestra red — convencionales e islámicos',
    metrics: [
      ['0 AED', 'Por nuestro asesoramiento. Siempre.'],
      ['1', 'Solicitud. Nosotros hacemos el resto.'],
      ['15+ años', 'De experiencia bancaria en tu caso'],
    ],
  },
  banks: {
    eyebrow: 'Nuestra red',
    title: '24 bancos. Una sola conversación.',
    sub: 'Convencionales e islámicos, de Dubái a Abu Dabi. Sabemos quién dirá que sí a tu perfil — sin ensayo y error.',
  },
  why: {
    eyebrow: 'Por qué Betterway',
    title: 'El banco trabaja para el banco. Nosotros, para ti.',
    items: [
      { title: 'Un solo asesor lleva tu expediente hasta las llaves', body: 'Sin centro de llamadas, sin traspasos a un junior y sin una app que te rechace por un campo del formulario. El asesor que atiende tu primera llamada prepara tu expediente, lo defiende ante el comité de crédito de cada banco y te acompaña hasta la escritura. Es lo que marca la diferencia en los casos que las plataformas automáticas rechazan: empresarios, ingresos en el extranjero, inmuebles comerciales y entregas sobre plano con plazos ajustados.' },
      { title: 'Los bancos compiten. Tú ganas.', body: 'Tu expediente llega a toda la red: ves ofertas reales, no solo la que tu banco quiere venderte.' },
      { title: '0 AED. En serio.', body: 'Nuestro asesoramiento es gratis. El banco nos paga cuando se firma tu hipoteca — nunca tú.' },
      { title: 'Exbanqueros de tu lado', body: 'Nuestro equipo pasó 15+ años en bancos líderes. Sabemos cómo piensan los comités de crédito y cómo llegar al sí.' },
      { title: 'De la primera llamada a las llaves', body: 'Documentos, tasación, oferta final, día del traspaso. Lo perseguimos todo por ti.' },
    ],
  },
  vs: {
    title: 'Betterway vs ir directo al banco',
    sub: 'Los mismos bancos. Un resultado muy distinto.',
    us: 'Con Betterway',
    usItems: ['24 bancos comparados por ti', 'Una solicitud, no cinco', 'Negociamos en tu nombre', 'Asalariado, autónomo o no residente — cubierto', 'Un experto dedicado hasta las llaves', '0 AED de honorarios'],
    direct: 'Directo al banco',
    directItems: ['Un banco, una tarifa', 'Papeleo repetido en cada sucursal', 'Negocias solo', 'Criterios estándar, respuestas estándar', 'Alguien nuevo en cada llamada', 'Nadie compara a tu favor'],
  },
  services: {
    eyebrow: 'Lo que hacemos',
    title: 'Compres lo que compres, lo financiamos.',
    cta: 'Empezar',
    items: svc([
      { title: 'Primera vivienda', body: 'Obtén la aprobación antes de enamorarte de una propiedad, no después.' },
      { title: 'Ciudadanos de EAU', body: 'Hasta 85% de financiación en tu primera vivienda, con bancos ágiles para ciudadanos.' },
      { title: 'No residentes', body: '¿Compras en EAU desde el extranjero? Trabajamos con los bancos que te prestan, en remoto.' },
      { title: 'Cambia y ahorra', body: '¿Pagas de más? Pasa tu hipoteca a una oferta mejor. Nosotros gestionamos el traspaso.' },
      { title: 'Liberar capital', body: 'Obtén liquidez de la vivienda que ya tienes, sin venderla.' },
      { title: 'Entrega off-plan', body: '¿Se acerca la entrega? Ten tu hipoteca lista antes del último pago.' },
    ]),
  },
  steps: {
    eyebrow: 'Cómo funciona',
    title: 'Cuatro pasos. Cero vueltas.',
    items: [
      { title: 'Cuéntanos de ti', body: 'Dos minutos. Sin consulta de crédito ni compromiso.' },
      { title: 'Consultamos 24 bancos', body: 'Tu experto lleva tu perfil a los bancos con más probabilidad de aprobarte.' },
      { title: 'Preaprobación', body: 'Sabe exactamente cuánto puedes pedir antes de ofertar.' },
      { title: 'Recoge tus llaves', body: 'Tasación, oferta final y traspaso, contigo en cada paso.' },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Respuestas rápidas',
    items: [
      { q: '¿Cuánto cuesta Betterway?', a: 'Nada. Nuestro asesoramiento es gratis: el banco nos paga cuando se firma tu hipoteca.' },
      { q: '¿Con qué bancos trabajáis?', a: '24 bancos autorizados en EAU, convencionales e islámicos. Cuéntanos tu perfil y te diremos cuáles encajan y qué te ofrecerán.' },
      { q: '¿Un no residente puede obtener hipoteca en EAU?', a: 'Sí. Varios bancos de nuestra red prestan a no residentes. Confirmamos tu elegibilidad y los documentos exactos.' },
      { q: '¿Cuánta entrada necesito?', a: 'Normalmente desde el 20% para expatriados residentes y el 15% para ciudadanos en una primera vivienda de menos de 5 M AED, más gastos de compra. Calculamos tu efectivo exacto.' },
      { q: '¿Hablar con vosotros afecta mi historial de crédito?', a: 'No. La primera conversación y la estimación no implican consulta de crédito. Solo vamos al banco cuando estés listo.' },
      { q: '¿Me ayudáis a refinanciar?', a: 'Sí. Si pagas de más, comparamos opciones y gestionamos el traspaso de principio a fin.' },
    ],
  },
  checks: {
    eyebrow: "Antes de solicitar",
    title: "Seis comprobaciones antes de que un banco vea su expediente",
    sub: "La mayoría de los rechazos hipotecarios en los EAU se pueden evitar. Detectamos el problema antes que el banco, y su expediente solo va a los bancos que dirán que sí.",
    items: [
      { title: "Su capacidad real de endeudamiento", body: "Ratio de deuda calculado al tipo de estrés de cada banco, contando el límite de cada tarjeta de crédito como deuda mensual, no solo el saldo." },
      { title: "Su informe de crédito AECB", body: "Lo revisamos primero con usted. Un retraso explicado de antemano es una nota; uno que descubre el banco es un rechazo." },
      { title: "Su empleador y su salario", body: "Si su empresa está aprobada por cada banco, cuánto tiempo lleva en ella y si se exige domiciliar la nómina." },
      { title: "La propiedad", body: "Tipo de título, promotor, antigüedad del edificio y una tasación realista, para que una tasación baja del banco no reduzca su préstamo en el último momento." },
      { title: "El efectivo el día de la transferencia", body: "Entrada más 4% DLD, registro, fideicomisario, agencia y comisiones bancarias. La cifra completa, no solo el 20%." },
      { title: "El préstamo después del tercer año", body: "El tipo tras el periodo fijo, el tipo mínimo, el coste de amortización anticipada y cuándo conviene refinanciar, antes de firmar." },
    ],
  },
  talk: 'Hablar con un experto',
  final: { title: '¿Listo para que los bancos compitan?', sub: 'Dos minutos para empezar. 0 AED por nuestro asesoramiento. Un experto a tu lado hasta las llaves.', lead: '¿Listo para', words: ['bajar tu tasa?', 'superar la oferta de tu banco?', 'preaprobarte rápido?', 'dejar de pagar de más?'] },
  reviews: { eyebrow: 'Opiniones de clientes', title: 'No nos creas solo a nosotros.', cta: 'Leer nuestras reseñas en Google' },
  experience: {
    title: 'Con licencia desde 2023. Dirigidos por 15+ años de banca',
    body: 'Betterway es un bróker hipotecario con licencia en Dubái desde 2023. Nuestra dirección pasó más de quince años en banca, así que sabemos qué busca cada banco, y un asesor sénior prepara tu expediente antes de que lo vea ningún banco.',
    facts: [
      ['15+ años', 'de experiencia bancaria en nuestra dirección'],
      ['24 bancos', 'convencionales e islámicos, una sola solicitud'],
      ['0 AED', 'de comisión de intermediación para ti. Paga el banco.'],
    ],
    reach: [
      ['7 emiratos', 'de Dubái a Fujairah'],
      ['6 idiomas', 'inglés, árabe, ruso, chino, francés, español'],
      ['El mismo día', 'presupuesto realista y bancos adecuados, en la mayoría de casos'],
    ],
    cta: 'Conoce al equipo',
  },
};

// Arabic service cards link to the Arabic product pages.
ar.services.items = ar.services.items.map((x) => ({ ...x, href: `/ar${x.href}` }));

function withLongform(locale: LocaleCode, base: Omit<HomeCopy, 'ui'>): HomeCopy {
  const { hero, ...long } = HOME_LONGFORM[locale];
  return { ...base, ...long, hero: hero ? { ...base.hero, ...hero } : base.hero };
}

export const HOME_COPY: Record<LocaleCode, HomeCopy> = {
  en: withLongform('en', en),
  ar: withLongform('ar', ar),
  ru: withLongform('ru', ru),
  zh: withLongform('zh', zh),
  fr: withLongform('fr', fr),
  es: withLongform('es', es),
};
