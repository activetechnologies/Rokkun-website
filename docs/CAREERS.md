# Careers

The jobs on `/careers` are written, paused, ordered and closed in Deskmate, Jobs. Nothing about a single job is kept in this repository.
`tests/fixtures/jobs.json` holds the first twelve, for the tests only. Visitors never see them from there.

## How a job reaches the page

1. The page asks `GET /api/jobs` (`assets/js/pages/careers/03-careers.js`).
2. The Worker (`worker/jobs.ts`) answers from its memory for 45 seconds, then asks Deskmate, `POST /api/website/jobs`, with the same key as the contact form.
   A change in Deskmate therefore shows on the site within about a minute, without a build.
3. The live site has no key of its own, so its Worker asks the staging Worker (`FORMS` in `wrangler.jsonc`), as its forms do.

| When | What visitors see |
|---|---|
| Deskmate does not answer within 4 seconds | the last list it gave, from Cloudflare KV (`JOBS` in `wrangler.jsonc`, key `jobs`) or the Worker's memory |
| There is no list at all (the answer then says `known: false`), or the page waits longer than 6 seconds | "No open roles right now", with a button to send a CV |
| No job is open | the same |
| A link such as `/careers#role-data` to a job that is closed | a line that says so, above the jobs that are open |

The preview address of a branch has no key, so it always shows "No open roles right now". `npx tsx tests/server.ts` shows the exported site with the twelve test jobs on
http://localhost:4400.

The page writes every job as plain text. A skill or team it does not know is left out of the matcher and the filter, and the job still shows.

## The order of the first release

Deskmate first, because without its Jobs the page has no roles at all. Then staging (`main`): open `/api/jobs` there and see the jobs. Then the live site, which asks staging.
The privacy policy describes Deskmate's Jobs too, so its new words go live in the same order.

## Cloudflare KV

`kv_namespaces` has no `id`: Wrangler creates the store at the first deploy and links it to the Worker. If that deploy fails on it, create a KV namespace in
Cloudflare by hand and add its `id`. When the live Worker gets its own `DESKMATE_KEY`, give `env.production` the same `kv_namespaces` line: it is not inherited.

## Skills

The matcher knows the skills in `02-careers-data.js`. Deskmate offers the same keys (`shared/job-skills.js` there). Add a new skill in both.

## Switching it off

Set `JOBS_SOURCE` to `off` in `wrangler.jsonc` (staging and `env.production`) and deploy. Careers then invites people to send their CV, and applications still arrive.

## Applications

They use the Send step of the contact form: [CONTACT-FORM.md](CONTACT-FORM.md). What is stored, where and for how long is in the privacy policy
(`src/content/legal/privacy.ts`). Change both together.

Tests: `npx playwright test tests/jobs-api.spec.ts tests/careers.spec.ts`.
