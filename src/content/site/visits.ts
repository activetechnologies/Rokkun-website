/**
 * Counting visits with Google Analytics: the number of our property, and the words of the cookie question (docs/ANALYTICS.md).
 * The question comes from js/site/visits.js. Keep the Privacy page (src/content/legal/privacy.ts, "Cookies") in step with it.
 */
export const visits = {
  /** The web stream "rokkun.io website" in Google Analytics, account TechActive. Only the live site uses it. Not a secret. */
  measurementId: 'G-T7LW13DEK3',
  title: 'May we count your visit?',
  text: 'Google Analytics cookies show us which pages people read, so we can improve them. You can change your answer at any time.',
  policy: 'Read the privacy policy',
  no: 'Decline',
  yes: 'Accept',
  /** The link at the foot of every page that opens the question again. */
  settings: 'Cookie settings',
};
