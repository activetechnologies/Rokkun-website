# Contact form

`/contact` is a static page. The form needs three server steps, both in `worker/index.ts`, which Cloudflare runs only for `/api/*`.

| Step | Address | What it does | Without it |
|---|---|---|---|
| Read | `POST /api/enquiry/read` | Claude reads the message and returns the need, industry, timing, a one-line summary and one question with answers to tap. Nothing is stored by the site. | The page uses its own rules (`form` in `src/content/pages/contact.ts`). Visitors see no error. |
| Check | `POST /api/enquiry/check` | Asks public DNS (Cloudflare) whether the email address's domain can receive mail. Only the domain is looked up. It cannot tell whether the person's own mailbox exists. Also returns the visitor's country when the browser cannot tell. | The address is accepted on its spelling alone. |
| Send | `POST /api/enquiry` | Checks the form and emails it to Rokkun, with the visitor as the reply address. | Staging shows the last screen and says that nothing was sent. Production says it failed and shows the phone number. |

Job seekers are recognised from their words or their file and go to Careers with what they wrote. That text stays in their browser tab.

## Turning it on

Set these on the Worker in Cloudflare (Settings, Variables and Secrets, type Secret). Never put them in this repo, in chat or in the page.

| Name | Value |
|---|---|
| `ANTHROPIC_API_KEY` | A Claude API key from the Claude Console. Turns on the read step. |
| `CONTACT_TO` | The inbox that receives enquiries. |
| `CONTACT_FROM` | The sending address, on a domain set up for Cloudflare Email Sending. |

Then connect email: set the domain up under Email Sending in Cloudflare, uncomment `send_email` in `wrangler.jsonc` and deploy. The inbox
address must be verified there, or the account must be on a plan that can send to any address.
### Confirmation email and bounce alerts

Once email is connected, each visitor gets a short automatic confirmation (`confirmation` in `src/content/pages/contact.ts`). It never repeats
what they typed. Sending to visitors needs the Workers Paid plan; on the free plan only verified addresses can receive mail. Use a sending
address that is not a personal inbox for `CONTACT_FROM`, because visitors see it.

To be told when a confirmation bounces:

1. In Cloudflare, create two queues, `contact-mail-events` and `contact-mail-events-failed`.
2. On `contact-mail-events`, add an event subscription for Email Sending on the sending domain, with the events bounced, failed and rejected.
3. Uncomment `queues` in `wrangler.jsonc` and deploy. (A deploy fails if the queues do not exist yet.)

A bounce then sends one email to `CONTACT_TO` with the address and the reason.

In production set `SITE_ENV` to `production` in `wrangler.jsonc`.

## Email, country and phone

- Misspelt, personal and temporary addresses are recognised in the browser from `form.details` in `src/content/pages/contact.ts`. Personal addresses are accepted, and the email to Rokkun marks them as Personal or Work.
- The country comes from the browser's time zone and sets the phone code. Both can be changed in a searchable list (`01-picker.js`), and they can differ. Phone is preferred, not required.
- Calling codes and number lengths in `02-details.js` come from Google's libphonenumber data (December 2026).

## Limits and safety

- 8 requests a minute from one address to each step, only from our own pages, and a hidden field that catches bots.
- Files: PDF, Word or text up to 4 MB. They are attached to the email as they are, not scanned for viruses.
- The page and its scripts contain no email address. Errors in the logs carry a code only, never what a visitor wrote.
- Claude's answer is checked against our own lists before the page uses it, and the visitor can remove anything it got wrong.

## Try it locally

`npm run build && npx wrangler dev`, with any secrets in `.dev.vars` (ignored by git). Tests: `npx playwright test tests/contact.spec.ts`.

## Later: Deskmate

Only `send()` in `worker/index.ts` changes: post the same fields to Deskmate instead of, or as well as, the email.
