# Contact form

`/contact` is a static page. The form has three server steps in `worker/index.ts`, which Cloudflare runs only for `/api/*`. The jobs on Careers come through the same Worker: [CAREERS.md](CAREERS.md).

| Step | Address | What it does | Without it |
|---|---|---|---|
| Read | `POST /api/enquiry/read` | Deskmate has Claude read the message and returns the need, industry, timing, a one-line summary and one question with answers to tap. Nothing is stored by the site. | The page uses its own rules (`form` in `src/content/pages/contact.ts`). Visitors see no error. |
| Pages while typing | `POST /api/find` | In the drawer "Where to next?" on phones. Our own index of every section (`tools/build/search-index.ts`, `worker/search.ts`). No AI, nothing is stored. | No pages while typing. |
| Ask our AI | `POST /api/guide` | The same field, sent. Deskmate's `answer` has Claude answer in one line from the eight best sections (`worker/guide.ts`). Our code drops an answer with a number that stands in none of the sections it names. Prices in the visitor's currency (`worker/prices.ts`). A question that nothing on the site answers is kept in Deskmate (Website CMS, AI search), reworded and without who asked; an answer saved there comes back as `saved` and is said word for word, only its price converted. The site itself stores nothing. `tools/checks/ask-guide.ts` asks about 150 questions and counts the right answers. | The pages that our search finds, without an answer, and not called AI. |
| Check | `POST /api/enquiry/check` | Asks public DNS (Cloudflare) whether the email address's domain can receive mail. Only the domain is looked up. It cannot tell whether the person's own mailbox exists. Also returns the visitor's country when the browser cannot tell. | The address is accepted on its spelling alone. |
| Send | `POST /api/enquiry` | Checks the form and hands it to Deskmate, which emails it to Rokkun with the visitor as the reply address. | Staging shows the last screen and says that nothing was sent. Production says it failed and shows the phone number. |

Applications from `/careers` use the Send step too, with the need `Job application`. The Worker then adds `to` with the address in `CAREERS_INBOX`
(`wrangler.jsonc`), so Deskmate tells HR instead of the enquiries inbox, and `application`: the job's id, the link, the note,
the fit the matcher showed (or null) and whether to keep the profile. Deskmate saves the application and the CV in Jobs. The message still says the same in words,
so an older Deskmate can read it too.

Job seekers are recognised from their words or their file and go to Careers with what they wrote. That text stays in their browser tab.

## How it is connected

The Worker calls Deskmate (`DESKMATE_URL` in `wrangler.jsonc`), server to server. Deskmate already has the Claude key and the email service
(Resend), so the site needs no key of its own for either and no paid Cloudflare plan. The other side is `apps/deskmate/src/website.js` in the
Deskmate repository, including the wording of the emails and the instructions to Claude.

To turn it on, make one random password of 32 characters or more and save it in two places. Never put it in this repo, in chat or in the page.

1. Deskmate, Settings, Integrations, Website contact form: Shared key. The same card can change the inbox that receives enquiries.
2. Cloudflare, the `rokkun-website` Worker, Settings, Variables and Secrets: `DESKMATE_KEY`, type Secret.

### Confirmation email and bounce alerts

Deskmate sends each visitor a short automatic confirmation that never repeats what they typed, at most 40 a day. It then looks each one up in
Resend, and if it bounced, emails the enquiries inbox once with the visitor's phone number. The lookups need a Resend key with full access. The
card in Deskmate says when the key can only send.

In production set `SITE_ENV` to `production` in `wrangler.jsonc`.

## The short form: service pages, guides and phones

`src/components/shared/AskForm.tsx` uses the same Read and Send steps, with no file, country or company. The message ends with the name of the page or guide, so that the
email shows where the enquiry came from. It stands in three places, never twice on one page:

- in the next step section of the 17 For enterprises and For tech startups pages, on a computer (`NextStep.tsx`);
- at the end of every guide (`src/components/pages/guides/Enquiry.tsx`);
- in a drawer behind Get in touch in the chapter bar, at 980px and below (`AskDrawer.tsx`). If the script does not run, the button leads to `/contact`.

What it asks on each page is in `src/content/site/ask.ts`. Behaviour and look: `assets/ds/st-ask.js` and `st-ask.css`.

## What comes with an enquiry without asking

| Field | From | When |
|---|---|---|
| `location`: city, region, country | Cloudflare's estimate from the connection (`request.cf`), added by the Worker. The browser shows no question. It can be the provider's city or a VPN's | every enquiry |
| `local_time`: the visitor's clock and time zone | the same | every enquiry |

Both are estimates and never replace the country a visitor chooses. Job applications carry neither. The email shows them once Deskmate knows the fields (`apps/deskmate/src/website.js`); until then it leaves them out.
Change the Privacy page in the same pull request as anything here.

## White papers

The forms on `/insights/white-papers` use the same Worker, key and Deskmate connection: `POST /api/paper` with the paper's `id`, name, company, address and the
tick box; the first three are required (Akshay, 30 Dec 2026). `src/lib/real-company.ts` refuses plain junk, such as "test" or "asdf"; a company that doesn't fit the address
still gets the paper, and Deskmate tags the lead "Check company". The approximate place, local time and visit note go along as with an enquiry, never the IP address.
The lead is marked "White paper download" in the CRM. The Worker accepts work addresses only (the same `personal` list as below), checks that the domain takes mail, and passes the paper's
`file`, `title` and the words about it from `src/content/pages/white-papers.ts` to Deskmate, which emails the PDF (`apps/deskmate/src/paper-email.js`). The email's
picture is `public/images/pages/white-papers/<id>.jpg`: make it for a new paper with `tools/images/paper-email.ts`.

The PDFs live in Deskmate, Documents, in the top folder **White papers**. This repository is public, so never add them here. To add a paper, upload it
to that folder, mark it "Shareable with customers", and put the name of the uploaded file in the paper's `file`. A paper that is missing or not marked is not sent,
and the visitor reads that it is not available yet. For a new edition, upload a new version of the same document; nothing changes here.

## Email, country and phone

- Misspelt, personal and temporary addresses are recognised in the browser from `form.details` in `src/content/pages/contact.ts`. Personal addresses are accepted, and the email to Rokkun marks them as Personal or Work.
- The country comes from the browser's time zone and sets the phone code. Both can be changed in a searchable list (`ds/st-tel.js`), and they can differ. The short form (`AskForm.tsx`) uses the same code and list for its phone number. Phone is preferred, not required.
- Calling codes and number lengths in `ds/st-tel.js` come from Google's libphonenumber data (December 2026).

## Limits and safety

- 8 requests a minute from one address to each step, only from our own pages, and a hidden field that catches bots.
- Files: PDF, Word or text up to 4 MB. They are attached to the email as they are, not scanned for viruses.
- The page and its scripts contain no email address. Errors in the logs carry a code only, never what a visitor wrote.
- Claude's answer is checked against our own lists before the page uses it, and the visitor can remove anything it got wrong.

## Try it locally

`npm run build && npx wrangler dev`, with any secrets in `.dev.vars` (ignored by git). Tests: `npx playwright test tests/contact.spec.ts`.
