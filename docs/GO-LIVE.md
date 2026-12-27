# Go-live and the way back

The live site is a Worker of its own, `rokkun-website-live` (`env.production` in `wrangler.jsonc`), built from the branch `live`.
Staging stays the Worker `rokkun-website`, built from `main`. A merge to `main` therefore never changes the live site.

Nothing below happens before Akshay has reviewed staging and said go.

## Releases

Three pushes a day to `live`, at 2 PM, 6 PM and 10 PM India time (Akshay, 27 Dec 2026). Everything approved by then goes together. If nothing is ready, there is no push.

1. Build one combined version: `live` plus the approved changes, one commit for each change, so that one can be taken back alone.
2. Run every check on that combined version, not only on each change: `npm run check`, then CI by hand on its branch (Actions, CI, Run workflow), which runs all browser tests.
3. Look at the changed pages and at one page of each kind, on phone, tablet and computer, light and dark, against [STYLE.md](STYLE.md).
4. Hold back a change that breaks something, and check the rest again. No green result in time means the next push, never a push without it.
5. Push the tested commit itself at the set time, then check rokkun.io. If something is broken, revert that change at once.

An emergency is something broken for visitors on rokkun.io: a page that does not open, a form that does not send, content that is missing or unreadable. Its fix may go at any time, after the same checks as far as time allows.

## Before the day

1. Close the open facts in `src/content/site/company.ts`. The production build stops while one is open.
2. Compare the old site's sitemap (https://rokkun.io/sitemap.xml) with `src/config/redirects.ts` again.
3. Write down the DNS records of rokkun.io and www (type, name, value, proxied or not). They are the way back. Never touch the MX, TXT,
   DKIM or `deskmate` records: email and Deskmate depend on them.

## Going live

1. Create the branch `live` from the reviewed commit of `main`.
2. In Cloudflare: Workers & Pages, Create application, GitHub, this repository. Name `rokkun-website-live`, branch `live`, build
   `SITE_ENV=production npm run build`, deploy `npx wrangler deploy --env production`. It has no public address until step 4.
3. The forms work without a key: this Worker hands them to the staging Worker, which holds `DESKMATE_KEY` (`FORMS` in `wrangler.jsonc`).
   Later, add the same secret `DESKMATE_KEY` to this Worker (`docs/CONTACT-FORM.md`), so that the live forms no longer depend on staging.
4. The switch: in `wrangler.jsonc`, `env.production`, add `"routes": [{ "pattern": "rokkun.io/*", "zone_name": "rokkun.io" }]` and bring it to
   `live`. The Worker then answers for rokkun.io in front of the old website. The DNS records stay as they are.
   The two redirect rules `/edf` and `/forex` stay too: Rokkun uses those addresses, and they run before the site.
5. Send `www.rokkun.io` to `https://rokkun.io` with a permanent redirect rule that keeps the path.
6. Let AI crawlers in (GPTBot, ClaudeBot, Google-Extended): in Cloudflare, rokkun.io, AI Crawl Control, switch off
   **Bot Preference Sync** (it puts a list of blocked AI crawlers before our robots.txt), then read https://rokkun.io/robots.txt again.
7. Check: the pages open, no `noindex`, robots.txt and the sitemap, the redirects, a real enquiry, a white paper, email still arriving.
8. Google Search Console and Bing Webmaster Tools: submit the sitemap.

Changes to Careers have an order of their own the first time: [CAREERS.md](CAREERS.md), "The order of the first release".

## The way back

- A bad change on the new site: Cloudflare, `rokkun-website-live`, Deployments, roll back to the version before.
- Back to the old site: in Cloudflare, `rokkun-website-live`, Settings, Domains & Routes, remove the route `rokkun.io/*`, and take it out of
  `wrangler.jsonc` on `live`. The old website shows again at once, because its records never changed. Keep the old site published and paid for at least a month.
- Permanent redirects stay in visitors' browsers, so some old addresses keep leading to new ones after going back.
