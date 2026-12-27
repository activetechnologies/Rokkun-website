/**
 * What Rokkun charges, in US dollars (Akshay, 27 Dec 2026). "Ask our AI anything" answers from these lines (worker/guide.ts) and converts them to the currency of the
 * visitor's country. `page` is where such an answer leads. A price changes here first, then on every page that names it.
 */
export const prices = {
  page: '/insights/guides/software-development-rates#price',
  /** Said as it stands when an hourly question was matched with a saved price for a month. */
  hourly: 'AI engineering costs $50 to $75 an hour, all other engineering $35 to $50.',
  lines: [
    'What Rokkun itself charges:',
    'AI engineering costs $50 to $75 an hour.',
    'All other engineering (software, data, cloud, DevOps, QA, security) costs $35 to $50 an hour.',
    'Hourly work is booked by the day, and a day has 8 hours, so 8 hours is the minimum.',
    'Fixed-cost projects start at $10,000. We take no smaller one at a fixed cost.',
    'Outcome-based projects start at a retainer of $1,500 a month.',
  ],
};
