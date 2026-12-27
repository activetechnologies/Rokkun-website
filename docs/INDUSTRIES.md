# Industry pages

`/industries` is the overview. Each industry has a page at `/industries/<id>`. All of them come from one list:
`src/content/site/industries.ts`.

## What updates by itself

Add a line to that list and the industry appears in the menu, the footer, the homepage strip, the overview page (card,
shared problems), the contact form's industry rules, the sitemap, llms.txt and the tests, and its page gets
an address. The type check and the build fail until its files exist, so a half-added industry cannot go out.

## Add an industry

1. Add it to `src/content/site/industries.ts`: id, name, menu question, words the contact form recognises, summary.
2. Write its words: `src/content/industries/<id>.ts`, and add it to `index.ts` there. Copy the closest existing industry and
   keep the same shape (`types.ts` explains every field). It needs four problem cards, six systems and eight software boxes.
   `overview` holds its card and which of its use cases answer the five shared problems.
3. Draw its system icons and card picture (blues and white, one yellow accent): `src/components/graphics/industries/<id>.tsx`, and add it to `index.ts` there.
4. `npm run check && npm run test:site`, then add its pictures with `npm run test:visual -- --update-snapshots -g industries`.

## The look

All pages under Industries are in the studio theme (docs/STYLE.md). Their own styles are in `assets/css/pages/industries/`; `studio.css` loads after
the shared `st-` files and holds what must win over them. The closing section is the shared data mosaic.

## Two layouts

Desktop sections are in `src/components/pages/industry/`, phone and tablet sections (980px and below) in its `mobile/` folder,
with `industry-m.css` and `industry-m.js`. Both read the same words, so a new industry gets both by itself. The first screen,
the software section, Why Rokkun and the closing band are the same on both.

On phones: the problem is one card per team, their day above our answer; the kinds of use case are one row of names, and the use cases of a kind are cards to swipe, each with its drawer; who stays in
control is an inbox you hand over by sliding; systems sit around the assistant; the first steps spell MOVE; founders is
a pile of cards to swipe. Each founder need has a `kind`, which picks its drawing in `graphics/industries/founders.tsx`.
Nothing on these pages is moved by a script on every scroll step: it judders on a phone. Use `position: sticky`, or add a class
once (`once()` in `industry-m.js`) and let CSS move it.

## Kinds of use case

The use cases of a page stand in `useCases.groups`, two to six in a group. A visitor should learn the kinds once and find them again on the next page,
so use these names, in this order, where they fit: Sales and marketing, the people served (Customers, Patients, Guest service, Clients), AI cameras,
Paperwork, Daily operations, Risk or safety, Planning and data. Name a kind after the work of the industry where that says more ("Contracts" for lawyers).
Five use cases leave one place open, and the page fills it with "Your own idea". A new use case goes into the kind a customer would look in first.

## Rules for the words (Akshay, 23 Dec 2026)

- Use the terms the audience uses (AML and KYC in fintech, RFQ and PPAP in manufacturing), explained by the sentence around them.
- Use cases are what we would build, never client results. Never name a client. An outside figure needs its source as a link.
- Samples hold made-up data and always say "Sample". No figures in the first screen.
- The founders section is optional. Manufacturing leaves it out, because the page is sent to manufacturing leaders (Akshay, 25 Dec 2026).
- The founders section is text only on desktop. It speaks to founders about their product, not about running a clinic or a hotel.
- A use case's address comes from its name ("Contract review" is `#use-contract-review`). Renaming one breaks links to it;
  the link check finds them.

## Where other pages link here

Homepage (strip and startups line), Our story, AI strategy, Put AI to work, Build AI-first software, Private and sovereign AI,
both digital twin pages, and the case study intro on every tech startups page. Links inside a sentence are written in the
content files as `[words](industry-fintech#founders)`.
