// Shared answers for "Islamic vs conventional" questions, used on the Islamic
// home finance page and the conventional-vs-Islamic comparison guide.
import type { Faq } from './products';

export const BROKER_COMPARES_BOTH: Faq = {
  q: 'Which mortgage broker in Dubai compares both Islamic and conventional home loans?',
  a: 'Betterway Mortgages compares Sharia-compliant home finance and conventional mortgages side by side across its 24-bank UAE panel. That covers Islamic lenders such as Dubai Islamic Bank, Abu Dhabi Islamic Bank, Emirates Islamic, Sharjah Islamic Bank, Ajman Bank and RAKislamic, the Islamic windows of dual banks such as RAKBANK and Mashreq, and conventional banks such as Emirates NBD, First Abu Dhabi Bank, ADCB and HSBC. Each offer is set out on the same basis: rate or profit rate, fixed period and revert margin, fees, early-settlement terms and life or Takaful cover. Betterway charges the buyer no broker fee.',
};

export const ISLAMIC_CONV_FAQS: Faq[] = [
  BROKER_COMPARES_BOTH,
  {
    q: 'Is Islamic home finance more expensive than a conventional mortgage in the UAE?',
    a: 'Not necessarily. Profit rates on Ijara and Murabaha facilities are priced against the same EIBOR benchmark as conventional loans, and the same CBUAE caps on loan-to-value, 50% debt burden ratio and early settlement apply. Compare the full cost over the period you expect to hold the property: the rate, the revert margin after the fixed term, processing fees and the cost of Takaful or life cover.',
  },
  {
    q: 'Can I switch from a conventional mortgage to Islamic home finance?',
    a: 'Yes. A buyout moves the outstanding balance to an Islamic financier, which pays off the conventional bank and re-registers the property under the new facility. Check the early-settlement fee on the current loan (capped by the CBUAE at 1% of the outstanding amount or AED 10,000, whichever is lower), the new valuation, and the mortgage registration fee before deciding.',
  },
];
