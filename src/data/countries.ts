// Buyers who live abroad, by country (/mortgages/non-resident-[slug]). Papers and credit report: what the buyer collects at
// home. `home`: money and tax rules at home, each one checked on the official page in `sources` in December 2026. A rule we
// could not confirm on an official page is left out. Prices in the buyer's currency come from src/lib/country-figures.ts.
export type Country = {
  slug: string;
  name: string;
  /** In a sentence: "buyers in the UK". */
  place: string;
  demonym: string;
  currency: string;
  /** Currencies shown on the page, in this order. */
  fx: string[];
  city: string;
  tz: string;
  salaried: string;
  selfEmp: string;
  bureau: string;
  /** How to get the credit report. */
  credit: string;
  /** Opening sentence of the page. */
  lead: string;
  home: [title: string, text: string][];
  sources: { name: string; url: string }[];
  /** Countries a reader is likely to compare. */
  near: string[];
};

export const COUNTRIES: Country[] = [
  {
    slug: 'uk', name: 'United Kingdom', place: 'the UK', demonym: 'British', currency: 'GBP', fx: ['GBP'], city: 'London', tz: 'Europe/London',
    salaried: 'P60, last three payslips and six months of UK bank statements', selfEmp: 'SA302 and tax year overview, plus your company’s accounts filed at Companies House', bureau: 'Experian / Equifax / TransUnion UK',
    credit: 'Each of the three agencies must give you your statutory report free. Checking it does not affect your score.',
    lead: 'Your P60, payslips and a free credit report are most of the file.',
    home: [
      ['Rent from Dubai is taxed in the UK', 'If you are UK resident, the rent is taxable even if the money stays in a Dubai account. It goes on the foreign pages, form SA106. People who have just moved to the UK may be able to claim relief.'],
      ['Small amounts need no form', 'If all your property income, in the UK and abroad, is £1,000 or less in a year, you generally do not need the foreign pages.'],
    ],
    sources: [{ name: 'HMRC: notes for the foreign pages (SA106)', url: 'https://assets.publishing.service.gov.uk/media/69bbd6144c478213a823ce14/SA106_Notes_2026.pdf' }, { name: 'MoneyHelper: check your credit report for free', url: 'https://www.moneyhelper.org.uk/en/everyday-money/credit/how-to-check-your-credit-report' }],
    near: ['usa', 'canada', 'australia', 'france'],
  },
  {
    slug: 'india', name: 'India', place: 'India', demonym: 'Indian', currency: 'INR', fx: ['INR'], city: 'Mumbai', tz: 'Asia/Kolkata',
    salaried: 'Form 16, income tax returns and six months of salary account statements', selfEmp: 'Income tax returns for the business and accounts audited by a chartered accountant', bureau: 'TransUnion CIBIL',
    credit: 'Every credit bureau in India must give you one full report with your score free each calendar year. CIBIL’s is on its website.',
    lead: 'The Reserve Bank’s yearly limit on sending money abroad decides how you time the deposit.',
    home: [
      ['USD 250,000 a person each year', 'A resident of India can send up to USD 250,000 abroad in a financial year, April to March, under the Liberalised Remittance Scheme. Buying property abroad is allowed under it.'],
      ['A family can add its limits together', 'Relatives who live in India can combine their yearly limits to buy one home, as long as each of them follows the scheme’s rules. A couple can send USD 500,000.'],
      ['Two financial years help', 'A deposit paid in March and costs paid in April fall in different years, so each can use a new limit. Agree the dates with the seller before you sign.'],
    ],
    sources: [{ name: 'Reserve Bank of India: questions on the remittance scheme', url: 'https://www.rbi.org.in/Scripts/FAQDisplay.aspx?Id=115' }, { name: 'CIBIL: free yearly score and report', url: 'https://www.cibil.com/freecibilscore' }],
    near: ['pakistan', 'singapore', 'uk', 'usa'],
  },
  {
    slug: 'saudi-arabia', name: 'Saudi Arabia', place: 'Saudi Arabia', demonym: 'Saudi', currency: 'SAR', fx: ['SAR'], city: 'Riyadh', tz: 'Asia/Riyadh',
    salaried: 'Salary letter from your employer, GOSI record and six months of bank statements', selfEmp: 'Commercial registration and audited accounts', bureau: 'SIMAH',
    credit: 'Ask SIMAH, the Saudi credit bureau, for your personal credit report and send the full version, not only the score.',
    lead: 'Saudi citizens can own anywhere in Dubai, and the exchange rate does not move.',
    home: [
      ['Citizens can buy in any area', 'Dubai’s property law gives GCC nationals the right to own in the whole emirate. If you live in Saudi Arabia but hold another passport, you buy in the freehold areas like other foreigners.'],
      ['The rate is fixed', 'The Saudi Central Bank keeps the riyal at 3.75 to the US dollar, and the dirham is fixed at 3.6725. One riyal is always about 98 fils, so your payment in riyals does not change with the market.'],
    ],
    sources: [{ name: 'Dubai Law No. 7 of 2006 on property registration', url: 'https://dlp.dubai.gov.ae/Legislation%20Reference/2006/Law%20No.%20(7)%20of%202006.pdf' }, { name: 'Saudi Central Bank on the riyal’s rate', url: 'https://www.sama.gov.sa/en-US/MediaCenter/News/Pages/news-557.aspx' }],
    near: ['qatar-kuwait', 'egypt', 'lebanon-and-jordan', 'pakistan'],
  },
  {
    slug: 'canada', name: 'Canada', place: 'Canada', demonym: 'Canadian', currency: 'CAD', fx: ['CAD'], city: 'Toronto', tz: 'America/Toronto',
    salaried: 'Notice of Assessment, T4 slips and six months of pay and bank records', selfEmp: 'T2 corporate returns and statements prepared by a CPA', bureau: 'Equifax / TransUnion Canada',
    credit: 'Download your report from Equifax or TransUnion before you apply, so you can correct mistakes first.',
    lead: 'A home you rent out counts towards Canada’s CAD 100,000 foreign property form.',
    home: [
      ['Form T1135 above CAD 100,000', 'If your foreign property cost more than CAD 100,000 in total at any time in the year, you file this form with your tax return. A Dubai home you rent out for profit counts.'],
      ['A holiday home is different', 'A home used mainly by you, more than half the time, does not count for the form. The Canada Revenue Agency looks at each case.'],
      ['Report the rent either way', 'Canadian residents report all the income they earn from foreign property, even below the CAD 100,000 line.'],
    ],
    sources: [{ name: 'Canada Revenue Agency: questions about Form T1135', url: 'https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/information-been-moved/foreign-reporting/questions-answers-about-form-t1135.html' }],
    near: ['usa', 'uk', 'australia', 'india'],
  },
  {
    slug: 'germany', name: 'Germany & Austria', place: 'Germany or Austria', demonym: 'German', currency: 'EUR', fx: ['EUR'], city: 'Berlin', tz: 'Europe/Berlin',
    salaried: 'Lohnsteuerbescheinigung, the last tax assessment and six months of payslips and statements', selfEmp: 'Commercial register extract and annual accounts (Bilanz)', bureau: 'SCHUFA / KSV1870',
    credit: 'In Germany, order the free data copy (Datenkopie nach Art. 15 DSGVO) from SCHUFA itself. Websites that charge for it are resellers.',
    lead: 'Transfers above €50,000 have to be reported to the Bundesbank, and your deposit is likely to be one.',
    home: [
      ['Report large payments', 'If you live in Germany, you report payments above €50,000 to or from abroad to the Bundesbank. Its own example is buying a property. You can do it by phone or email for up to three payments.'],
      ['Moving your own money is not a report', 'A transfer between your German account and your own account abroad does not have to be reported. The payment to the seller does.'],
      ['Have German papers translated', 'Tax assessments and payslips in German need a certified translation into English or Arabic. Order it early, because every page counts.'],
    ],
    sources: [{ name: 'Bundesbank: questions on reporting payments abroad', url: 'https://www.bundesbank.de/resource/blob/619612/bca1b290bc288946a3395db9e7219f0e/472B63F073F071307366337C94F8C870/faqs-zur-awv-zahlungsmeldungen-data.pdf' }, { name: 'Verbraucherzentrale: getting your SCHUFA data', url: 'https://www.verbraucherzentrale.de/wissen/digitale-welt/datenschutz/scoring-mit-kundendaten-so-verlangen-sie-auskunft-bei-schufa-co-12756' }],
    near: ['switzerland', 'netherlands', 'france', 'poland-and-central-europe'],
  },
  {
    slug: 'france', name: 'France & Belgium', place: 'France or Belgium', demonym: 'French', currency: 'EUR', fx: ['EUR'], city: 'Paris', tz: 'Europe/Paris',
    salaried: 'Avis d’imposition, payslips and six months of bank statements', selfEmp: 'Kbis extract and certified company accounts (bilans)', bureau: 'Banque de France / National Bank of Belgium',
    credit: 'France has no personal credit score. Ask the Banque de France what it holds about you, and let your statements show that you pay on time.',
    lead: 'The UAE account you open for the loan has to be declared in France each year.',
    home: [
      ['Declare the UAE bank account', 'People who live in France declare every account they open, hold, use or close abroad, on form 3916 with the income tax return. The account your mortgage is paid from counts.'],
      ['The fine is per account', 'The French tax office lists €1,500 for each account you leave out, and €10,000 if the country does not exchange tax information with France.'],
    ],
    sources: [{ name: 'impots.gouv.fr: declaring foreign accounts', url: 'https://www.impots.gouv.fr/international-particulier/questions/declaring-foreign-bank-accounts-and-life-insurance-policies-held' }],
    near: ['switzerland', 'italy-spain', 'germany', 'uk'],
  },
  {
    slug: 'usa', name: 'United States', place: 'the United States', demonym: 'American', currency: 'USD', fx: ['USD'], city: 'New York', tz: 'America/New_York',
    salaried: 'W-2, Form 1040 returns and six months of bank statements', selfEmp: 'Form 1120 or Schedule K-1 and statements prepared by a CPA', bureau: 'Experian / Equifax / TransUnion US',
    credit: 'AnnualCreditReport.com is the only site the law allows for free reports. You can check each of the three agencies once a week.',
    lead: 'The dirham is fixed to the dollar, so your payment stays the same in both currencies.',
    home: [
      ['Report your UAE account above $10,000', 'If all your accounts outside the US together pass $10,000 on any day of the year, you file an FBAR. The deposit resting in a UAE account for a week is enough.'],
      ['Rent goes on Schedule E', 'You report the rent and costs of a home abroad on Schedule E, with its address and country. Form 8938 is a separate form with higher limits.'],
      ['Banks ask for a W-9', 'UAE banks report the accounts of American customers to the US, so you fill in a Form W-9. We ask the bank first whether it accepts US persons, before you collect any papers.'],
    ],
    sources: [{ name: 'IRS: report of foreign bank accounts (FBAR)', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/report-of-foreign-bank-and-financial-accounts-fbar' }, { name: 'IRS: instructions for Schedule E', url: 'https://www.irs.gov/pub/irs-pdf/i1040se.pdf' }, { name: 'FTC: free weekly credit reports', url: 'https://consumer.ftc.gov/consumer-alerts/2023/10/you-now-have-permanent-access-free-weekly-credit-reports' }],
    near: ['canada', 'uk', 'brazil-and-latin-america', 'india'],
  },
  {
    slug: 'singapore', name: 'Singapore', place: 'Singapore', demonym: 'Singaporean', currency: 'SGD', fx: ['SGD'], city: 'Singapore', tz: 'Asia/Singapore',
    salaried: 'IRAS Notice of Assessment, CPF contribution history and six months of statements', selfEmp: 'ACRA business profile and two years of accounts', bureau: 'Credit Bureau Singapore',
    credit: 'Buy your report from Credit Bureau Singapore. IRAS and CPF records download as PDFs in English, so nothing needs translating.',
    lead: 'All your papers are already in English and can be downloaded in an hour.',
    home: [
      ['Income from abroad is generally not taxed', 'IRAS says overseas income that an individual receives in Singapore is not taxable and need not be declared. The exception is income that comes through a partnership in Singapore.'],
      ['Keep the CPF history', 'It shows your employer and salary month by month from an official source, which helps when a bank cannot call your employer.'],
    ],
    sources: [{ name: 'IRAS: income received from overseas', url: 'https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/what-is-taxable-what-is-not/income-received-from-overseas' }],
    near: ['hong-kong', 'australia', 'india', 'china'],
  },
  {
    slug: 'hong-kong', name: 'Hong Kong', place: 'Hong Kong', demonym: 'Hong Kong', currency: 'HKD', fx: ['HKD'], city: 'Hong Kong', tz: 'Asia/Hong_Kong',
    salaried: 'Salaries tax assessment, employer’s letter and six months of statements', selfEmp: 'Business registration certificate and audited accounts', bureau: 'TransUnion Hong Kong',
    credit: 'Order your personal report from TransUnion, and ask for it in English.',
    lead: 'Hong Kong taxes rent only on property in Hong Kong.',
    home: [
      ['No Hong Kong tax on Dubai rent', 'The Inland Revenue Department says rent is taxable only if the property is in Hong Kong. Rent from a Dubai home falls outside its property tax.'],
      ['An assessment proves your salary', 'The department’s salaries tax assessment shows a full year of income from an official source. Send the last two.'],
    ],
    sources: [{ name: 'Inland Revenue Department: where income is taxed', url: 'https://www.ird.gov.hk/eng/paf/bus_pft_tsp.htm' }],
    near: ['china', 'singapore', 'australia', 'uk'],
  },
  {
    slug: 'australia', name: 'Australia', place: 'Australia', demonym: 'Australian', currency: 'AUD', fx: ['AUD'], city: 'Sydney', tz: 'Australia/Sydney',
    salaried: 'ATO Notices of Assessment, payslips and six months of bank statements', selfEmp: 'ASIC company extract and accounts prepared by a chartered accountant', bureau: 'Equifax / Experian / illion',
    credit: 'Ask one of the three credit reporting bodies for your report. Your two latest Notices of Assessment are in myGov.',
    lead: 'The ATO wants to know about the rent now and about the gain when you sell.',
    home: [
      ['Declare the rent', 'Australian residents for tax declare rent from overseas homes under Other foreign income, in Australian dollars. Keep proof of any tax paid abroad, so you can claim the offset.'],
      ['Tax when you sell', 'Selling a home abroad can bring Australian capital gains tax. If you bought it before you became a resident, the ATO treats it as bought on the day you became one.'],
      ['The AUD 50,000 question', 'The tax return asks whether you held overseas assets worth AUD 50,000 or more. With a Dubai home, the answer is yes.'],
    ],
    sources: [{ name: 'ATO: foreign and worldwide income', url: 'https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/income-you-must-declare/foreign-and-worldwide-income/australian-resident-for-tax-purposes-foreign-and-worldwide-income' }],
    near: ['singapore', 'uk', 'hong-kong', 'south-africa'],
  },
  {
    slug: 'switzerland', name: 'Switzerland', place: 'Switzerland', demonym: 'Swiss', currency: 'CHF', fx: ['CHF'], city: 'Zurich', tz: 'Europe/Zurich',
    salaried: 'Lohnausweis, cantonal tax assessment and six months of bank statements', selfEmp: 'Commercial register extract and annual accounts', bureau: 'ZEK',
    credit: 'Ask ZEK what it holds about you, and order an extract from your local debt collection register (Betreibungsauszug).',
    lead: 'A home in Dubai does not add Swiss tax by itself, but it can raise your rate.',
    home: [
      ['List the home in your tax return', 'Zurich’s guide says every property must be declared, also those abroad. The tax office then separates the foreign part.'],
      ['It affects your rate', 'The federal portal ch.ch says a holiday home abroad is counted when your tax rate is set. Your income and assets in Switzerland can then be taxed at a higher rate.'],
      ['Cantons differ', 'Each canton has its own guide on how to value a home abroad. Losses on it do not lower your Swiss tax; in Zurich they only affect the rate.'],
    ],
    sources: [{ name: 'ch.ch: taxes on property', url: 'https://www.ch.ch/de/steuern-und-finanzen/steuerarten/immobiliensteuer/' }, { name: 'Canton of Zurich: tax questions from private people', url: 'https://www.zh.ch/de/steuern-finanzen/steuern/steuern-natuerliche-personen/steuerwissen-natuerliche-personen.html' }],
    near: ['germany', 'france', 'italy-spain', 'uk'],
  },
  {
    slug: 'netherlands', name: 'Netherlands', place: 'the Netherlands', demonym: 'Dutch', currency: 'EUR', fx: ['EUR'], city: 'Amsterdam', tz: 'Europe/Amsterdam',
    salaried: 'Jaaropgaaf, the income tax assessment and six months of payslips and statements', selfEmp: 'KVK extract and annual accounts (jaarrekening)', bureau: 'BKR',
    credit: 'View your record online at BKR and save it as a PDF. It lists your loans and any late payments.',
    lead: 'A second home abroad belongs in box 3 of your tax return.',
    home: [
      ['Report it in box 3', 'The Dutch tax office treats a second home abroad as an asset. You report its market value, empty and not rented out, on the date it sets for that tax year.'],
      ['No WOZ value for Dubai', 'A Dutch home uses the municipal WOZ value. A home abroad has none, so keep the purchase contract and the bank’s valuation as proof of the figure you use.'],
    ],
    sources: [{ name: 'Belastingdienst: second home', url: 'https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/vermogen_en_aanmerkelijk_belang/vermogen/wat_zijn_uw_bezittingen_en_schulden/uw_bezittingen/2e_woning' }],
    near: ['germany', 'france', 'sweden-norway-denmark', 'uk'],
  },
  {
    slug: 'qatar-kuwait', name: 'Qatar, Kuwait & Bahrain', place: 'Qatar, Kuwait or Bahrain', demonym: 'GCC', currency: 'QAR / KWD / BHD', fx: ['QAR', 'BHD'], city: 'Doha', tz: 'Asia/Qatar',
    salaried: 'Salary certificate from your employer and six months of bank statements', selfEmp: 'Commercial registration and audited accounts', bureau: 'Qatar Credit Bureau / Ci-Net / Benefit',
    credit: 'Ask the bureau where you live: the Qatar Credit Bureau, Ci-Net in Kuwait or Benefit in Bahrain.',
    lead: 'Citizens can own anywhere in Dubai; residents with another passport buy in the freehold areas.',
    home: [
      ['Two currencies never move', 'Qatar keeps its riyal at 3.64 to the US dollar and Bahrain its dinar at 0.376. The dirham is fixed at 3.6725, so your payment stays the same at home.'],
      ['Kuwait is close to fixed', 'The Kuwaiti dinar follows a group of currencies instead of the dollar alone. It moves a little, so ask your bank for the day’s rate before each large transfer.'],
      ['Citizens and residents are treated differently', 'The right to own in the whole emirate belongs to GCC nationals. Expats who live in these countries follow the same area rules as buyers from anywhere else.'],
    ],
    sources: [{ name: 'Qatar Central Bank: exchange rate policy', url: 'https://www.qcb.gov.qa/en/Pages/MonetaryPolicyTools.aspx' }, { name: 'Central Bank of Bahrain: monetary policy', url: 'https://www.cbb.gov.bh/monetary-policy/' }, { name: 'Dubai Law No. 7 of 2006 on property registration', url: 'https://dlp.dubai.gov.ae/Legislation%20Reference/2006/Law%20No.%20(7)%20of%202006.pdf' }],
    near: ['saudi-arabia', 'lebanon-and-jordan', 'egypt', 'turkey'],
  },
  {
    slug: 'italy-spain', name: 'Italy & Spain', place: 'Italy or Spain', demonym: 'Italian and Spanish', currency: 'EUR', fx: ['EUR'], city: 'Rome', tz: 'Europe/Rome',
    salaried: 'Modello 730 in Italy or the IRPF return in Spain, with payslips and statements', selfEmp: 'Company register extract (visura camerale or nota del registro mercantil) and accounts', bureau: 'Centrale dei Rischi and CRIF (IT) / CIRBE (ES)',
    credit: 'Both central banks give you your record free: the Centrale dei Rischi at the Banca d’Italia and CIRBE at the Banco de España.',
    lead: 'Italy taxes the value of homes abroad, and Spain wants a declaration above €50,000.',
    home: [
      ['Italy: a yearly tax of 1.06%', 'Residents pay IVIE on homes abroad: 1.06% of the value a year, normally the purchase cost, reduced for part-ownership and part-years. The home also goes in section RW of the return.'],
      ['Spain: Modelo 720 by 31 March', 'If your property abroad is worth more than €50,000 in total, you declare it between 1 January and 31 March of the next year. You file again only when the value has grown by more than €20,000.'],
    ],
    sources: [{ name: 'Agenzia delle Entrate: IVIE rate and base', url: 'https://www.agenziaentrate.gov.it/portale/schede/pagamenti/imposta-sul-valore-degli-immobili-estero-ivie/base-imponibile-e-aliquota-scheda-ivie' }, { name: 'Agencia Tributaria: Modelo 720', url: 'https://sede.agenciatributaria.gob.es/Sede/procedimientoini/GI34.shtml' }, { name: 'Banca d’Italia: access to the Centrale dei Rischi', url: 'https://www.bancaditalia.it/servizi-cittadino/servizi/accesso-cr/' }],
    near: ['france', 'switzerland', 'germany', 'brazil-and-latin-america'],
  },
  {
    slug: 'cis-kazakhstan', name: 'Kazakhstan & CIS', place: 'Kazakhstan or a CIS country', demonym: 'Kazakh and CIS', currency: 'KZT / USD', fx: ['USD'], city: 'Almaty', tz: 'Asia/Almaty',
    salaried: 'Employment contract, income certificate and six months of statements, translated', selfEmp: 'Company charter and audited accounts, translated', bureau: 'First Credit Bureau',
    credit: 'In Kazakhstan, order your report from the First Credit Bureau. Elsewhere, ask the national credit bureau.',
    lead: 'Banks look closely at where the money comes from, so the paper trail matters more than the salary.',
    home: [
      ['Declare property abroad in Kazakhstan', 'Residents who own a home abroad report it in the declaration of assets and liabilities, form 250.00. Foreign property goes in annex 1. Check the dates and limits for the current year.'],
      ['Show where the deposit came from', 'Keep the sale contract, dividend decision or savings history behind the money. A bank that cannot follow it will stop the file, however good your income is.'],
      ['Ask about your country first', 'Each bank keeps its own list of countries and it changes. We ask before you pay for translations.'],
    ],
    sources: [{ name: 'State Revenue Committee of Kazakhstan: form 250.00', url: 'https://kgd.gov.kz/sites/default/files/pages/250_fno_rus.pdf' }],
    near: ['turkey', 'poland-and-central-europe', 'china', 'germany'],
  },
  {
    slug: 'china', name: 'Mainland China', place: 'mainland China', demonym: 'Chinese', currency: 'CNY', fx: ['CNY'], city: 'Shanghai', tz: 'Asia/Shanghai',
    salaried: 'Individual income tax record, employer’s letter and six months of statements', selfEmp: 'Business licence and audited accounts', bureau: 'PBOC Credit Reference Center',
    credit: 'The central bank’s Credit Reference Center gives you your report free twice a year, online or at a counter.',
    lead: 'The deposit has to come from money you already hold outside mainland China.',
    home: [
      ['The yearly USD 50,000 is not for homes', 'Each person can buy foreign currency worth USD 50,000 a year with little paperwork. The exchange authority says it may not be used to buy property abroad.'],
      ['Use money that is already abroad', 'Salary, dividends or savings you earned and kept outside mainland China can pay the deposit. Have statements that show their source.'],
      ['Do not borrow other people’s limits', 'The authority puts people who break the rules on a watch list and takes away their yearly allowance for that year and the next two.'],
    ],
    sources: [{ name: 'State Administration of Foreign Exchange, Xiamen: guide for individuals', url: 'https://www.safe.gov.cn/xiamen/file/file/20211022/f4794075e84e40dd9394be523a52731b.pdf' }, { name: 'PBOC Credit Reference Center: questions', url: 'https://www.pbccrc.org.cn/zxfw/qy/jd/20250319/d6ea186122ae42b198dfd65eedb57a40.html' }],
    near: ['hong-kong', 'singapore', 'cis-kazakhstan', 'australia'],
  },
  {
    slug: 'turkey', name: 'Turkey', place: 'Turkey', demonym: 'Turkish', currency: 'TRY', fx: ['TRY', 'USD'], city: 'Istanbul', tz: 'Europe/Istanbul',
    salaried: 'SGK employment record, tax record and six months of statements', selfEmp: 'Tax certificate (vergi levhası), trade registry record and audited accounts', bureau: 'KKB / Findeks',
    credit: 'Download the Findeks report, which carries your score, and have it translated.',
    lead: 'A lira salary has to carry a payment that is tied to the dollar.',
    home: [
      ['Your bank reports large transfers', 'Turkish banks tell the central bank about transfers abroad above USD 50,000, within 30 days. It is the bank’s job, not yours, but have the sale contract ready when it asks.'],
      ['Plan for a weaker lira', 'The payment is in dirhams, which follow the dollar. Test your budget with a lira that has lost a third of its value, not only with today’s rate.'],
    ],
    sources: [{ name: 'Turkish Treasury: communiqué on Decree No. 32', url: 'https://ms.hmb.gov.tr/uploads/2025/07/Turk-Parasi-Kiymetini-Koruma-Hakkinda-32-Sayili-Karara-Iliskin-Teblig-d2e065a8155e81ed.pdf' }],
    near: ['cis-kazakhstan', 'egypt', 'lebanon-and-jordan', 'germany'],
  },
  {
    slug: 'egypt', name: 'Egypt', place: 'Egypt', demonym: 'Egyptian', currency: 'EGP', fx: ['USD'], city: 'Cairo', tz: 'Africa/Cairo',
    salaried: 'Employer’s certificate, tax confirmation and six months of statements', selfEmp: 'Commercial register, tax card and audited accounts', bureau: 'I-Score',
    credit: 'Request your I-Score report yourself, so you see it before the bank does.',
    lead: 'The hard part is foreign currency, so settle that before you look at homes.',
    home: [
      ['Start with your own bank', 'Ask in writing how much foreign currency it can send, for a property purchase and by which date. Do this before you pay a booking deposit in Dubai.'],
      ['Income in dollars helps', 'If part of your salary is paid in dollars or another strong currency, show it on its own. A bank here can count less of an income in a currency that moves a lot.'],
      ['Compare a finished home with a payment plan', 'A mortgage needs the whole deposit at once. A developer’s plan spreads it over years, which can suit a buyer who changes money in small amounts.'],
    ],
    sources: [],
    near: ['saudi-arabia', 'lebanon-and-jordan', 'turkey', 'nigeria-and-kenya'],
  },
  {
    slug: 'pakistan', name: 'Pakistan', place: 'Pakistan', demonym: 'Pakistani', currency: 'PKR', fx: ['USD'], city: 'Karachi', tz: 'Asia/Karachi',
    salaried: 'FBR tax returns, employer’s letter and six months of statements', selfEmp: 'NTN certificate, SECP filings and audited accounts', bureau: 'State Bank eCIB / Tasdeeq',
    credit: 'Ask for your personal report from the State Bank’s eCIB or from a private bureau such as Tasdeeq.',
    lead: 'A home abroad has to appear in your FBR statement of foreign assets.',
    home: [
      ['Foreign assets of USD 100,000 or more', 'Residents with foreign assets worth USD 100,000, or foreign income of USD 10,000 a year, file a foreign income and assets statement with the FBR. A Dubai home passes that line.'],
      ['Sending the money', 'Ask your bank which State Bank permission covers a property purchase abroad, and get the answer in writing. We could not find a general permission on the State Bank’s website.'],
      ['Pakistanis working abroad', 'If you live and earn in a third country, you use that country’s papers and bank instead. Pakistani citizenship alone does not decide the loan.'],
    ],
    sources: [{ name: 'Federal Board of Revenue: section 116A', url: 'https://www.fbr.gov.pk/section-116A/152720' }],
    near: ['india', 'saudi-arabia', 'uk', 'qatar-kuwait'],
  },
  {
    slug: 'lebanon-and-jordan', name: 'Lebanon & Jordan', place: 'Lebanon or Jordan', demonym: 'Lebanese and Jordanian', currency: 'JOD / USD', fx: ['JOD', 'USD'], city: 'Amman', tz: 'Asia/Amman',
    salaried: 'Salary certificate and six months of bank statements', selfEmp: 'Commercial registration and two years of audited accounts', bureau: 'CRIF Jordan / Banque du Liban',
    credit: 'In Jordan, ask CRIF Jordan for your report. In Lebanon, ask your bank for a letter that confirms your loans and payments.',
    lead: 'Jordan’s dinar is tied to the dollar, like the dirham. In Lebanon it matters which bank account holds the money.',
    home: [
      ['Jordan: a steady exchange rate', 'The dinar has been held at about 0.71 to the US dollar for decades, so a payment in dirhams costs about the same in dinars every month.'],
      ['Lebanon: can your bank send it?', 'Check that the account can transfer dollars abroad before you promise a deposit. Money held outside Lebanon is far simpler to use.'],
      ['Working in the Gulf?', 'Many buyers from both countries earn in the UAE or Saudi Arabia. If you hold a UAE residence visa, you apply as a resident and can borrow up to 80%.'],
    ],
    sources: [],
    near: ['saudi-arabia', 'egypt', 'turkey', 'qatar-kuwait'],
  },
  {
    slug: 'south-africa', name: 'South Africa', place: 'South Africa', demonym: 'South African', currency: 'ZAR', fx: ['ZAR'], city: 'Johannesburg', tz: 'Africa/Johannesburg',
    salaried: 'IRP5, ITA34 assessment and six months of payslips and statements', selfEmp: 'CIPC registration and two years of signed accounts', bureau: 'TransUnion / Experian SA',
    credit: 'The law gives you one free report a year from every registered credit bureau.',
    lead: 'The yearly allowance you can send abroad without tax clearance doubled to R2 million in 2026.',
    home: [
      ['R2 million without a tax PIN', 'Each adult can send up to R2 million abroad in a calendar year under the single discretionary allowance, with no tax clearance. It was R1 million until 2026.'],
      ['Another R10 million with one', 'Above that, SARS issues a tax compliance PIN for an approved international transfer, for up to R10 million a year. Apply before you sign, because your bank needs the PIN first.'],
      ['Two calendar years', 'The allowance starts again in January. A deposit in December and costs in January can use two years, and a couple has two allowances.'],
    ],
    sources: [{ name: 'SARS: Budget 2026 questions and answers', url: 'https://www.sars.gov.za/about/sars-tax-and-customs-system/budget/budget-2026-frequently-asked-questions/' }, { name: 'South African Reserve Bank: Exchange Control Circular 7/2026', url: 'https://www.resbank.co.za/content/dam/sarb/what-we-do/financial-surveillance/financial-surveillance-documents/2026/7-2026.pdf' }],
    near: ['nigeria-and-kenya', 'uk', 'australia', 'india'],
  },
  {
    slug: 'nigeria-and-kenya', name: 'Nigeria & Kenya', place: 'Nigeria or Kenya', demonym: 'Nigerian and Kenyan', currency: 'NGN / KES', fx: ['USD'], city: 'Nairobi', tz: 'Africa/Nairobi',
    salaried: 'Employer’s letter, tax clearance certificate and six months of statements', selfEmp: 'CAC or BRS company filings and two years of audited accounts', bureau: 'CRC / Metropol / TransUnion',
    credit: 'In Kenya you can have one free report a year from any licensed bureau. In Nigeria, ask a bureau such as CRC for yours.',
    lead: 'Each UAE bank keeps its own list of countries it accepts, so we ask about yours before anything else.',
    home: [
      ['Kenya: papers above USD 10,000', 'The central bank’s guidelines ask banks for documents on foreign exchange deals of USD 10,000 or more. Have the sale contract and proof of income ready when you ask for the transfer.'],
      ['Nigeria: Form A', 'Foreign currency from the official market needs a Form A through your bank. Ask whether it covers a property purchase before you rely on that route.'],
      ['Dollar accounts make it easier', 'If you already hold dollars, show six months of statements for that account. It answers the two questions a bank asks first: whose money it is and where it came from.'],
    ],
    sources: [{ name: 'Central Bank of Kenya: foreign exchange guidelines', url: 'https://www.centralbank.go.ke/wp-content/uploads/2016/08/foreignexchangeguidelines.pdf' }, { name: 'Central Bank of Nigeria: Foreign Exchange Manual', url: 'https://www.cbn.gov.ng/Out/2026/CCD/The%20new%20Forex%20Manual%20-%204th%20Edition.pdf' }],
    near: ['south-africa', 'egypt', 'uk', 'india'],
  },
  {
    slug: 'sweden-norway-denmark', name: 'Sweden, Norway & Denmark', place: 'Sweden, Norway or Denmark', demonym: 'Nordic', currency: 'SEK / NOK / DKK', fx: ['SEK', 'NOK', 'DKK'], city: 'Stockholm', tz: 'Europe/Stockholm',
    salaried: 'Yearly tax assessment, payslips and six months of statements', selfEmp: 'Company register extract and two years of annual reports', bureau: 'UC (SE) / Experian (NO, DK)',
    credit: 'Ask UC in Sweden or Experian in Norway and Denmark for the data they hold about you.',
    lead: 'All three tax offices want to know about a home abroad, each in its own way.',
    home: [
      ['Sweden', 'Rent from a home abroad, and the profit when you sell it, goes in your Swedish return. The tax agency says it is exempt only in exceptional cases.'],
      ['Norway', 'You list the home’s value in your return. Income from renting it out is generally taxable in Norway.'],
      ['Denmark', 'You pay Danish property value tax on a home abroad, just as you would on one in Denmark. It goes in your tax assessment under box 491.'],
    ],
    sources: [{ name: 'Skatteverket: declaring your foreign income', url: 'https://www.skatteverket.se/servicelankar/otherlanguages/inenglishengelska/individualsandemployees/declaringtaxesforindividuals/howtofileyourtaxreturn/declaringyourforeignincomefortaxation.4.676f4884175c97df41930b7.html' }, { name: 'Skatteetaten: property abroad', url: 'https://www.skatteetaten.no/en/person/foreign/are-you-intending-to-work-in-norway/the-tax-return/property-abroad/' }, { name: 'Skat: non-Danish property', url: 'https://skat.dk/en-us/individuals/property/non-danish-property' }],
    near: ['netherlands', 'germany', 'uk', 'poland-and-central-europe'],
  },
  {
    slug: 'poland-and-central-europe', name: 'Poland & Central Europe', place: 'Poland or Central Europe', demonym: 'Central European', currency: 'PLN / CZK / EUR', fx: ['PLN', 'CZK', 'EUR'], city: 'Warsaw', tz: 'Europe/Warsaw',
    salaried: 'PIT return, employment contract and six months of statements', selfEmp: 'KRS or CEIDG extract and two years of accounts', bureau: 'BIK (PL) / BRKI (CZ)',
    credit: 'Order your report from BIK in Poland or BRKI in the Czech Republic, and have it translated.',
    lead: 'Poland has a tax treaty with the UAE, which decides how your rent is taxed.',
    home: [
      ['There is a tax treaty', 'Poland and the UAE signed a double tax treaty in 1993 and changed it in 2013. It sets how Polish residents are taxed on income from the UAE.'],
      ['Rent can count in Poland', 'The Polish tax portal says rent from a home abroad can be taxed where the home is and in Poland, depending on the treaty. Ask a Polish tax adviser which form to use.'],
      ['Order translations together', 'PIT returns, the contract and the register extract each need a certified translation. One translator for the whole file keeps names and figures the same.'],
    ],
    sources: [{ name: 'podatki.gov.pl: list of tax treaties', url: 'https://www.podatki.gov.pl/podatkowa-wspolpraca-miedzynarodowa/wykaz-umow-o-unikaniu-podwojnego-opodatkowania' }],
    near: ['germany', 'cis-kazakhstan', 'sweden-norway-denmark', 'italy-spain'],
  },
  {
    slug: 'brazil-and-latin-america', name: 'Brazil & Latin America', place: 'Brazil or Latin America', demonym: 'Brazilian and Latin American', currency: 'BRL / MXN / USD', fx: ['BRL', 'MXN', 'USD'], city: 'São Paulo', tz: 'America/Sao_Paulo',
    salaried: 'IRPF return, payslips and six months of statements', selfEmp: 'CNPJ record and two years of audited accounts', bureau: 'Serasa Experian / Buró de Crédito',
    credit: 'Ask Serasa in Brazil or Buró de Crédito in Mexico for your report, and have it translated.',
    lead: 'Brazil’s central bank wants to know about assets abroad from USD 1 million.',
    home: [
      ['Brazil: declare from USD 1 million', 'If you hold USD 1 million or more abroad on 31 December, you file the CBE declaration with the central bank between 15 February and 5 April.'],
      ['The full value counts', 'A home bought with a mortgage counts at its whole value, not at what you have paid so far. A large flat in Dubai can pass the line on its own.'],
      ['Allow for the distance', 'Dubai is seven hours ahead of São Paulo and ten ahead of Mexico City. A call at 8 in the morning in São Paulo is 3 in the afternoon here.'],
    ],
    sources: [{ name: 'gov.br: declaring Brazilian capital abroad', url: 'https://www.gov.br/pt-br/servicos/preencher-declaracao-de-capitais-brasileiros-no-exterior' }, { name: 'Banco Central do Brasil: CBE manual', url: 'https://www.bcb.gov.br/content/estabilidadefinanceira/cambiocapitais/Manuais_CBE/Manual_CBE_a_partir_de_2017.pdf' }],
    near: ['usa', 'italy-spain', 'canada', 'south-africa'],
  },
];
