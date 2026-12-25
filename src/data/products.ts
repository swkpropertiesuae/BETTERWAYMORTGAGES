// The 14 mortgage types (/mortgages/[slug]). Text only: the figures and tables come from src/lib/mortgage-figures.ts.
// Bank rules quoted here are in the banks' own documents (src/data/bank-terms.ts); government rules name their source below.
export type Faq = { q: string; a: string };
import { ISLAMIC_CONV_FAQS } from './islamic-conventional';
export type Product = {
  slug: string;
  name: string;
  ar: string;
  title: string;
  badge: string;
  card: string;
  cta: string;
  capsule: string;
  /** Short cards: a bold point and one or two sentences. */
  points: [title: string, text: string][];
  faqs: Faq[];
  calc: string;
  core?: boolean;
  /** Pages a reader of this one needs next. */
  related: string[];
  /** Official pages the text relies on, besides the banks' documents. */
  sources?: { name: string; url: string }[];
};

const CENTRAL_BANK = { name: 'UAE Central Bank mortgage loan regulations', url: 'https://rulebook.centralbank.ae/en/rulebook/regulations-regarding-mortgage-loans' };
const DLD_MORTGAGE = { name: 'Dubai Land Department: registering a mortgage', url: 'https://dubailand.gov.ae/en/eservices/request-for-mortgage-registration/' };
const ADCB_FAQ = { name: 'ADCB guide to your dream home', url: 'https://www.adcb.com/en/Multimedia/PDFS/2025/june/adcb-dream-home-faqs.pdf' };

export const PRODUCTS: Product[] = [
  {
    slug: 'uae-residents',
    name: 'Expat Resident Mortgages',
    ar: 'تمويل المقيمين الوافدين',
    core: true,
    title: 'Mortgages for expats in the UAE: what you can borrow and what you pay',
    badge: 'Up to 80%',
    cta: 'Start my mortgage enquiry',
    card: 'The deposit, the cash you need, the monthly payment and the salary each bank asks for.',
    capsule:
      'If you live in the UAE on a residence visa, a bank can lend you up to 80% of the price of a first home up to AED 5 million, and 70% above that. You repay over up to 25 years. All your monthly debts together can take no more than half your income.',
    points: [
      ['The deposit has to be your own', 'At least 20% comes from your savings, not from a personal loan. A personal loan would also count as a debt and shrink the mortgage you can get.'],
      ['Your credit cards count, even unused', 'Most banks treat 5% of each card limit as a monthly debt. A card with an AED 50,000 limit takes AED 2,500 a month off your room to borrow.'],
      ['Six months in the job', 'Commercial Bank of Dubai and CBI both ask for six months of employment. CBI counts your time working in the UAE, even if you changed company.'],
      ['Get approved before you sign', 'A pre-approval for a finished home lasts 60 days at ADCB, and Commercial Bank of Dubai takes its fee off your costs within the same 60 days. Start looking once you have it.'],
    ],
    faqs: [
      { q: 'Can I buy a home in the UAE with a 10% deposit?', a: 'No. The Central Bank limits an expat’s loan to 80% of a first home up to AED 5 million, so the deposit is at least 20%. Purchase costs come on top of that, and they cannot be added to the loan.' },
      { q: 'Do I have to move my salary to the bank?', a: 'It depends on the bank. RAKBANK requires it if you earn a salary. At ADIB and CBI it is your choice, and moving it lowers the income you need. Dubai Islamic Bank does not ask for it.' },
      { q: 'How old can I be when the loan ends?', a: 'Each bank sets its own limit. The Central Bank dropped its fixed age limit in 2019. Most banks that publish one use 65 for employees and 70 for business owners.' },
    ],
    calc: 'mortgage-calculator',
    related: ['self-employed', 'second-home-investment', 'golden-visa-mortgage'],
    sources: [CENTRAL_BANK],
  },
  {
    slug: 'uae-nationals',
    name: 'UAE National Mortgages',
    ar: 'تمويل المواطنين الإماراتيين',
    title: 'Mortgages for UAE nationals: a smaller deposit and a larger loan',
    badge: 'Up to 85%',
    cta: 'Discuss Emirati home finance',
    card: 'What the extra 5% is worth, and the bank rules written for UAE nationals.',
    capsule:
      'UAE nationals can borrow up to 85% of the price of a first home up to AED 5 million, and 75% above that. That is 5% less deposit than expats pay at every price. Banks can also lend nationals eight times their yearly income, against seven for expats.',
    points: [
      ['Repay until 70', 'ADIB, Commercial Bank of Dubai and Ajman Bank let nationals make the last payment at 70, five years later than most employed expats. More years means a lower monthly payment.'],
      ['Tell the bank about housing support', 'If you repay a government housing loan each month, it counts as a debt. The programme and the bank both need a claim on the home, so speak to both before you sign.'],
      ['Building on your own land', 'ADIB finances homes that nationals build on owned or gifted land, including land from government housing schemes. Dubai Islamic Bank has a construction plan for nationals too.'],
      ['Land and farm houses', 'Commercial Bank of Dubai lends on plots, land and farm houses to UAE nationals only.'],
    ],
    faqs: [
      { q: 'How much can a UAE national borrow for a second home?', a: 'Up to 65% of the price, whatever the home costs. ADCB calls a home your second property when you already have a mortgage on another one, not simply because you own one.' },
      { q: 'What income do I need as a UAE national?', a: 'Ajman Bank asks nationals for AED 12,000 a month and expats for AED 15,000. ADIB starts at AED 10,000 with a salary transfer. Your other debts matter as much as the salary.' },
      { q: 'Does a government housing loan affect my mortgage?', a: 'Yes, if you repay it monthly. The payment counts towards the half of your income that all debts together can take, so it lowers the largest loan you can get.' },
    ],
    calc: 'dbr-borrowing-power',
    related: ['land-plot-construction', 'islamic-home-finance', 'mega-loans-luxury-villas'],
    sources: [CENTRAL_BANK, ADCB_FAQ],
  },
  {
    slug: 'gcc-nationals',
    name: 'GCC National Mortgages',
    ar: 'تمويل مواطني دول الخليج',
    title: 'Mortgages for GCC nationals in Dubai: where you can own and who lends',
    badge: 'GCC buyers',
    cta: 'Check GCC mortgage options',
    card: 'You can own anywhere in Dubai. See prices in your currency and the banks that name GCC nationals.',
    capsule:
      'Citizens of Saudi Arabia, Kuwait, Qatar, Bahrain and Oman can own property in every part of Dubai, not only in the freehold areas open to other foreign buyers. RAKBANK and Al Hilal Bank name GCC nationals in their own lending conditions.',
    points: [
      ['Every area is open to you', 'Dubai’s property law gives UAE and GCC nationals the right to own across the whole emirate. Other nationalities can own only in the areas the Ruler has set aside.'],
      ['Your currency hardly moves', 'The dirham and four of the five other Gulf currencies are fixed to the US dollar, so your payment stays the same at home. The Kuwaiti dinar follows a group of currencies and can move a little.'],
      ['Living at home changes the loan', 'If you live outside the UAE, banks look at you as a buyer abroad. The shares they publish for buyers abroad run from 50% to 65%, so plan for a larger deposit.'],
      ['Bring your credit report', 'Ask for it where you live: SIMAH in Saudi Arabia, Ci-Net in Kuwait, Benefit in Bahrain, the Qatar Credit Bureau, or Mala’a in Oman.'],
    ],
    faqs: [
      { q: 'Do GCC nationals need a UAE residence visa to get a mortgage?', a: 'Not at every bank. Al Hilal lists GCC nationals apart from expats, who must have an Emirates ID and residency. RAKBANK also names UAE and GCC nationals beside UAE residents.' },
      { q: 'Can I buy outside the freehold areas?', a: 'In Dubai, yes. Ask the bank as well, because it must also accept the home as security. Ajman Bank notes that homes outside the freehold areas are open to UAE nationals, and to GCC nationals in specific areas.' },
    ],
    calc: 'mortgage-calculator',
    related: ['non-resident-dubai', 'islamic-home-finance', 'mega-loans-luxury-villas'],
    sources: [
      { name: 'Dubai Law No. 7 of 2006 on property registration', url: 'https://dlp.dubai.gov.ae/Legislation%20Reference/2006/Law%20No.%20(7)%20of%202006.pdf' },
      { name: 'Saudi Central Bank on the riyal’s fixed rate', url: 'https://www.sama.gov.sa/en-US/MediaCenter/News/Pages/news-557.aspx' },
      { name: 'Central Bank of Bahrain on the dinar’s fixed rate', url: 'https://www.cbb.gov.bh/monetary-policy/' },
    ],
  },
  {
    slug: 'non-resident-dubai',
    name: 'Non-Resident Mortgages',
    ar: 'تمويل غير المقيمين',
    core: true,
    title: 'Dubai mortgages for non-residents: which banks lend and how much',
    badge: 'Buyers abroad',
    cta: 'Discuss non-resident eligibility',
    card: 'The eight banks that lend to buyers abroad, what they ask for, and the cash you need.',
    capsule:
      'Eight UAE banks say in their own documents that they lend to buyers who live abroad. Three publish how much: up to 65% of the price at Mashreq, 60% at HSBC and 50% at First Abu Dhabi Bank. You do not need a UAE residence visa to apply.',
    points: [
      ['Plan one trip', 'HSBC asks you to sign the loan document in person at the Land Department. If you cannot travel, ask the bank first whether it accepts a power of attorney and what the wording must say.'],
      ['An apostille is not enough', 'The UAE is not part of the Apostille Convention. A power of attorney signed abroad needs the stamp of your own foreign ministry, then the UAE embassy, then the Ministry of Foreign Affairs here.'],
      ['Finished homes are easier', 'ADCB lends buyers abroad on finished homes only, and on no more than two. Mashreq and Dubai Islamic Bank also lend off-plan, once the project is at least 35% built.'],
      ['The loan is in dirhams', 'The dirham is fixed to the US dollar at 3.6725. If your salary is in another currency, your payment at home rises and falls with the exchange rate.'],
    ],
    faqs: [
      { q: 'Can I get a mortgage in Dubai without living there?', a: 'Yes. Mashreq, HSBC, First Abu Dhabi Bank, ADIB, ADCB, Commercial Bank of Dubai, Dubai Islamic Bank and RAKBANK all say they lend to people living abroad. Each bank decides which countries and currencies it accepts.' },
      { q: 'How much deposit does a non-resident need?', a: 'Between 35% and 50% of the price at the banks that publish a share, plus the purchase costs. On an AED 1.5 million home that is AED 525,000 to AED 750,000 before costs.' },
      { q: 'What does the pre-approval cost from abroad?', a: 'Nothing at First Abu Dhabi Bank and ADCB. Mashreq charges AED 1,050 and Commercial Bank of Dubai AED 2,100, both with VAT.' },
      { q: 'How long does it take?', a: 'HSBC says most home loans take up to 14 working days to arrange. Allow more time to collect papers, have them translated and move the deposit.' },
    ],
    calc: 'non-resident-rental-coverage',
    related: ['golden-visa-mortgage', 'gcc-nationals', 'under-construction-off-plan'],
    sources: [{ name: 'Apostille Convention: list of member countries', url: 'https://www.hcch.net/en/instruments/conventions/status-table/?cid=41' }, DLD_MORTGAGE],
  },
  {
    slug: 'self-employed',
    name: 'Self-Employed Mortgages',
    ar: 'تمويل أصحاب الأعمال',
    title: 'Mortgages for business owners in the UAE: what each bank asks for',
    badge: 'Business owners',
    cta: 'Discuss business-owner criteria',
    card: 'The turnover, years in business and accounts that seven banks ask for, side by side.',
    capsule:
      'Business owners can borrow the same share of the price as employees: up to 80% of a first home for expats and 85% for UAE nationals. What changes is the proof. Banks ask for two or three years in business, audited accounts or company bank statements, and often a minimum yearly turnover.',
    points: [
      ['Your share of the profit counts', 'If you own half the company, a bank normally counts half its profit as your income. Paying yourself a small salary does not have to hold you back.'],
      ['Five more years to repay', 'Commercial Bank of Dubai, ADIB, ADCB and HSBC let business owners finish at 70, against 65 for many employed expats.'],
      ['Keep company and personal money apart', 'Banks read six to twelve months of both accounts. Rent, school fees and salaries going through one account make your real income hard to see.'],
      ['Fix the accounts before you apply', 'A refused application leaves an enquiry on your credit report. We read your accounts first and send the file to the banks whose rules you already meet.'],
    ],
    faqs: [
      { q: 'Can I get a mortgage without audited accounts?', a: 'At some banks. Mashreq asks for two years of audited accounts. Commercial Bank of Dubai lists 12 months of company and personal bank statements instead, with the trade licence and company papers.' },
      { q: 'My company is less than two years old. Can I still apply?', a: 'It is harder. The banks that publish a rule ask for two years of accounts or three years in business. RAKBANK has a programme for income that is not a monthly salary, which is worth asking about.' },
      { q: 'What turnover do I need?', a: 'ADIB asks for AED 3 million a year. CBI asks for AED 5 million from a trading or service company and AED 2 million from a professional practice. Other banks look at income instead.' },
    ],
    calc: 'dbr-borrowing-power',
    related: ['uae-residents', 'mega-loans-luxury-villas', 'equity-release'],
  },
  {
    slug: 'golden-visa-mortgage',
    name: 'Golden Visa Mortgages',
    ar: 'تمويل الإقامة الذهبية',
    core: true,
    title: 'Golden Visa with a mortgage: the AED 2 million rule and what it costs',
    badge: 'Home and residency',
    cta: 'Explore Golden Visa planning',
    card: 'What the Dubai Land Department asks for, the official fees and how much to pay yourself.',
    capsule:
      'A home bought for AED 2 million or more can support a 10-year Golden Visa, and it may have a mortgage. The open question is how much you must have paid. The Dubai Land Department’s page mentions a bank letter showing AED 2 million paid, so ask before you rely on a large loan.',
    points: [
      ['The price at purchase counts', 'The Land Department’s page speaks of the price when you bought. If you paid less but the home is worth more now, ask whether a valuation is accepted before you apply.'],
      ['More than one home can add up', 'The AED 2 million can be one property or several, as long as you own them fully and they are all in your name.'],
      ['Ask how much must be paid', 'The introduction on the official page speaks of AED 2 million paid. Its terms only ask for a bank letter with the paid amount and the balance. Call the Land Department on 800 4488 before you buy for the visa.'],
      ['Two separate decisions', 'The bank decides on the loan and the government decides on the visa. A mortgage approval does not promise a visa, so do not buy on that assumption alone.'],
    ],
    faqs: [
      { q: 'Can I get a Golden Visa with an 80% mortgage on an AED 2 million home?', a: 'Do not count on it. You would have paid AED 400,000, and the Dubai Land Department’s page mentions a bank letter showing AED 2 million paid. The terms on the same page name no minimum, so ask the Land Department which one applies to you before you buy.' },
      { q: 'How long does the application take?', a: 'The Land Department gives 7 to 10 business days. You need to be in the UAE and attend yourself. A representative cannot apply for you.' },
      { q: 'What if I move my mortgage to another bank later?', a: 'Your visa file holds a letter from the first bank. Ask the new bank for its own letter before the switch, so that your papers match when you renew.' },
    ],
    calc: 'golden-visa-mortgage-calculator',
    related: ['non-resident-dubai', 'uae-residents', 'under-construction-off-plan'],
    sources: [{ name: 'Dubai Land Department: Golden Visa for investors', url: 'https://dubailand.gov.ae/en/eservices/request-for-golden-visa-investor/' }],
  },
  {
    slug: 'islamic-home-finance',
    name: 'Islamic Home Finance',
    ar: 'التمويل العقاري الإسلامي',
    core: true,
    title: 'Islamic home finance in the UAE: how Ijara, Murabaha and Istisna work',
    badge: 'Sharia-compliant',
    cta: 'Compare Islamic structures',
    card: 'The three contracts in plain words, and what the Islamic banks publish.',
    capsule:
      'With Islamic home finance the bank does not lend you money at interest. It buys the home and leases or sells it to you, and earns a profit. The Central Bank’s limits are the same as for a conventional mortgage: up to 80% for expats, 85% for UAE nationals and 25 years.',
    points: [
      ['You pay rent, not interest', 'In an Ijara contract each payment is part rent and part purchase. The rent can be fixed for some years and then follows EIBOR, like most conventional loans.'],
      ['Takaful instead of insurance', 'Takaful is cover that a group of people fund together. ADIB pays the property takaful itself on finished homes; at other banks you usually pay it.'],
      ['Read what happens if you leave early', 'The Central Bank’s limit applies here too: 1% of what is left, never more than AED 10,000, plus VAT. ADIB also lets you repay 30% a year without a charge.'],
      ['Anyone can apply', 'You do not have to be Muslim. Many buyers choose on the total cost, and the Islamic offer is sometimes the lower one.'],
    ],
    faqs: [
      { q: 'Are the deposit and income rules different for Islamic finance?', a: 'No. The Central Bank applies the same limits to both: 80% of a first home for expats and 85% for UAE nationals up to AED 5 million, 25 years at most, and all debts within half your income.' },
      ...ISLAMIC_CONV_FAQS,
      { q: 'Can I use Islamic finance for an off-plan home?', a: 'Yes. Dubai Islamic Bank and Ajman Bank finance up to 50% of an off-plan home in an approved project, and ADIB finances homes under construction too. Dubai Islamic Bank asks that the project is at least 35% built.' },
    ],
    calc: 'fixed-to-revert-analyzer',
    related: ['uae-nationals', 'mortgage-buyout-refinance', 'land-plot-construction'],
    sources: [CENTRAL_BANK],
  },
  {
    slug: 'mortgage-buyout-refinance',
    name: 'Switch Bank (Buyout)',
    ar: 'نقل التمويل وإعادة التمويل',
    core: true,
    title: 'Moving your mortgage to another bank: what it costs and when it pays',
    badge: 'Switch and save',
    cta: 'Calculate switching costs',
    card: 'What a switch costs at four loan sizes, how soon it pays back, and who charges no fee.',
    capsule:
      'You can move a UAE mortgage to another bank at any time. The old bank can charge 1% of what you still owe, never more than AED 10,000, plus VAT. Six banks charge no set-up fee to take the loan over, so most of the cost is the old bank’s fee and the new registration.',
    points: [
      ['Check your fixed years first', 'A switch makes most sense just after the fixed rate ends, when the payment follows EIBOR. Our EIBOR page shows where that rate stands today.'],
      ['Ask your own bank first', 'Banks can lower your rate to keep you. RAKBANK lists a retention charge of AED 1,050 for this and Ajman Bank AED 1,000, far less than a switch costs.'],
      ['Your loan may be free to leave', 'HSBC charges no exit fee on its variable loan once seven years have passed, or three if you repay it from your own money or a sale. Look for a line like this in your offer letter.'],
      ['Your income is checked again', 'The new bank treats you as a new customer. If your salary fell or your debts grew since you bought, get approved before you give notice.'],
    ],
    faqs: [
      { q: 'How long does it take to switch banks?', a: 'It depends on both banks. The old bank first issues a liability letter with the exact balance; Ajman Bank says it does so within 7 business days. The new bank then pays it off and registers its own mortgage.' },
      { q: 'Do I pay the 4% Land Department fee again?', a: 'No. The home does not change owner. You pay to register the new mortgage: 0.25% of the loan, small admin fees and the trustee office.' },
      { q: 'Can I take cash out when I switch?', a: 'Often, if the value of the home and your income allow it. At Commercial Bank of Dubai the move itself is free of a set-up fee and the extra amount carries 1% plus VAT.' },
    ],
    calc: 'buyout-refinance-savings',
    related: ['equity-release', 'portfolio-consolidation', 'islamic-home-finance'],
    sources: [DLD_MORTGAGE],
  },
  {
    slug: 'equity-release',
    name: 'Equity Release & Cash-Out',
    ar: 'تحرير حقوق الملكية',
    core: true,
    title: 'Borrowing against a home you own in the UAE: how much and from whom',
    badge: 'Cash from your home',
    cta: 'Model equity release',
    card: 'How much cash your home could release, and seven banks that offer it.',
    capsule:
      'If your home is worth more than you owe on it, a bank may lend you part of the difference. You repay it monthly over years, like a mortgage. The total loan stays within the Central Bank’s limits, and the bank checks your income and the home’s value again.',
    points: [
      ['Say what the money is for', 'ADIB lists buying another property, construction or renovation. Dubai Islamic Bank’s plan covers renovation and buying another home. Decide on the purpose before you apply.'],
      ['Small amounts are possible', 'HSBC adds to an existing loan from AED 50,000. For a smaller sum over a short time, compare the fees with a personal loan.'],
      ['The value has to be proven', 'The bank orders its own valuation and lends on that figure. Look at registered sales in your building before you pay for one.'],
      ['It is still your home at risk', 'The new debt is secured on the property. If you stop paying, the bank can sell it, so borrow for something that lasts.'],
    ],
    faqs: [
      { q: 'Can I release cash from a home with no mortgage?', a: 'Yes, that is the simplest case. The bank registers a first mortgage on the home and pays you the loan. You need the title deed in your name and proof of income.' },
      { q: 'Do I pay a fee on the whole loan or only on the new cash?', a: 'Mashreq and Commercial Bank of Dubai charge 1.05% with VAT on the extra amount only. National Bank of Fujairah charges 1% of the top-up, at least AED 500. Ask each bank which one applies.' },
      { q: 'Can someone living abroad do this?', a: 'Dubai Islamic Bank lists a home equity plan on its page for non-residents. Most other banks do not say, so ask before you pay for a valuation.' },
    ],
    calc: 'handover-equity-release',
    related: ['mortgage-buyout-refinance', 'second-home-investment', 'land-plot-construction'],
  },
  {
    slug: 'second-home-investment',
    name: 'Investment & Second Homes',
    ar: 'تمويل المنزل الثاني والاستثمار',
    title: 'Mortgages for a second home or rental in the UAE: deposit, rent and payment',
    badge: 'Up to 60% or 65%',
    cta: 'Model rental coverage',
    card: 'The larger deposit, and where typical rent covers the monthly payment.',
    capsule:
      'For a second mortgaged home the limit drops to 60% of the price for expats and 65% for UAE nationals, at any price. An expat’s deposit doubles, from 20% to 40%. Below you can see what that means in cash, and how typical rents compare with the monthly payment.',
    points: [
      ['Second mortgage, not second home', 'ADCB counts the home as your first if you have no other mortgage in the UAE, even if you already own property. If your first home is paid off, ask for the higher share.'],
      ['Not all of the rent is yours', 'Service charges, repairs, an agent and empty weeks come out first. Look up the service charge for the building before you trust a rent figure.'],
      ['Both payments count', 'Your first mortgage, the new one and your card limits together must stay within half your income. Many investors meet this limit before the deposit limit.'],
      ['A rented home can cost more to approve', 'Al Hilal Bank charges up to AED 5,025 for the pre-approval of an investment home, against AED 1,050 for one you live in. Both come off the set-up fee.'],
    ],
    faqs: [
      { q: 'Will the bank count the rent as my income?', a: 'Some do. Ajman Bank says it can add up to 70% of the rent on an investment home to your income, even the expected rent on one you are buying. Other banks want a contract registered with Ejari first. Plan on your salary alone and treat the rent as a bonus.' },
      { q: 'How many homes can I have mortgages on?', a: 'ADCB sets no limit for UAE residents on finished homes, and one home for off-plan. Your income is the real limit, because all payments together must stay within half of it.' },
      { q: 'Can I use the money in my first home as the deposit?', a: 'Yes, if there is enough of it. You take cash out of the first home and use it for the second. The new payment counts as a debt, so check your income first.' },
    ],
    calc: 'non-resident-rental-coverage',
    related: ['equity-release', 'portfolio-consolidation', 'under-construction-off-plan'],
    sources: [CENTRAL_BANK, ADCB_FAQ],
  },
  {
    slug: 'land-plot-construction',
    name: 'Plot & Construction Loans',
    ar: 'تمويل الأراضي والبناء',
    title: 'Loans to buy a plot or build a villa in the UAE: who offers them',
    badge: 'Land and building',
    cta: 'Discuss plot & build finance',
    card: 'Five banks that lend on land or building work, and who can apply.',
    capsule:
      'Fewer banks lend on land than on finished homes, and some keep it for UAE nationals. Five banks say they finance plots, building work or both. Ajman Bank is the only one that publishes a share for land: up to 75% of a residential plot for UAE nationals and 70% for expats.',
    points: [
      ['The money comes in stages', 'The bank does not pay everything on day one. It pays as the walls go up, after its consultant has checked the work. Your builder’s payment plan has to match.'],
      ['Permits come first', 'Have approved drawings, a building permit and a fixed-price contract ready. Without them a bank can approve you but cannot release any money.'],
      ['Keep a reserve', 'Building costs rise, and the bank’s loan does not rise with them. Keep at least a tenth of the budget aside in cash.'],
      ['Land needs a higher income', 'For a plot, Ajman Bank asks employed nationals for AED 30,000 a month and employed expats for AED 40,000. For a finished home it asks for AED 12,000 and AED 15,000.'],
    ],
    faqs: [
      { q: 'Can an expat get a loan for a plot in Dubai?', a: 'Yes, in some places. Commercial Bank of Dubai lends to expats on plots in Dubai bought from selected developers. Ask which developers before you reserve a plot.' },
      { q: 'What does the valuation cost for a building project?', a: 'More than for a finished home. ADCB lists AED 5,250 with VAT for a construction valuation, against AED 3,150 for a home that is ready.' },
      { q: 'Can I get finance for a renovation?', a: 'ADIB finances renovation, and Dubai Islamic Bank’s home equity plan can pay for one. If you own the home, borrowing against it may be simpler than a construction loan.' },
    ],
    calc: 'mortgage-calculator',
    related: ['uae-nationals', 'equity-release', 'mega-loans-luxury-villas'],
  },
  {
    slug: 'under-construction-off-plan',
    name: 'Off-Plan & Handover Finance',
    ar: 'تمويل العقارات على الخارطة',
    core: true,
    title: 'Off-plan mortgages in Dubai: when a bank steps in and for how much',
    badge: 'Off-plan and handover',
    cta: 'Check handover requirements',
    card: 'Ten banks’ off-plan rules side by side, and the two ways to pay for an unfinished home.',
    capsule:
      'While a home is being built, a bank can lend no more than 50% of the price, to expats and UAE nationals alike. Most banks step in late, once the project is partly built. At handover the normal limits return: 80% for expats and 85% for nationals on a first home.',
    points: [
      ['The project needs approval too', 'Every bank keeps its own list of approved projects. A tower can be on one bank’s list and not on another’s, so ask about your tower by name before you pay a booking fee.'],
      ['Apply before the last bill comes', 'ADCB’s off-plan approval lasts 12 months and can be renewed until handover. A normal pre-approval lasts about 60 days, so time it around the developer’s completion notice.'],
      ['The bank values the home again', 'At handover it lends on the new valuation. If prices in the building have fallen, the loan is smaller and you cover the gap.'],
      ['Buying from another buyer', 'Mashreq does not lend on an off-plan home bought from its first buyer. Ask this first if you are taking over someone’s contract.'],
    ],
    faqs: [
      { q: 'Can I get a mortgage on the day I buy off-plan?', a: 'Rarely. Dubai Islamic Bank and Mashreq wait until the project is at least 35% built, and Dubai Islamic Bank asks that you have already paid half the price yourself.' },
      { q: 'Do I pay the 4% Land Department fee twice?', a: 'No. If you paid 4% when the purchase was registered, you do not pay it again at handover. You pay for the title deed, the mortgage registration, the trustee office and the valuation.' },
      { q: 'What if no bank approves my project?', a: 'Ask again near completion. Once the building is finished and the title deed can be issued, a home is assessed like any other finished property.' },
    ],
    calc: 'handover-equity-release',
    related: ['second-home-investment', 'golden-visa-mortgage', 'non-resident-dubai'],
    sources: [CENTRAL_BANK, ADCB_FAQ, DLD_MORTGAGE],
  },
  {
    slug: 'mega-loans-luxury-villas',
    name: 'Private Client & High-Value Homes',
    ar: 'تمويل العقارات الفاخرة',
    title: 'Mortgages for homes above AED 5 million: limits, fees and largest loans',
    badge: 'Above AED 5 million',
    cta: 'Speak to an advisor',
    card: 'The largest loan each bank gives, and what the set-up fee is on AED 7 million.',
    capsule:
      'Above AED 5 million the deposit rises: 30% for expats and 25% for UAE nationals on a first home. The bank matters more here too. The largest loan runs from AED 13 million to AED 30 million, and the set-up fee on the same loan can differ by more than AED 20,000.',
    points: [
      ['The fee cap decides', 'ADCB never charges more than AED 52,500 to set up a loan, and ADIB’s first payment stops at AED 31,500, both with VAT. National Bank of Fujairah and Mashreq publish no cap.'],
      ['One home or all homes', 'Commercial Bank of Dubai’s AED 25 million covers everything a national borrows. For a single property it stops at AED 15 million.'],
      ['Large loans can cost more', 'ADIB says it charges a higher profit rate on finance above AED 10 million. Ask every bank whether its best offer still applies at your amount.'],
      ['Around the AED 5 million line', 'At AED 5 million an expat pays 20% down. Just above it, 30%. If a price sits close to the line, a small discount can save a very large deposit.'],
    ],
    faqs: [
      { q: 'How much income do I need for a large mortgage?', a: 'Banks lend expats up to seven times their yearly income and nationals up to eight. A loan of AED 7 million therefore needs about AED 1 million a year, and more if you have other debts.' },
      { q: 'Can I buy through a company?', a: 'Some banks allow it if you guarantee the loan yourself. It affects tax, inheritance and the loan terms, so speak to a lawyer before you set one up.' },
      { q: 'Are two valuations normal?', a: 'Banks can ask for a second one on an expensive or unusual home. HSBC says it may require you to pay for a second valuation on some loans.' },
    ],
    calc: 'mortgage-calculator',
    related: ['self-employed', 'uae-nationals', 'golden-visa-mortgage'],
  },
  {
    slug: 'portfolio-consolidation',
    name: 'Portfolio Consolidation',
    ar: 'دمج المحافظ العقارية',
    title: 'Refinancing several UAE properties: when it pays and when it does not',
    badge: 'Several homes',
    cta: 'Review my property loans',
    card: 'Why moving three small loans costs more than twice as much as moving one large one.',
    capsule:
      'If you have mortgages on several homes, moving them all to one bank looks tidy. But each home has its own exit fee, registration, trustee visit and valuation. Often the better plan is to move the one or two expensive loans and leave the rest.',
    points: [
      ['Rank the loans by margin', 'Look up what each loan follows after its fixed years: EIBOR plus how much. Move the highest margin first, not the largest loan.'],
      ['Watch for a lowest rate', 'Some contracts have a floor: the rate never falls below it, even if EIBOR does. Those loans are the first to review.'],
      ['Use the free yearly allowance', 'Many banks let you repay part of a loan each year without a charge, from 15% at Commercial Bank of Dubai to 40% at CBI. Paying one down can beat moving it.'],
      ['One bank may not hold it all', 'Every bank has a largest loan. RAKBANK stops at AED 13 million, Ajman Bank and Mashreq at AED 15 million, so a large portfolio may need two banks.'],
    ],
    faqs: [
      { q: 'Is the exit fee charged once or per loan?', a: 'Per loan. The limit of 1%, up to AED 10,000 plus VAT, applies to each loan on its own. Three loans of AED 800,000 cost more to close than one of AED 2.4 million.' },
      { q: 'Can one mortgage cover several homes?', a: 'A bank registers its claim on each title deed at the Land Department, so you still pay registration for every home. Ask the bank whether it writes one loan or several.' },
      { q: 'What do you need to compare my loans?', a: 'The latest statement and the final offer letter for each loan, and the rental contracts. With those we can show the cost and the saving for every home on one page.' },
    ],
    calc: 'buyout-refinance-savings',
    related: ['mortgage-buyout-refinance', 'second-home-investment', 'equity-release'],
    sources: [DLD_MORTGAGE],
  },
];

export const productBy = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
