# Case studies

The overview is `/insights/case-studies`. Every project has a card there. A project with a full story also has its own page.

## Names

- Never write a client's name, product name, city or anything else that gives the client away: not in the text, a file name, a picture, a link, a comment or a test. This repo is public.
- Give the industry and the region, never the country. Leave the region out when nobody has confirmed it.
- Describe the client by industry and kind: "a components manufacturer", "a dental care startup".
- Publish a figure only when Rokkun has confirmed it. Say on the page how it was measured.

## Add a project

1. Add it to `cases` in `src/content/pages/case-studies.ts`. `sectors` (one or two) is where the industry filter finds it. `client` is shown on the card. The row shows the picture, industry, client, title, `text`, one result, the first three kinds of engineering from `case-offers.ts` and the link to its story. "Ask who" and everything else is on the project's own page.
2. Show the product: add its screen to `Screens.tsx` and its sample words to `shots`. A white window on a flat colour, the thing people really use, never an abstract picture. Text 13px or more. Yellow only for the one thing that matters.

There are three filters. **Client** reads `client`: enterprises or startups. **Industry** reads `sectors` of each project. **Offering** reads `case-offers.ts` and has the same names as the menu (`offerGroups`). Each option shows its number of projects, and an option without any is left out, so nobody reaches an empty page. The page shows six projects at a time, with the shared page numbers below (STYLE.md, "Page numbers"); a filter starts on page 1. The page counts them, and the picture changes sides from row to row.

3. List the offerings it used in `src/content/pages/case-offers.ts`: the page of each offering, and one sentence on what it did here. The client record and the "Offerings used" section read that list. Name an offering only when that work was really done.

## Projects

One project at a time across the page (Akshay, 25 Dec 2026; two in a row was too basic). The product stands on one flat colour for its industry: blue, green, peach or aqua, the four of the White papers page (`GROUND` in `parts.tsx`).
In the dark theme the list stands on the page's own dark blue and the products on blue or teal, so their dark windows stand out. Green and brown turn muddy there. The banner stays flat, with words and one button.
The filter is the three boxes on every screen (Akshay, 25 Dec 2026).

## Add its story

Most stories stand on one shared page: add an entry to `src/content/pages/case-stories.ts` (headline, facts, figures, before and now, four steps, three parts, tools) and set `route: 'case-<id>'` on the project. The page, its address and its place in the sitemap follow. An enterprise story opens with the result, a startup story with the product. Write it fresh, in short sentences, and only from facts in the project's record.

Two stories have a page of their own, with a special graphic. To make another one:

1. Pick the concept by reader. **Enterprise** (`PressStory.tsx`): the result, the problem, how it works, who decides, the rollout. **Startup** (`DentalStory.tsx`): the product, the numbers, the build, the decisions, what runs today.
2. Add the words in `src/content/pages/case-<name>.ts`, a route in `src/config/routes.ts` with `case-studies` as parent, and a page in `src/pages/insights/case-studies/`.
3. Set `route` on the project in `cases`. The card then shows "Read the story".

4. Fill `tech` with the technologies, layer by layer. List only tools that Rokkun has confirmed.

## The written story

Every project has a written story under the banner of its page: `src/content/pages/case-texts.ts`, 150 to 260 words. A title that fits on two lines, an opening, three short passages and one sentence with the idea behind the project. Say who needed what, what made it hard, what we engineered and why it was built that way. Use only facts from the project's record: no invented motives, no invented numbers. The steps and the figures follow further down the page, so explain here and don't list.

On the page it is short (Akshay, 25 Dec 2026: the description was too long): the title, the opening and the idea are in view, and the three passages are rows that open, one at a time.

## The next case study

The next story stands in a band of its own at the end, from edge to edge: light blue (`#E4EDFF`, `#1C3166` in dark) with a pattern of arrows that point on and drift slowly, and its picture cut by the lower edge. On white it read as part of the story above it, and strong blue was too much (Akshay, 25 Dec 2026).

## The name request

"Ask who" is on each project's own page, never on the overview. It opens one form. Rokkun decides what it can share, so no page may promise that the client is asked. It posts to `/api/enquiry`, the same Worker route as the contact form ([CONTACT-FORM.md](CONTACT-FORM.md)), with `need` set to "Case study name request" and the project in the message. Rokkun gets it as an enquiry. Without the Deskmate key in Cloudflare the form says that it is a preview and sends nothing.

Styles: `assets/css/pages/case-studies/studio.css` (shared, overview) and `studio-story.css` (stories). Script: `assets/js/pages/case-studies/studio.js`. Tests: `tests/case-studies.spec.ts`.

## What we engineered

Every story says which kind of engineering it needed, in its usual name: agentic AI, model fine-tuning, document AI, workflow automation, a rules engine. `case-offers.ts` holds
these lines, and each links to its offering. In the steps, `by` marks who does each one: `ai`, `auto` (the software, by fixed rules) or `person`. A project done by engineers who
joined the client's own team also has `remote-teams`. Work that no longer runs is told in the past tense, and a proof of concept is "designed, built and validated", never live.

## On the offering pages

`src/content/pages/case-picks.ts` says which projects each offering page shows, two or three, best fit first. `src/components/shared/caseStories.ts` turns them into stories for the
shared section: the product screen (`assets/ds/st-shots.css`), what we engineered for that very offering, the result and a link to the project's page. To change a page, change its line there.

## Section colours

At most two coloured sections, with a white one between them: How it works in the sky colours, and on startup pages What we engineered in pale blue.
On enterprise pages What we engineered follows How it works, so it is white. The name request near the end is always white, between two hairlines.
