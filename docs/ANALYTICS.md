# Counting visits: Google Analytics

The live site counts visits with Google Analytics 4: account TechActive, property rokkun.io, web stream "rokkun.io website". The previous rokkun.io had no tracking that
could be found, so its numbers start with this one. Staging and previews never count, because only a production build carries the number of the property.

| Part | File |
|---|---|
| Number of the property, words of the question | `src/content/site/visits.ts` |
| The question's markup and the script tag | `src/components/site/Visits.tsx`, in every page through `PageShell` |
| Who is asked, loading Google's script, the answer | `assets/js/site/visits.js` |
| Look | `assets/ds/st-visits.css`, dark in `assets/ds/st-dark.css`; rules in [STYLE.md](STYLE.md), "Cookie question" |
| Which countries are asked | `GET /api/visit` in `worker/index.ts` |
| Tests | `tests/visits.spec.ts` |

- **Asked first:** the European Economic Area, the UK and Switzerland, and visitors whose country is unknown. Nothing from Google loads before they accept.
- **Elsewhere** counting starts by itself. A browser that sends Global Privacy Control is not counted. If `/api/visit` does not answer, nobody is counted.
- **Change of mind:** "Cookie settings" in the footer opens the question on every page. Decline stops the counting and removes the `_ga` cookies.
- **Speed:** Google's script loads on the visitor's first move, or 2.5 seconds after the page. Someone who leaves sooner without a move is not counted.
- **Advertising** features are off in the script. They are sent with `gtag('set', …)`, because our property ignores them in `gtag('config', …)`. Leave Google signals off in Google Analytics too, and data retention at 2 months for events and 14 months for users: the Privacy page says so.
- **See the question on staging:** add `?cookies=ask` to any address.

## The visit note

Our own note of a visitor's visits, so that an enquiry says how they found us and what they read (Akshay, 25 Dec 2026). It has its own yes in the cookie question,
because consent is given for each purpose. Outside the countries that must be asked it starts by itself, unless the browser sends Global Privacy Control.

- **In the browser:** `rk-visit` in local storage: a random number, first page and date, source (campaign or the other website's name), visits, pages. A page counts after five
  seconds in view, a new visit starts after half an hour. Nothing is sent before an enquiry.
- **With an enquiry or a white paper request:** a form adds `visit: window.rkVisit ? window.rkVisit() : null` (`rkVisit('paper')` for a white paper: a yes from before 30 Dec 2026, without `paper`, did not cover it). The Worker keeps only pages from `src/config/routes.ts` and adds their names.
- **When they come back:** the browser sends the number and the pages of that visit to `POST /api/visit`. Deskmate adds them to the lead, counts an interest level and emails the
  lead's owner, at most once a day (`apps/crm/src/visits.js` there). A browser that Deskmate does not know stops sending.
- **Taken back:** Decline deletes the note, and Deskmate forgets the browser and its later visits, also in the lead's timeline.
- **A yes from before 26 Dec 2026** did not cover return visits: the answer has no `back`, so the note gets no number and tells nothing later.
- **On staging** it is kept only after a yes: open any address with `?cookies=ask`. Safari may delete it after seven days without a visit.

Change the Privacy page (`src/content/legal/privacy.ts`) in the same pull request as anything here.
