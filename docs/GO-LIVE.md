# Go-live and the way back

The live site is a Worker of its own, `rokkun-website-live` (`env.production` in `wrangler.jsonc`), built from the branch `live`.
Staging stays the Worker `rokkun-website`, built from `main`. A merge to `main` therefore never changes the live site.

Nothing below happens before Akshay has reviewed staging and said go.

## Before the day

1. Close the open facts in `src/content/site/company.ts`. The production build stops while one is open.
2. Compare the old site's sitemap (https://rokkun.io/sitemap.xml) with `src/config/redirects.ts` again.
3. Write down the DNS records of rokkun.io and www (type, name, value, proxied or not). They are the way back. Never touch the MX, TXT,
   DKIM or `deskmate` records: email and Deskmate depend on them.

## Going live

1. Create the branch `live` from the reviewed commit of `main`.
2. In Cloudflare, connect the Worker `rokkun-website-live` to this repository. Branch `live`, build `SITE_ENV=production npm run build`,
   deploy `SITE_ENV=production npm run check:seo && npx wrangler deploy --env production`. It has no public address until step 4.
3. Add the secret `DESKMATE_KEY` to that Worker, the same value as in Deskmate (`docs/CONTACT-FORM.md`).
4. Remove the old website records of `rokkun.io` and add `rokkun.io` to the Worker under Settings, Domains & Routes, Custom domain.
   Leave the two redirect rules `/edf` and `/forex` in place: Rokkun uses those addresses, and they run before the site.
5. Send `www.rokkun.io` to `https://rokkun.io` with a permanent redirect rule that keeps the path.
6. Let AI crawlers in (GPTBot, ClaudeBot, Google-Extended): in Cloudflare, rokkun.io, AI Crawl Control, switch off
   **Bot Preference Sync** (it puts a list of blocked AI crawlers before our robots.txt), then read https://rokkun.io/robots.txt again.
7. Check: the pages open, no `noindex`, robots.txt and the sitemap, the redirects, a real enquiry, a white paper, email still arriving.
8. Google Search Console and Bing Webmaster Tools: submit the sitemap.

## The way back

- A bad change on the new site: Cloudflare, `rokkun-website-live`, Deployments, roll back to the version before.
- Back to the old site: remove the custom domain from the Worker and put the old records of step 3 back. Keep the old site
  published and paid for at least a month.
- Permanent redirects stay in visitors' browsers, so some old addresses keep leading to new ones after going back.
