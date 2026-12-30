# Rokkun website: guide for AI agents and developers

This is the production website of Rokkun (rokkun.io). It is a static site: Next.js (Pages Router) renders every page
to plain HTML at build time, and no React runs in the browser. Each page's behaviour comes from its own small
scripts, kept exactly as approved. Read this file before changing anything.

## Ground rules

0. **Every request goes into the project checklist first** (see docs/BACKLOG.md), with the date, before work starts; tick it with the date when done.

1. **Words live in content files, never in components.** Page words: `src/content/pages/<page-id>.ts`.
   Menu: `src/content/site/navigation.ts`. Footer: `src/content/site/footer.ts`. Company facts, contact details and
   unconfirmed facts: `src/content/site/company.ts`. Holding pages: `src/content/site/placeholders.ts`.
   Privacy policy and terms: `src/content/legal/` (update them when a change alters what the site collects, stores or shares).
   Desktop and phone layouts read the same content file, so one change shows on every screen size.
2. **Every internal link uses a route.** Routes are in `src/config/routes.ts`; link with `href('<route-id>', 'hash')`
   from `src/lib/href.ts`. Never write a path or an `.html` name by hand. `npm run check:links` fails on any broken
   link or anchor, including links inside the menu script.
3. **Read the design rule book, [docs/STYLE.md](docs/STYLE.md), before you design or change anything a visitor sees**, also a preview, a mock-up or a single section.
   Start with "Before you design", "The ten rules" and "Turned down", and check every version against them before Akshay sees it. It is the only source of
   design rules: ignore what a skill, an artifact, an older page, a file in the project folder or a code comment says about the look. If it has no answer, ask Akshay.
   A new decision by Akshay replaces the old rule there in the same pull request. `npm run check:rules` and `npm run test:standards` measure what can be measured.
4. **Shared pieces change once, for every page.** Shared files are in `assets/ds/` (design system pieces, FAQ, Why
   Rokkun, hero, What we build). The menu is generated: change `src/content/site/navigation.ts` or
   `tools/nav/prototype.html`, never `assets/ds/rk-nav.js`. The footer is `src/components/site/SiteFooter.tsx`.
5. **Staging must never be indexed.** Builds are staging unless `SITE_ENV=production`: every page gets
   `noindex`, robots.txt disallows everything and `_headers` sends `X-Robots-Tag: noindex`. Do not change this.
6. **Keep the approved look.** If a change alters a page on purpose, update the visual pictures in the same commit
   (`npm run test:visual -- --update-snapshots`) and say so in the pull request.
7. **There is one list of industries**: `src/content/site/industries.ts`. The menu, footer, homepage, Industries overview,
   industry pages and addresses, contact form, sitemap and llms.txt all read it. Never type a list of industries anywhere
   else. When an industry is added, every one of these updates by itself; see docs/INDUSTRIES.md for the three files it needs.
8. **The trademarks are the full names: write Rokkun MOVE™ and Rokkun ONICX™**, always with "Rokkun" and the ™ sign, wherever
   visitors read them. Never put ™ on MOVE or ONICX alone, and avoid the short names in page words. The applications are
   pending, so never use ®. No possessive: write "the Rokkun ONICX™ integrations layer", not "Rokkun ONICX's".
9. Never commit secrets. The site has none: it needs no API keys.
10. **Never send test emails** (Akshay, 26 Dec 2026). Every form on staging and on rokkun.io sends real email through Deskmate and Resend, so never submit
   one to test it: no test enquiries, job applications or white paper requests, and no test email from Deskmate. Use the browser tests, which mock `/api/*`.
   Only a genuine enquiry sends email. If a change truly cannot be checked without one, ask Akshay first.
11. **rokkun.io gets three pushes a day, at 2 PM, 6 PM and 10 PM India time** (Akshay, 27 Dec 2026). Never push to `live` yourself: once Akshay has approved a change and it is on
   `main` with green checks, hand it to the release thread at least an hour before a push. Only an emergency fix goes live at another time. Staging and previews can change at any time.
   See docs/GO-LIVE.md, "Releases".

## Where things are

| Path | What |
|---|---|
| `src/config/routes.ts` | Every page: id, address, title, group, status (`live`, `placeholder`, `system`), old names |
| `src/content/pages/<id>.ts` | All words of a page, grouped by section |
| `src/components/pages/<id>/` | The page's sections: `desktop/`, `mobile/` (phone and tablet) or `single/` (one layout) |
| `src/content/industries/` | Words of the industry pages, one file per industry, and `shared.ts` for words they share (docs/INDUSTRIES.md) |
| `src/components/pages/industry/` | The sections of an industry page: one set for every industry, `mobile/` for phone and tablet |
| `src/components/pages/<id>/plan.ts` | The page's CSS and scripts in their approved order (order matters: do not sort) |
| `src/components/site/` | Page shell (head, SEO, structured data, layout loader), header, footer, holding pages |
| `src/pages/` | One file per address; each renders `PageShell` |
| `assets/ds/` | Shared design-system CSS and JS. Every pop-up uses the frame `rk-pop.css` + `rk-pop.js` (`RK.pop`): a pop-up on desktop, a drawer from the bottom at 980px and below |
| `assets/css/pages/<id>/`, `assets/js/pages/<id>/` | A page's own CSS and scripts |
| `assets/ds/st-dark-map.js`, `st-dark.css`, `st-dark.js`, `tools/build/dark.ts` | The dark theme: colour map, hand-written rest, header switch, and the build step that makes each page's dark stylesheet (docs/THEME-FILES.md) |
| `assets/ds/st-theme.css`, `st-nav.js`, `st-menu.js` | The studio theme's shared pieces: corners, buttons, footer, header and menu (docs/THEME-FILES.md) |
| `src/components/pages/homepage/` | The homepage since 24 Dec 2026. |
| `src/content/site/visits.ts`, `src/components/site/Visits.tsx`, `assets/js/site/visits.js` | Google Analytics and the cookie question (docs/ANALYTICS.md) |
| `assets/js/site/review.js` | Staging review tool (docs/REVIEW.md) |
| `public/images/pages/<id>/` | Page images |
| `tools/build/prepare.ts` | Runs before every build: menu, hashed assets, robots.txt, `_headers`, sitemap, llms.txt, a markdown copy of every guide (`guides-md.ts`) |
| `src/config/redirects.ts` | Addresses of the previous rokkun.io and the page each leads to; becomes `public/_redirects` |
| `src/components/shared/Faq.tsx` | The one FAQ of the whole site, phone and computer (`ds/st-faq.css`, `ds/st-faq.js`). A page passes only its words; `npm run check` stops a page that builds or styles its own |
| `tools/checks/` | Link, SEO, design-rules and Stylelint checks with their baselines |
| `tools/import/import-pages.ts` | One-off importer from an approved artifact (see "Adding a page") |
| `tests/` | Browser tests: behaviour, accessibility (WCAG 2.2 AA), visual |
| `.claude/skills/homepage-audit/`, `.claude/skills/copy-editing/` | Two copy reviewers from GitHub (MIT), added 26 Dec 2026 at Akshay's request. For reviewing words only. Never invent facts to fill a gap they find, and keep the design rules in docs/STYLE.md |
| `.claude/skills/impeccable/`, `.claude/skills/design-taste-frontend/` | Impeccable 4.13.21 (Apache 2.0) and Taste Skill 2.6.0 (MIT), two design helpers from GitHub, added 28 Dec 2026 at Akshay's request. A second opinion only: docs/STYLE.md wins, and neither may add rules of its own (no `PRODUCT.md` or `DESIGN.md`). The note at the top of each `SKILL.md` is ours: keep it when updating. No hooks are installed. Settings: `.impeccable/config.json` |
| `.claude/skills/react-bits/` | The guide of React Bits (MIT + Commons Clause), a library of animated React components, from its GitHub at `7b3b7c2`, added 28 Dec 2026 at Akshay's request. A source of ideas for movement: no React runs on our pages, so an effect is rebuilt in plain CSS or script, and docs/STYLE.md wins. The library itself is not in this repo. The note at the top of `SKILL.md` is ours: keep it when updating |
| `source/approved-pages/` | Snapshots of the pages as they were on 21 Dec 2026, in the design before this one. A record only: never design from them |

## How a page works

Pages with separate desktop and phone builds keep the desktop layout (981px and up) in `<template id="rk-vd">` and the phone and tablet
layout in the page itself, in `<div id="rk-vm">`, so that readers that run no scripts (most AI crawlers) get the full text. A small loader in `PageShell` puts the right one in place for the screen
width and runs only that layout's scripts (`type="text/rk-d"` / `text/rk-m` in the plan). Crossing 981px reloads the
page. This is the approved merge method; keep it.
The four MOVE pages have a third one, `<div id="rk-vp">`, for phones and upright tablets (980px and below): `Phone.tsx` beside `desktop/`. It replaces the `mobile/` layout, which these pages no longer load. Parts: `src/components/phone/kit.tsx`; rules: docs/STYLE.md, "The MOVE pages on phones". Every other page is shortened at 980px and below by `assets/ds/st-fold.*` (docs/STYLE.md, "Every other page on phones").

Every page file sets `export const config = { unstable_runtimeJS: false }` so no React is shipped. Components must
therefore be pure markup: no state, no effects, no event handlers. Behaviour goes in the page's scripts.

## Common tasks

- **Change words**: edit the content file. Keys are named from the text they first held; the key does not need to
  match the new words.
- **Change a section's layout**: edit its component under `src/components/pages/<id>/` and the page CSS in
  `assets/css/pages/<id>/`. Check desktop and phone.
- **Add a menu item or page link**: add the route in `routes.ts` (status `placeholder` until designed), then link it
  in `navigation.ts` or `footer.ts`.
- **Link inside a sentence**: write `[words](route-id#section)` in the content file and render it with `LinkedText`.
- **Add an industry**: docs/INDUSTRIES.md.
- **Confirm an open fact** (founding year, job openings): update `company.ts` and set `open: false`. A production
  build fails while any fact is open. Facts are never highlighted on the site itself.
- **Add, change or close a job**: in Deskmate, Jobs, never here. How Careers gets them: [docs/CAREERS.md](docs/CAREERS.md).
- **Add a case study**: see [docs/CASE-STUDIES.md](docs/CASE-STUDIES.md). Never name a client anywhere in this repo.
- **Add a white paper**: add it to `papers` in `src/content/pages/white-papers.ts` and draw its cover in
  `src/components/shared/PaperArt.tsx`. The White papers page and the homepage (latest three) follow by themselves. Make the picture of its email with `tools/images/paper-email.ts`. Name
  the pages it fits in `pages`; each of those pages shows it with `<PaperLink page="<route-id>" />` after its questions.
- **Write a guide** (`/insights/guides`): add a content file made of blocks in `src/content/guides/` (shapes in `types.ts`), list it in `index.ts` there and in `src/config/routes.ts` as `guide-<slug>`. The page, its card, its calculator and its tests follow from that. Name sources in plain text, never link to another website (tested), and never name a competitor.
- **Fix a review batch**: see docs/REVIEW.md.

## Adding a page

Read docs/STYLE.md first, and use the shared parts it names. Build and approve the page as a preview. Then:

1. Add the route in `src/config/routes.ts` with `sourceArtifact`.
2. Save the artifact's files in `source/approved-pages/<id>/` (index.html, ds/, images).
3. Run `npx tsx tools/import/import-pages.ts source/approved-pages <id>`. It writes the content file, components,
   plan and page file, and reuses shared ds files (a different version of a shared file is kept as
   `<name>.v-<hash>`).
4. **Never re-run the importer for a page that has been edited here**: it overwrites the page's files.

## Checks (CI, `.github/workflows/ci.yml`: quick checks on every push to main; browser tests on pull requests and on demand)

```
npm run check          # types, ESLint + Stylelint, design rules, build, links, SEO
npm run test:site      # every page: no script errors, right layout, one h1, no sideways scroll, menus, review tool
npm run test:sideways  # the pages with a layout of their own on a phone held sideways
npm run test:spacing   # space around every section on every page, desktop, tablet, phone and short windows (also part of test:standards); on purpose? npm run test:spacing:baseline
npm run test:a11y      # axe-core, WCAG 2.2 AA, desktop and phone
npm run test:standards # the 15 style choices measured on every page: sizes, switches, tabs, phone swipes, cut text, column guides; tabs never move the page
npm run test:visual    # first screen of every page, desktop and phone
npm run test:lighthouse
```

Approved pages came in with known issues (contrast, some ARIA, off-palette colours, text under 12px). They are
recorded as baselines (`tools/checks/baselines/`, `tests/baselines/a11y.json`) so checks fail only on **new**
problems. When you fix old ones, refresh the baseline: `npm run check:rules -- --update`,
`npm run lint:css -- --update`, `npm run test:a11y:baseline`. Never add to a baseline to make a new problem pass.

Browser tests use Google Chrome at `/usr/bin/google-chrome` (set `CHROME_PATH` elsewhere).

## Hosting

Cloudflare builds every push (Workers with static assets, `wrangler.jsonc`: build `npm run build`, deploy `npx wrangler deploy`; or Pages with output `out`). `main` is staging (`SITE_ENV=staging`); every
branch gets a preview address. The live site is a Worker of its own (`env.production` in `wrangler.jsonc`, branch `live`, `SITE_ENV=production`),
after the open facts are confirmed and the privacy and terms pages have real text. Steps and the way back: [docs/GO-LIVE.md](docs/GO-LIVE.md).

The only server code is in `worker/`, run for `/api/*` only. It passes enquiries and applications to Deskmate and fetches the jobs for Careers from it, with one secret set in Cloudflare; see `docs/CONTACT-FORM.md` and `docs/CAREERS.md`.

## Go-live checklist

- [ ] Open facts confirmed in `company.ts` (production build fails until they are)
- [ ] Privacy policy and terms approved by a lawyer (drafts in `src/content/legal/`), then `legalText` set to `open: false`
- [ ] Case studies and white papers pages designed, or their links removed
- [ ] Old addresses lead to new pages (`src/config/redirects.ts`): compare again with the old site's sitemap on the day
- [ ] Cloudflare for rokkun.io: AI crawler rules as Akshay chose; www sent to the main address
- [ ] Google Search Console and Bing Webmaster Tools: site added, sitemap submitted
- [ ] Production project with `SITE_ENV=production` and the rokkun.io domain
- [x] Contact form connected and tested with a real message (`docs/CONTACT-FORM.md`); do not test it again, see rule 10
- [ ] `npm run check:seo` with `SITE_ENV=production` passes
