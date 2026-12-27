/** The currencies of the payback calculators. Rates are fixed here, because what a visitor types never leaves the page; when you change one, change all of them. Last set on 25 Dec 2026 (Wise, mid-market); the page shows no date (Akshay). */
export const currencies = {
  INR: { sign: '₹', name: 'Indian rupee', rupees: 1 },
  USD: { sign: 'US$', name: 'US dollar', rupees: 92.88 },
  AUD: { sign: 'A$', name: 'Australian dollar', rupees: 60.56 },
  EUR: { sign: '€', name: 'Euro', rupees: 99.42 },
  AED: { sign: 'AED\u00a0', name: 'UAE dirham', rupees: 25.29 },
  GBP: { sign: '£', name: 'British pound', rupees: 118.8 },
};
export type Currency = keyof typeof currencies;

/** Every calculator offers these four. A guide in another currency, such as the one for the UK, offers its own first. */
export const offered: Currency[] = ['INR', 'USD', 'AUD', 'EUR'];

export const currencyWords = { label: 'Currency', help: 'Converted at approximate rates.' };
