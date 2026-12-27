/** Words that every guide shares: the enquiry form at its end. Each guide has its own headline, question and example (`enquiry` in its content file). */
import { form } from './contact';

export const enquiry = {
  eyebrow: 'Your next step',
  note: 'We use your details only to reply to this enquiry.',
  privacy: 'Privacy policy',
  numbers: 'Your calculator numbers',
  removeNumbers: 'Take this out of my message',
  next: 'Continue',
  back: 'Change my message',
  yours: 'Your message',
  summary: form.summaryAi,
  answer: form.orType,
  name: 'Name',
  email: 'Work email',
  phone: 'Phone',
  optional: form.optional,
  send: 'Send enquiry',
  /** After sending: the lead-in to the page's white paper. */
  read: 'Worth reading in the meantime:',
  /** Last line of the email when the form stands on a service page. */
  fromPage: 'Sent from the page: {title}',
  /** The rest is for the script. `from` is the last line of the email to Rokkun, so that we see which guide brings enquiries. */
  script: {
    from: 'Sent from the guide: {title}',
    reading: form.reading,
    sending: form.sending,
    tooShort: 'Add a few words about it, so that we can pass this to the right specialist.',
    missing: form.missing,
    dead: form.details.dead,
    sent: form.sent,
    sentText: form.sentText,
    preview: form.preview,
    previewText: form.previewText,
    failed: form.failed,
    slow: form.slow,
    phone: form.phone,
    job: 'Are you applying for a job? Please use our Careers page, so that it reaches the right team.',
    jobLink: 'See open roles',
  },
};
