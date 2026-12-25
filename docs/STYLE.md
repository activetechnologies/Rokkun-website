# Studio theme: style document

The look of the new homepage (approved 24 Dec 2026), written down so every other page can be moved to it.
Pages are **restyled, not redesigned**: sections, words and samples stay; colours, corners, type, spacing, lines, hovers and
backgrounds follow this file. Where it differs from older rules, this file wins on pages in the studio theme.

## How a page joins

1. Set `theme: 'studio'` in the page's `plan.ts`. The shell then loads `assets/ds/st-theme.css` (buttons, footer) and
   `assets/ds/st-nav.js` and `st-menu.js` (header and menu), and closes the footer with the large wordmark.
2. At the end of the plan's body add `ds/st-inner.css`: square corners, white sections, headline sizes, blue lines, Why Rokkun, the
   questions, the white paper row and the next step, the same on every inner page. Then the shared pieces the page uses, each with
   its own files: `st-drift.css` (banner), `st-move` (MOVE steps), `st-phases`, `st-picker`, `st-paper.css`, `st-mosaic.js` (next step).
3. What we do: use `src/components/shared/StudioTabs.tsx` with `ds/st-tabs.css` and `ds/st-tabs.js`, inside a section with the class
   `st-core` (the sky gradient). The page brings its words and one picture per tab: `Ranking`, `Steps` or `Base`.
4. Two more shared files, last, after the page's own `studio.css`: `ds/st-lead.css` (put the class `st-lead` on every lead line and `st-head` on
   a row that wraps headline and lead) and `ds/st-faq.css` (desktop only; the "right fit" card in its own `wrap` after `.fq-grid`).
5. Put what only this page has in `assets/css/pages/<id>/studio.css`, after the shared files.
6. Add the page to `STUDIO` in `tests/standards.spec.ts`, which measures it against this file.

First page done: AI strategy (approved 24 Dec 2026). Use it as the example: "The inner page, section by section" below is taken from it.

Styles that more than one stage page needs are in `ds/st-sections.css` (banner words, Why Rokkun, questions, next step, the size fixes). It loads
after the other `st-` files and before the page's `studio.css`. When a page needs a style another page has, move it there; never copy it.

Pages with one layout for every screen (White papers, the Industries overview) have no `v-d` or `v-m` class, so many rules of the shared files do not
reach them. They add `ds/st-single.css` after `ds/st-sections.css`: the same headings, next step card and pop-ups, by screen width. The industry
pages load it too; what the eight industries and their overview share is in `assets/css/pages/industries/studio.css`.

Second page: Data and systems (approved 24 Dec 2026). Use it as the example for a page that has its own graphics. The sections, their
order, the full text and the graphics stay as they are on staging; only colours, type, corners, lines and spacing change. It has no MOVE
section: one line in the banner says which step this is.

What it shares with other pages is in `ds/st-graphic.css`: the `--ds-` values, the step in the banner (`.ds-step`), words left and graphic right
(`.ds-g`, `.ds-w`, `.ds-stage card`) and the Rokkun ONICX™ graphic. Load it straight before the page's `studio.css`.

Third page: Put AI to work (24 Dec 2026). What it adds:
- **A list inside a What we do tab** (`Techniques.tsx`): the picture side can hold a list of names, one open at a time, on grey `#F7F8FB` with grey hairlines, never light blue (Akshay, 24 Dec 2026; same on Run and scale). Every
  open row has the height of the longest, so the panel never changes size. The small samples from staging show on phones only, not on desktop.
- **ONICX layers of an earlier step** are light blue; layers this step only starts are white with a blue edge.
- **States in a graphic:** met or correct is blue on `#EAF0FF`, missed or waiting is `#FFF1CF` or `#FFDC94` with navy text. No green, no orange.
- **Steps with a graphic beside them** (Go live) open on a click; the drawing follows the open step.

The two digital twin pages (physical assets, operations) share `ds/st-twin.css`: the sample pictures in What we do (`TwinSamples.tsx`),
the facts row, How we work and the phone cards. Only what one page needs is in its own `studio.css`. Their closing section has its own background,
`ds/st-twin-field.js`: a wave of small coloured dashes above the card and its twin below it, a moment later. Closing graphics are flat: one simple mark
repeated across the whole section, cream and cyan at the edges, blue towards the card, as on staging. No 3D scenes and no line drawings (Akshay, 24 Dec 2026).
The next step card has one size on every page, that of the MOVE pages: 1080 by 448, 64/48 inside, the content in the middle (Akshay, 24 Dec 2026). Label, headline, text, button and note have the same sizes and places everywhere, with 96px above and below; a list that is not links goes bottom left, under the headline. No extra links in the card: only the button and its note (Akshay, 24 Dec 2026). Measured on the AI strategy page:
label 12px Inter 600; headline 36 (28 on phones), 16px under it; lead 18px Inter 500, level with the headline; button 24px under the lead with 16px words; note 13px, 14px under the button;
What stands in the card is in its middle, with the same space above and below.

The two AI-first software pages (Build, Modernise existing systems) share `ds/st-software.css` and `ds/st-software.js`: the columns with one figure under them, the list beside a sample (all samples stand on one place, so
the page never moves), the six rows, the comparison table and the sample screens from staging. The hover rule for all boxes stands there in one place: tint `#F1F6FF`, the blue line over the full width, the name in blue. Small rows inside a sample or graphic have no hover; a hover background always leaves room around the text (Akshay, 24 Dec 2026).

About pages (Our story, How we work, Trust and security, Life at Rokkun, Careers, Contact us): the shared About parts are restyled in `ds/st-about.css`; only these six pages load it.

The eight For tech startups pages (24 Dec 2026) keep every section, word and graphic of staging. What they share:
- **What we do** (`StartupOffer.tsx`): the joined tabs, each with one small sample screen, then one line and two ways on. The words are `offer` in the
  page's content file. The samples play while they are in view (`ds/st-startups.js`); tabs change on a click only.
- **What we build** (`ds/st-bento.js`): one bento for six pages. A page gives only its boxes and samples, in its own `bento.js`.
- **Everything else they share** is in `ds/st-startups.css`: problem columns, Technologies, case studies, the next step, lists you pick from
  (`.rk-pick`), the switch (`.st-sw`, the one of Run and scale) and pictures of a phone (`.st-ph`: white frame, thin line).
- Only what one page needs is in its own `studio.css`.

Read "Corrections" below before you start a page; each line was a round of changes on the first two pages.

## Corrections (Akshay, 24 Dec 2026)

What was sent back on AI strategy and Data and systems, so no page repeats it. The full rule is in the section named in brackets.

**Keep the page**
- Restyle, never rebuild. The same sections, graphics and text as on staging, also the words left of a graphic.
- Never shorten the text unless Akshay asks for it. Shorter text leaves holes in the layout.
- The one place he asked (24 Dec 2026): the open text in a list you pick from is one short sentence, two at most, and what stands beside a label is two to six words.
- No full section for a page's own step of Rokkun MOVE™ on the stages after the first: one line in the banner.
- The style must not make the page raw. Compare each section with staging: if staging looks more polished, it is not finished.

**Headlines and lead lines** (Type, Lead lines)
- Every section headline has one size, also a second one inside a section. The names in rows of columns have one size too.
- Every lead line: Inter 500, 18px, `#3D4C68`, always under its headline on the same left edge, never beside it (see "Lead lines").
- Nothing small directly under a lead line. It goes 32px lower, between two hairlines.
- Section links under the header are 16px in `#3D4C68`, on every page that has them; 14px was too small. Shared in `ds/st-inner.css`.

**Graphics** (Side by side, Behind a graphic, Text inside a graphic)
- Words left, graphic right: the headline is in the left column, never across the top, so the left side is not empty.
- Figures such as "60%" stand below the lead line, not at the bottom of the column.
- White card behind a graphic. Blue and yellow behind graphics were both sent back; the site must not look "way too blue".
- Text in a graphic, and the key that explains it, is smaller than the page's text.
- Names of tools are chips.
- No icons on top of boxes (digital twin pages, 24 Dec 2026). Sample pictures keep their form from staging: a compact white card, not stretched rows.
- Point at every box when checking a page: the old warm gradient can still be in a hover line, where a still picture does not show it.
- What the client gets ("You get") stands directly under the text, not at the bottom of the column.

**Movement and lines** (Steps, FAQ)
- How it runs is clean and straight: one line in blues. No coloured steps, no wave.
- The FAQ moves on scroll.
- The banner is a very pale cream, not a bright mustard.
- A hairline between every two white sections, also before a graphic that starts a new subject.
- Tabs change on a click only, and nothing on the page jumps when one is chosen.

Being tried on AI strategy, not a rule yet: the white paper's light blue `#EAF0FF` behind a few graphics. Do not use it on other pages until Akshay has said yes.

## Character

Confident, calm and modern. Large type, much white, one strong blue. No navy fills, no grey bands, no rounded corners, no icons
on tabs or buttons (the arrow is the one exception), no 3D, no flow charts, no wireframe drawings.

## Backgrounds: one moment per page

White is the default. **Sections no longer alternate.** A page has at most two coloured sections:

| Role | Background | Homepage | Inner pages |
|---|---|---|---|
| Core section, exactly one | Sky gradient: `#D4E8FF`, blue `#A9CBFF` from the top right, aqua `#A8E6F2` bottom left, yellow `#FFE7AE` bottom right | For tech startups | What we do (What we build on the engineering pages) |
| Quiet section, one at most | Flat pale blue `#F1F6FF` | Insights | Why Rokkun, with the facts |
| Case studies | Pale blue band `#E4EDFF` from edge to edge, one step stronger than Why Rokkun, white cards on it, with the slowly moving arrows of the next story on the case study pages behind them (`ds/st-arrows.css`). On white it read as part of the section before it (Akshay, 25 Dec 2026) | on phones and tablets the same band and arrows, with its tabs in a `#DAE5FF` tray; on a computer white, without the band and the arrows: the one exception (Akshay, 25 Dec 2026), with its tabs in the `#EAF0FF` tray | the shared section, on every page |
| Everything else | White | | |

- At least one white section lies between the two coloured ones. The case studies band may stand right before Why Rokkun: it is one step stronger.
- Two white sections in a row are separated by one hairline across the content width, never by a change of colour.
- Hero: deep ribbed blue on the homepage only. Inner pages have a flat banner in one very pale cream (`#FFFBF1`):
  no ribs, no gradient. The mustard before it was too bright (Akshay, 24 Dec 2026). The whole colour turns slowly towards pale apricot (`#FDF1E2` at half strength) and back (`ds/st-drift.css`, a `<div className="st-drift">` first in the hero).
- Closing section: white, with a faint pattern behind a white card: the data mosaic on every MOVE page and on Private and sovereign AI. Footer: pale sky on every page.

## Colour

| Use | Value |
|---|---|
| Headings, names, points | navy `#172C50` |
| Sentences | `#4A5872` (on a tinted panel: navy, labels `#3D4C68`) |
| Links, eyebrows, the active item | `#143DB2` |
| Buttons | gradient 112°, `#1D4CD0` to `#3565F2` |
| Active lines | gradient 90°, `#143DB2` to `#386AF8` |
| Tinted panels, light to strong | `#EAF0FF`, `#DAE5FF`, `#C9D9FF`, `#B7CCFF` |
| Accent, inside pictures only | yellow `#FFC44D`, `#FFDC94` |

Navy is for text. It is never a fill: not on buttons, tabs, tags or cards. The old three-colour line (yellow, aqua, blue) is retired.

## Lines

| Where | Line |
|---|---|
| On white | 1px navy at 12%: `rgba(23,44,80,.12)` |
| **On a tinted blue panel** | 1px brand blue at 40%: `rgba(20,61,178,.4)`. The white-background line is too faint here |
| Between rows of a list | under each row, full width of the list, 10 to 12px above and below the words |
| Active item | 2px gradient line; on top of a cell, on the left of a list row |
| Page frame | two faint vertical lines at the edges of a 1152px frame; content sits 36px inside (1080px) |

No plus signs where lines cross. Content never touches the vertical lines.

Where the lines run on desktop, on every page (measured by `tests/standards.spec.ts`):

- **Vertical:** both lines run without a break from the first section below the banner to the last section before the closing one, and again through the footer. None in the banner or behind the closing card.
- **Horizontal:** one dashed line, 1.5px `#D3DAE6`, 1080px wide, above every section, also where the background changes colour (Akshay, 25 Dec 2026). `ds/st-sep.css` draws it on every page, so a new section needs nothing; the homepage draws the same line in `homepage/02-home.css`. None above the first section after the banner (the banner or the chapter bar marks the start) and none above the closing section (its pattern does).
- **The line under a link** is `var(--st-line)`, never a colour of its own. It is blue; on a strong blue surface it is white, in both themes, because blue on blue cannot be seen. Give the surface the class `st-on-blue` and every link in it follows (Akshay, 24 Dec 2026). `tests/hover-lines.spec.ts` measures every line on every page, also with the pointer on it.

## Type

Space Grotesk 500 for headlines and names. Inter 400 for sentences, 500 for lead lines, links and labels.

| Step | Desktop | Tablet | Phone |
|---|---|---|---|
| Section headline, two lines at most | 52 | 40 | 32 |
| Large item (the open panel) | 36 | 32 | 28 |
| Medium item (a step, a case) | 28 | 26 | 26 |
| Small item (a name in a list or card) | 24 | 22 | 22 |
| Lead line | 18 | 18 | 18 |
| Sentences, list points, links | 16 | 16 | 16 |
| Labels, notes | 13 | 13 | 13 |
| Eyebrow, capitals, weight 600, 2px letter spacing | 12 | 12 | 12 |
| Facts: number and words | 40, and 14 to 16 | 40, and 14 to 16 | 26 and 13 |

**Same job, same size (Akshay, 24 Dec 2026).** Every headline with an eyebrow above it is a section headline (52 / 40 / 32), also the second one inside a section, such as Rokkun ONICX™. Names in a row of columns (steps, reasons, MOVE) are 24. Key figures are 40, also inside a graphic. Only the white paper and the next step card use 36.

**Inner pages use fewer steps.** Desktop: 92 (hero), 52, 40 (facts), 36 (white paper, next step, open phase), 24 (names), 20 (small names), 18 (leads), 16, 13, 12.
Phone: the hero, 32 (headlines and facts), 28 (next step and phase names), 24, 20, 18 (leads), 16, 13, 12. Nothing in between; the footer keeps its own 14px links.

Beside a graphic, the headline stands in the left column with the words (see "Side by side").

Text is left aligned. In a side by side section the words are centred on the graphic; elsewhere text beside a panel starts at the panel's top.

## Spacing

| Where | Desktop | Tablet and phone |
|---|---|---|
| Above and below a section | 96 | 64 |
| Headline block to content | 48 | 32 |
| Eyebrow to headline, headline to lead line | 16, 24 | 12, 16 |
| Lead line to a figure, list or second sentence under it | 32 | 32 |
| Inside a panel or card | 32 | 24 |
| Between cards | 24 | 12 to 24 |
| Side of the screen | 40 | 40 tablet, 20 phone |

The space around a section never depends on the height of the window (Akshay, 25 Dec 2026). A large component may follow the window's height,
but the 96 above and below it, and the 48 under its headline, stay on short laptop windows too. Only banners and the closing band may differ.
`npm run test:spacing` measures every section of every page. After a change on purpose, run `npm run test:spacing:baseline` and commit the file.
**The homepage's case studies fit one screen** (Akshay, 25 Dec 2026), on computers, tablets and phones: from the headline to the choices everything is seen at once under the header. On phones that is the height Safari leaves with its bars showing (about 660px on an iPhone), so there the result stands in the picture, beside the drawing. The picture takes the height that is left; the words keep their size and are never cut, so on a very short window the section runs on. `tests/case-studies.spec.ts` measures it.

## Shape and depth

- Corners are square everywhere: buttons, cards, inputs, pictures, tags, pop-ups.
- One shadow, for white cards that lift off the page: `0 1px 2px rgba(23,44,80,.05), 0 20px 50px rgba(23,44,80,.1)`.

## Hover and motion

| Element | On hover |
|---|---|
| Button | the arrow's square grows until it fills the button, the words change colour once, a line draws under them |
| Text link | a blue line draws under the words from the left, the arrow moves 4px |
| Fact, logo, table cell | pale sky tint and a 2px blue line drawn along the top |
| White card | the shadow deepens; the card stays where it is |
| Name in a list | turns `#143DB2` |

Boxes, cards, tabs, logos, table rows and numbered lists beside a graphic have a hover background you can see: pale sky, never white on white and never near-white grey. **Small rows inside a graphic, a sample or a panel ("We deliver", a bill, a check list) have none**: they are read, not chosen. A step on a line (a square with a number and a name, such as How attacks work) is no box either: its square turns pale blue with a blue edge and the name turns blue, with no tint around them (Akshay, 24 Dec 2026). The blue line belongs to boxes; rows of plain text, such as a numbered list, only tint. The tint never touches the words: at least 16px of room left and right, also in the first cell of a row (Akshay, 24 Dec 2026), and the same goes for a picture, an icon or an arrow in it. Rows that stand flush with the edge on a phone get their 16px back wherever there is a mouse (`ds/st-tap.css`, "Room inside a hover"); a new flush row that tints goes on that list. `tests/hover-room.spec.ts` switches on every hover of every page at three widths and measures the room (Akshay, 25 Dec 2026).

Names in a list you pick from (`.rk-pick`) are 20px on every page, also when the name is a sentence.

Names in rows and cells slide 6px to the right on hover. Sentences, figures and headlines stay still.

Inner page hero: one flat colour that turns from pale cream to pale apricot and back, 9 seconds each way (`ds/st-drift.css`).
Every page banner fills the whole screen on phones (`100svh`), the enterprise pages too (Akshay, 25 Dec 2026); only the legal pages, the lists and the case studies start with their content. The colour of the browser's bar follows the banner while it is at the top (`ds/st-dark.js`): Safari up to iOS 18 and Chrome on Android use it, Chrome on iPhone and newer Safari choose their own.

Samples play once when they are opened: a list sorts itself, bars grow, figures come in row by row. Tabs still change only by click.

Curve `cubic-bezier(.22,1,.36,1)`; hovers .3s, lines .5s, entrances .85s. Everything that moves has a still version for people who ask for
less motion. Up, Down, Page Up, Page Down, Space, Home and End always scroll the page, also after a click on a tab or the menu.

## Components

- **Button:** one label, one arrow square. Blue; white on the deep blue hero.
- **Tabs of every kind:** names in Space Grotesk 500, 20px, `#4A5872` until chosen, then navy. The first is open; the others open on a click, never by scrolling. A tab row on top of a panel is only for What we do; in Phases the names are the section's headline. In the homepage's case studies one pale tray (`#EAF0FF`, 8px padding) stands 16px under the story, and a white slab with a 2px blue line on top slides to the open case: always two lines, never three: the figure, then the caption, with no words such as "View case" or "Now showing" (a small arrow marks the closed ones); the industry stands above the story's headline. Below 981px: the name only, and the result stands in the story. Solid blue on the open one looked too heavy. Never joined to the story: visitors read them as facts, not tabs (Akshay, 24 Dec 2026). The picture starts on the left edge of the second tab. All three results are the same size (28px), each starts on the same line as the words in the story above it, and the story's shadow stops before the tray.
- **Trading places** (homepage, For tech startups): one large open panel and two smaller ones; a chosen one swaps places with the open one.
- **Startup tabs** (saved for inner pages, What we do): a row of joined tabs over one white panel on the sky gradient. Square, the open
  tab marked by a 2px blue line and navy words. Left: headline, one sentence, three points, a link. Right: a tinted picture, edge to
  edge. On phones and tablets the tabs become rows that open.
- **Case studies on phones and tablets:** the industries are tabs on top of the card, one story at a time, and a button below names the
  next one. Never cards that scroll sideways (Akshay, 25 Dec 2026).
- **MOVE panels:** four tinted panels, each stronger than the last, one large letter each. On the homepage, one sentence and the link to outcome-based pricing stand after them (`.obl`): on desktop under the step names, level with the panels' bottom edge.
- **MOVE steps (stage pages, `MoveSteps.tsx`):** the four letters in one row, before The engagement. The page's own step is in brand blue and says "You are here"; the other three say when they start and link to their pages. It replaces any other section on the stages that follow. When the row is first seen the letters fill with blue from the bottom up, one after another, and only the page's own stays filled; pointing at another fills it (`ds/st-move.js`). Only the link at the foot of a step is clickable.
- **Phases (`Phases.tsx`, `ds/st-phases.css`, `ds/st-phases.js`):** how one stage runs. The names themselves are the headline (Frame. Find. Test. Fund.), with the blue line under the chosen one, exactly as wide as the name. Below: a title, one sentence, "You get" and the next step on the left; one white sample on the right, with the thin line and soft shadow of every graphic and no blue behind it. All phases share one height, so choosing one never moves the page. The sample slides in and plays once. The same on phones, with the sample below the words. A link with `data-ph="2"` opens the third phase.
- **Picker (`Picker.tsx`, `ds/st-picker.css`, `ds/st-picker.js`):** one short answer for each of a few choices, such as what the CEO, CFO, CMO, CTO and COO each get (approved 24 Dec 2026). The answer stands on a `#EAF0FF` panel: a 13px label, then one sentence of about ten words in the 24px name size (20 on phones). The choices are joined in one row under it, on white with hairlines, in 20px (16 on phones). The chosen one is solid button blue with white words, and the blue slides from one to the next. All answers share one height. Use it for three to five short names, one sentence each; anything longer is Phases or rows.
- **White paper (`PaperFeature.tsx`):** its own section straight before Why Rokkun, never below the questions. One wide panel: words on `#EAF0FF` left, the homepage's Insights picture right; the whole panel is the link and its bars grow on hover.
- **Lead lines, one rule for every page (Akshay, 24 Dec 2026):** the text straight under a headline, banner and next step included.
  - *Look, always the same:* Inter 500, 18px on every screen, line height 1.55, letter spacing -0.01em, `#3D4C68`. Never Space Grotesk, no second weight or colour inside it. Headlines and names are Space Grotesk; everything that is read as a sentence is Inter.
  - *Line breaks (Akshay, 25 Dec 2026):* on desktop, above a full-width block, the headline takes two even lines and so does its lead line, and the longer line of each fills about 70% of the 1080px, so the right side is not empty. Write to that length: about 54 to 62 characters for the headline, 155 to 175 for the lead line, using only what the page already says. `tests/standards.spec.ts` accepts 60% to 80%. Where Akshay asks for a shorter head, his wish wins: mark that `.st-head` with `data-short` (so far only "Our AI consulting services" on the AI strategy page, 25 Dec 2026). Small text (card names, lists, steps, tables, questions) that spills over by a word or two is shortened too. Text that needs two lines has two full ones (`text-wrap: pretty` in `ds/st-theme.css`). Facts, official names and certificates are never shortened.
  - *Position (Akshay, 25 Dec 2026: one below the other, without an empty right side):* always below the headline, on its left edge. On desktop, above a full-width block (`.st-head`), the headline is at most 840px wide and the lead line 780px, 20px apart. In a column beside a graphic it is 24px below and at most 760px wide; on phones and tablets 16px. The next step card, which has two columns, keeps it above the button.
  - *Homepage:* the same type. In For tech startups, Case studies and Insights, where a short headline stands above a full-width block, the lead line and its link stand on the right (`.st-side`), on the left edge of that block's last column and level with the headline's last line. Under the headline they left the right side empty (Akshay, 24 Dec 2026). Below 981px they stand under it. Why Rokkun and For enterprises have a graphic or list on the right, so there the lead line stays under the headline. The hero stands on deep blue, so its lead line is white (`.hx-lead`).
  - *Words:* a page moved to this theme keeps its full text; only headlines and lead lines are written to length, and small texts that spill over are shortened (Akshay, 25 Dec 2026). A second, smaller sentence never stands right under a lead line, because the two read as one block with mixed sizes. It goes 32px below, between two hairlines, 16px, where a figure or a list would stand (Akshay, 24 Dec 2026).
- **Side by side (words left, graphic right):** the left column holds everything: eyebrow, headline, lead line, then 32px below it a figure, list or link if there is one. The right column holds the graphic. Two equal columns 64px apart (10 to 13 for a wide table); the shorter column is centred on the taller one. The headline never runs above the graphic, because that leaves the left column empty.
  A list you pick from belongs to the left column too, and the same rule holds: equal columns, never a narrow one of 360 to 400px, where the headline breaks into four lines, the words run long and the graphic hangs too high (Akshay, 24 Dec 2026). In a graphic with many rows the 13px label stands above its answer. The standards test measures it.
- **Behind a graphic:** no colour, neither blue nor yellow (Akshay, 24 Dec 2026). Every graphic stands on one white card: 1px navy line at 8%, soft shadow `0 24px 48px -16px rgba(23,44,80,.16)`, 32px inside. Groups inside it, and the sample beside a list, use the near-white `#F7F8FB`. Blue stays for the one thing that matters: the active block, the ticks, the thin line. A picture that fills its own sample screen, such as the press camera in the case studies, stands on the pale sky `#F1F5FF` to `#C3D5FF`, never on solid blue (Akshay, 24 Dec 2026). It never looks like an app: no title bar, tabs, boxed or selected rows, or checkboxes, because visitors click them. Notes beside it are plain names with a thin line for the score.
- **Banner:** the button stands 32px under the lead line, on every page and screen (Akshay, 24 Dec 2026).
- **A filter row** (Trust and security): the question, the choices and the result are one line, so all are 16px Inter; the question in navy 500, the result in 400.
- **Questions** are Space Grotesk 400, 20px, on every page on a computer (phones: 17px, weight 500, below); at 500 the list read as a stack of headlines (Akshay, 24 Dec 2026). Shared in `ds/st-inner.css`.
- **FAQ, it moves on scroll (Akshay, 24 Dec 2026):** on desktop the headline, the lead line and the link stay in place, 176px from the top, while the questions pass beside them. That column holds nothing else, because it must be at least 200px shorter than the questions or nothing moves. The "right fit" card stands under both, in two columns, as its own block after the questions, so the headline never slides over it. Shared style `ds/st-faq.css`; the standards test measures it. Phones and tablets: one plain column.
- **Chips** are for short names in a row, such as the tools under "Built with" (Akshay, 24 Dec 2026): 13px Inter 500 in navy, near-white `#F7F8FB`, thin line, square corners, 6px by 10px inside, 8px apart. They are read, not pressed: no hover, no blue fill. Sentences and results ("You get") stay as text.
- **Text inside a graphic** is smaller than the page's: names 16px, everything else 13px, icons 16px in 28px tiles, lines 1px. At the page's own sizes a graphic looks crowded. The key beside or above a graphic (what each colour means) belongs to the graphic: names 14px, text 13px (Akshay, 24 Dec 2026).
- **Steps (How it runs):** the shared section as it was: one straight 2px line on top that draws from left to right, `#B7CCFF` to `#386AF8` to `#143DB2`, and white columns with hairlines between them. No coloured panels, no wave.
- **Phones and tablets:** what belongs together stands on one white card with hairlines between its parts, the same line and shadow as on the computer; no row of blue tints and no side bars.
- **Facts row:** three equal cells between two lines. The same on every page.
- **Insights papers:** three white sheets rising from the lower edge.
- **Next step:** a white card with headline left, text and button right, over a quiet moving field: small strokes on the homepage, the data mosaic on the four MOVE pages and Private and sovereign AI (`ds/st-mosaic.js`): tiles in cream and pale cyan at the edges, blue towards the card. It is the one from staging, with square corners, the same on every MOVE page (Akshay, 24 Dec 2026). No bars.

- **Menu (`ds/st-menu.js`, Akshay, 24 Dec 2026):** the same words in every menu, with one small picture per box. For enterprises: the four letters of
  Rokkun MOVE, 44px so they stay quiet, light to strong; they fill from the bottom when the menu opens and up to the step you point at. The box of
  each menu carries a picture of flat blocks in blues with one yellow part, which builds itself on opening and on hover. Links stand in cells between
  hairlines, names 18px. On hover no tint and no blue line on top, because that looked like a template, and no arrow: people did not like it (Akshay, 24 Dec 2026). The
  name turns blue and a 1.5px blue line draws under it from the left, like every text link. The Industries label is itself the link to all industries, with an arrow; there is no separate "All industries"
  item. No icons, no preview panel, no blue fills. On phones the letters stand beside the steps.

## Dark theme

On every page (24 Dec 2026). Layout, type, spacing, hovers and words are those of the light theme; only colours differ.

**Who sees it.** The device decides, until the visitor presses the switch in the header (`ds/st-dark.js`); their choice is kept in the browser.
A page without a dark theme stays light on every device and shows no switch.

**How it is made.** `tools/build/dark.ts` reads a page's own stylesheets at build time and writes a dark copy of every colour rule, using the one
colour map in `ds/st-dark-map.js`. The header and menu get theirs from the same map in the browser. So a change to a page's light styles reaches its
dark theme by itself. Never write a dark rule for something the map can do: correct the map, and every page gains.

**To give a page its dark theme**
1. Set `dark: '<name of the page's folder>'` in its `plan.ts`. The tests then expect it: every page has the dark theme.
2. Look at every section on desktop, tablet and phone, with hovers, tabs and pop-ups open.
3. Write by hand only what the map cannot know: in `ds/st-dark.css` if more than one page has it, else in `assets/css/pages/<id>/dark.css`.
   A page with a layout of its own on phones and upright tablets (`Phone.tsx`) gets a separate dark part for 980px and below, from `ds/st-phone.css` and by hand in `ds/st-phone-dark.css`.
   The shared phone layer (`ds/st-fold.css`), the pop-up frame and the chapter bar are in every page's dark stylesheet, and the page behind an open drawer goes darker. A class that a script puts on `<html>` itself must be named in `under()` in `dark.ts`.
4. A picture drawn on a canvas chooses its own colours: read `document.documentElement.dataset.theme` and listen for the `rk-theme` event (see `ds/st-field.js`).
   A page that the browser kept (Back in Safari) and other open tabs follow the visitor's newest choice (`follow` in `ds/st-dark.js`).
   Navy lines in a picture turn pale blue by themselves (`CANVAS` in `PageShell.tsx`). A picture made for a white page is dimmed in the page's `dark.css`.

| Use | Light | Dark |
|---|---|---|
| Page and sections | white | `#0B1120` |
| Quiet section | `#F1F6FF` | `#0F182C` |
| White card | white | `#131C30`, with a thin light edge, because a shadow hardly shows |
| Tinted panels, light to strong | `#EAF0FF` to `#B7CCFF` | `#162448`, `#172750`, `#1C3166`, `#233E80` |
| Headings, names | navy | `#F1F4FA` |
| Sentences; lead lines | `#4A5872`; `#3D4C68` | `#B9C4D8`; `#C5CFE0` |
| Links, eyebrows, the active item | `#143DB2` | `#8FB0FF` |
| Lines | navy at 12% | pale blue `#CDDBF7` at 15% |
| Buttons | blue; on hover a white panel grows, blue words | white with a blue square; on hover a blue panel grows, white words |
| Line under a link | blue; white on strong blue | lighter blue; white on strong blue |
| Banner of an inner page | pale cream, turning to apricot | strong blue `#162F7A`, turning to `#1B3C9C`. A dark blue near the page's own looked like no banner at all; teal, violet, plum and graphite were tried and blue kept (Akshay, 24 Dec 2026) |
| The deep blue hero, with its white button | | the same in both |

- Safari can darken a site by itself (Adaptive Dark Mode, Safari 27.3). `PageShell` tells it not to: a page with our dark theme shows ours,
  every other page stays light until it has one. Plain `color-scheme:light` does not stop it, only `light only` does.
- What is open or chosen is lighter than what surrounds it, never darker.
- Yellow stays a bright accent in a picture. It is never a large dark tint or a glow: on dark blue it turns brown.
- Words on a yellow label stay navy. White words on a blue blend: the blend keeps its strong blues (`#143DB2` to `#386AF8`).
- A pale green panel becomes a quiet sea green, a pale yellow one a blue.
- A part in its own shadow root (the sample screens of What we build) gets its dark styles in the browser, from `ds/st-dark.js`.
- A closing section is `#0B1120` behind its picture; the card on it is `#131C30`.
- An animation between colours is repeated under its own name in the dark stylesheet, which is switched off in the light theme.
- Text meets WCAG AA; `tests/dark.spec.ts` measures it on every page that has the theme.

## The homepage on phones (24 Dec 2026)

Designed for phones (640px and below), not the desktop layout made narrow. Tablets keep their own layout. Files: `css/pages/homepage/13-phone.css`, `js/pages/homepage/18-phone.js`,
and the phone part of the case studies in `12-page.js`; tested in `tests/home-phone.spec.ts`. The words are the same as on desktop.

- **Chosen by Akshay, 24 Dec 2026:** this is the first phone version he saw. Two others were turned down: everything edge to edge with one large statement (it read as static, running text), and the tablet components in one column with a scene that holds the scroll (it felt stuck). Sheets and cards keep their 20px margin.
- **Who we are:** as tall as the screen below the header and never held in place: the sentence stands in the middle at its usual size, the facts above the chapter bar (Akshay, 25 Dec 2026; shorter than the screen, it looked too small). While it passes, the words rise, the blue runs through them, the picture moves and the figures count up. The blue in the sentence drifts slowly through the words and back while the section is in view, on every screen size; it stands still for people who ask for less motion.
- **Facts:** three in one row, 26px over 13px, the same in Who we are and Why Rokkun. A tap does nothing, as on every figure (Akshay, 25 Dec 2026).
- **Rokkun MOVE™:** the four letters on top, one step at a time on one card, and a button under it that names the next step.
- **For tech startups:** three sheets on top of each other; the chosen one opens in place, always one open.
- **Case studies:** the names stand above the picture.
- **Why Rokkun:** the reasons are swipe cards with the next one showing at the edge and a line that follows, as on the inner pages (25 Dec 2026).
- **Swipes:** the MOVE card and the case studies follow the finger and turn to the next choice; the chapter bar turns to the next chapter. `tests/home-phone.spec.ts` swipes with a real finger.
- **Who we are:** one sentence in one size, with no second line: "Rokkun is an outcome-driven applied AI engineering studio for enterprises and startups." It says one thing: applied AI, outcome-driven (Akshay's choice, 25 Dec 2026, after a smaller line under a slogan was tried and turned down).
- **Insights:** one white sheet, one paper per row.
- **Motion while scrolling (Akshay, 24 Dec 2026: the page felt too static):** headlines come up word by word, then the lead line and link; rows and cards rise as they are reached, once. The banner, the statement, the startup sheets, the case study and the last card follow the finger (CSS `animation-timeline`; browsers without it show them still). With reduced motion nothing moves.
- **Logos:** every logo travels by itself; never one long moving strip, which is larger than a phone keeps in memory, so logos jerked and disappeared. The banner's moving picture rests while the logos are in view. No mask over moving rows, and only a mouse pauses them; on a phone a touch counts as a hover and stopped them for good.
- **Footer:** the large wordmark runs off the lower edge as on desktop; "All rights reserved." has its own line, with the office directly after it; 20px under the links, 12px between the lines, 40px above the wordmark (Akshay: three lines close together felt crowded).
- **How to move things:** animate only position and opacity (`transform`, `opacity`); the thin fill of a letter is the one exception. A choice never changes the height of the page. Never size anything from the
  window's height while the visitor scrolls: the browser's address bar changes it and the page would jump.

## The MOVE pages on phones (24 Dec 2026)

The four pages have one layout for phones and upright tablets (980px and below), after the homepage; tablets on their side and computers share the desktop layout (Akshay, 24 Dec 2026). An upright tablet gets the same page in one column of at most 720px, with larger type and more air. Each page has a `Phone.tsx` beside its other
layouts, built from one set of parts: `src/components/phone/kit.tsx`, `ds/st-phone.css`, `ds/st-phone.js`; tested in `tests/move-phone.spec.ts`. A phone loads none of the
page's other styles or scripts. The words come from the same content file as on desktop, in the same section order.

- **Banner:** the small title, the headline, one sentence and the button, with room around them, and the next section showing below. No large letter, no step line, no row of the four stages: each made it crowded (Akshay, 24 Dec 2026).
- **One card, one choice (`Deck`):** the choices on top, one body open, and a button under it that names the next one. Looks: letters, figures, names, numbers, a switch, a row of names, a list. All bodies share one place.
- **A graphic follows its choice:** the same parts change where they stand (the 40 cases, the review map, who runs what, one or twenty use cases). It is never a new picture.
- **What we do (`Sheets`):** three sheets on top of each other, one open, its sample below the words. **Longer lists (`Rows`)** open where they stand and everything below glides.
- **Save space, the right part for each job (Akshay, 24 Dec 2026, for the whole site):**
  - *Drawer (`Drawers`, `Sheet`)*: long lists, comparisons, large graphics and less important parts stand behind one row and rise from the bottom. A pop-up on desktop is always a drawer on a phone. It is the site's one pop-up frame, `RK.pop`.
  - *Accordion (`Rows`)*: questions and short answers, opened in place. One open at a time: opening one closes the other (Akshay, 24 Dec 2026).
  - *Swipe cards (`Swipe`)*: three to six equal points, such as the reasons in Why Rokkun. The next card always shows at the edge and a line follows. Nothing needed to understand the page stands only on a later card's end.
  - *Row of names that scrolls (`Deck` "scroll")*: four or more choices with names too long for one row.
  - *Names down the left (`Deck` "side")*: three to five steps with short names.
- **Chapter bar (`Dock`), on every page on a phone (Akshay, 24 Dec 2026):** a ring with the number of the section you are in, "Chapters" (opens the list in a drawer) and Get in touch. It comes up when the banner leaves and goes away at the footer. It looks the same on every page and never changes its width or its words: 12px from both sides on a phone, 440px in the middle on a portrait tablet (`st-phone.css` for the MOVE pages, the end of `st-fold.css` for the others). The chapters are the page's sections, named by their small titles. Because Get in touch is always in reach, **a phone page has no closing next step section**; the desktop layout keeps it.
- **Hand gestures (Akshay, 24 Dec 2026; `ds/st-swipe.js`):** a swipe on a card goes to the next or previous choice; the words and the line over the choices follow the finger. A swipe along the chapter bar goes to the next or previous chapter; a pull on a drawer's bar closes it. Every gesture is a shortcut: a button always does the same. Left to the phone: up and down (scroll), two fingers (zoom), the 24px at each edge (back). A card inside a card, and a zoomed page, answer to taps only.
- **List of chapters:** one look on every page: the title "On this page", a number and a name per row, and the tag "You’re here" at the end of the row you are in.
- **The page holds still:** a choice never changes the height of the page, and no scene holds the scroll. Only an accordion row that opens makes room.
- **Motion:** only position, opacity and clipping. Headlines come word by word, cards rise once, figures count up; the banner follows the finger. With reduced motion nothing moves.

## Accordions, drawers and taps on phones (25 Dec 2026)

Akshay, 25 Dec 2026: accordions jerked, drawers showed a plus, a tapped figure lit up and the next card did not. So each of these has one file, for every page.

- **Accordions: `ds/st-rows.js` moves every one,** on the MOVE pages, the homepage, the footer and inside drawers too. A row is a button with `aria-expanded` or a `<summary>`. A page's own script only says open or closed; it never sets a height, scrolls or closes the other rows.
  - One row is open at a time in a list.
  - The new places are set at once, then everything glides there. The page does not scroll, unless the tapped row would end up under the header.
  - Short texts of one card (the reasons in Why Rokkun) take the same room, so nothing below the list moves.
  - A plain plus or minus: it opens here. **An arrow up in its square: a drawer comes up.** Never a plus on something that opens a drawer.
- **Taps: `ds/st-tap.css`.** A phone has no hover.
  - *Answers a tap:* a link, a button, a tab, a row that opens, a card that leads somewhere. It dims to 60% for as long as the finger is on it. Nothing moves, grows or changes colour.
  - *Does not answer:* figures and stats, cards that only hold words, lists, pictures. If it does nothing, it shows nothing.
  - Write hover styles as always. `tools/build/touch.ts` keeps every `:hover` and `:active` rule for devices with a pointer when the site is built.
- **Questions:** one look on every page: the card with the switch "The right fit when / Not the right fit when", then numbered rows, 17px, weight 500, with a plain plus. They were 20px, the desktop size, which on a phone ran over three lines and stood larger than anything but the headline (Akshay, 25 Dec 2026). Up to seven stand there; of a longer list five, and a drawer.
- **Tests:** `tests/taps.spec.ts` taps rows and buttons on every page with movement on and measures every frame: no row turns back, jumps or takes the page with it, and no hover rule reaches a finger.

## Every other page on phones (24 Dec 2026)

980px and below is one approach for phones and upright tablets; tablets on their side and computers share the desktop layout (Akshay, 24 Dec 2026). Pages without a `Phone.tsx`
keep their `mobile/` or single layout, and one shared layer shortens it: `ds/st-fold.css` and `ds/st-fold.js`, words in `src/content/site/fold.ts`, tested in `tests/fold-phone.spec.ts`.
The script moves the page's own parts, never copies them. A new section is added in its list "where each one stands".

- **Rows that open:** reasons, use cases, beliefs, design steps, the sections of Privacy and Terms.
- **Drawers:** what a service delivers, comparisons, lists for the IT team, and everything a box of What we build says after its first line.
- **Swipe cards:** the four situations, photos and other cards of equal weight. The next card shows at the edge, and "1 of 4" with two arrows stands under them.
- **What we build:** names in one row, one box, a button that names the next one (`ds/st-bento.js`, "pick").
- **Chapter bar:** on every page with a closing next step section, which it replaces on phones. It steps aside for the last lines of the footer. Contact and White papers have none: Contact is the next step, and White papers keeps its closing section.
- **A choice never changes the height of the page:** the script makes every panel as tall as the tallest.
- **One accordion row open at a time (Akshay, 24 Dec 2026),** on every page, the homepage, the footer and inside drawers. Opening one closes the others. See "Accordions, drawers and taps on phones".
- **Hand gestures (Akshay, 24 Dec 2026),** on every page and the homepage. A sideways swipe on a block with tabs, steps or boxes opens the next or the previous one, and stops at the first and the last. It takes 48px One element has one swipe: a page's own handler on a block that has the shared one moves two steps at once.
  and more than twice the way up or down. It never starts on something that moves sideways itself, on a slider or a form field, within 24px of the edge (there it means "go back"), or while the page is zoomed. A drawer closes with a pull on its top bar.
  A gesture is always an extra: the same thing can be done with a tap.
- **No scene holds the scroll.** The story and the MOVE block move with their arrows.

Why these patterns: Nielsen Norman Group on bottom sheets, accordions, carousels and tables on phones, Baymard on tabs and long pages, Smashing Magazine on carousels.

## Sideways and zoom (24 Dec 2026)

`ds/st-lock.css` loads on every page. The page never moves sideways. Two-finger zoom stays on, because people with weak eyesight need it (Akshay, 24 Dec 2026), and the layout holds while zoomed.
A double tap and a tap into a form field no longer zoom the page: form fields are 16px or larger at 980px and below. Bars that float over the page hide while it is zoomed (`html.zoomed`, `js/site/site.js`).

## The inner page, section by section

The order and the look of every stage page, from AI strategy. A page leaves out what it has no content for; it does not invent a new look.

| Section | Desktop | Phone and tablet |
|---|---|---|
| Banner | flat pale cream that turns slowly to pale apricot, navy words, the lead line, one button | the same |
| The problem | three cells between hairlines (number 13, name 24, sentence 16), then a row of facts (40, words 16), then one closing line in 24 without a side bar | one white card, its three parts between hairlines; facts in two columns at 32 |
| Where leaders start | rows with one hairline each: number, name 24, sentence 16 | rows that open, then the matching way to start on a white card |
| MOVE steps | four letters in a row, this page's step in blue | the same, stacked |
| The engagement | headline and lead line across the full width; below them the words on the left and a quiet `#F1F6FF` panel with the questions on the right, both ending on one line. The questions are plain 16px sentences, never bold | the words, then the same quiet panel |
| How it runs | Phases, or on pages with named steps the four columns under one line (Steps) | Phases, with the sample below; steps one at a time on a white card |
| Words with a graphic | side by side: words left, the graphic on a white card right | the words, then the graphic |
| What we do | tabs on the sky gradient, the page's one core section | rows that open |
| Ways to start | one white card, three columns between hairlines, the top row on `#F7F8FB`; names 24 | part of "Where leaders start" |
| Outcomes | the sample on its white card, what the client leaves with as rows; then the Picker across the full width | the same, stacked |
| White paper | one wide panel, straight before Why Rokkun | the same, stacked |
| Why Rokkun | pale blue, four reasons and the facts row; lead line below the headline | a plain white panel, the record on `#C9D9FF` |
| Questions | headline, lead line and link stay in place left, the questions pass on the right; the fit card below both, in two columns | rows that open |
| Next step | white card over the data mosaic | the same |

Panels that step up in blue strength are no longer used (Akshay, 24 Dec 2026: too blue).
A panel that only holds text to read is the quiet `#F1F6FF`.

## Behaviour

- Nothing on the page moves when something is chosen: everything that can be opened in one place shares the height of the tallest.
- Tabs, phases and choices change on a click or the arrow keys, never by scrolling and never by themselves.
- Only a link is clickable, not the block around it (the white paper panel is the one exception). Links open in the same window.
- Every fact, cell, row and card answers to the pointer; names slide 6px, sentences stay still.

## Before a page is shown

1. `npm run typecheck`, `lint`, `check:rules`, `check:links`, `check:seo`, and the page's own tests.
2. List every text size on the page. Desktop 10 at most, phone 9 at most, all from the table under Type.
3. Look at every section at 1440, 1024, 768, 390 and 320, and open everything that opens: no movement, no sideways scroll.
4. Put it next to staging, section by section: nothing missing, no text shorter, nothing less polished. Go through "Corrections" line by line.
5. Read it once from top to bottom: no message twice, no price in a line about time.
6. Speed (Lighthouse) at least 0.9. Anything that moves starts after the page has loaded.

## Words

Short, but never cut to a slogan. Say what the client gets. Say how long, not what it costs, unless the question is about price. No negatives, no invented results, no message twice on a page.
™ stands only after the full names: Rokkun MOVE™ and Rokkun ONICX™.
