/**
 * Counting visits with Google Analytics, and the visit note that comes with an enquiry: the number of our property, and the words of the cookie question
 * (docs/ANALYTICS.md).
 * The question comes from js/site/visits.js. Keep the Privacy page (src/content/legal/privacy.ts, "Cookies") in step with it.
 */
export const visits = {
  /** The web stream "rokkun.io website" in Google Analytics, account TechActive. Only the live site uses it. Not a secret. */
  measurementId: 'G-T7LW13DEK3',
  title: 'May we remember your visit?',
  text: 'Google Analytics cookies count visits. A note in your browser keeps the pages you read. We see it only if you send us an enquiry or ask for a white paper, and then also when you come back.',
  policy: 'Read the privacy policy',
  /** Opens the two choices one by one. A yes has to be possible for each purpose alone. */
  choose: 'Choose',
  choices: { count: 'Count my visits with Google Analytics', note: 'Keep a note of my visits for my enquiry or white paper request' },
  save: 'Save',
  no: 'Decline',
  yes: 'Accept',
  /** The link at the foot of every page that opens the question again. */
  settings: 'Cookie settings',
};
