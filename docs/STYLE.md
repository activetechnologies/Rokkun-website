# Studio theme: style document

The look of the new homepage (approved 24 Dec 2026), written down so every other page can be moved to it.
Pages are **restyled, not redesigned**: sections, words and samples stay; colours, corners, type, spacing, lines, hovers and
backgrounds follow this file. Where it differs from older rules, this file wins on pages in the studio theme.

## How a page joins

1. Set `theme: 'studio'` in the page's `plan.ts`. The shell then loads `assets/ds/st-theme.css` (buttons, footer) and
   `assets/ds/st-nav.js` (header and menu), and closes the footer with the large wordmark.
2. At the end of the plan's body add `ds/st-inner.css`: square corners, white sections, headline sizes, blue lines, Why Rokkun, the
   questions, the white paper row and the next step, the same on every inner page.
3. What we do: use `src/components/shared/StudioTabs.tsx` with `ds/st-tabs.css` and `ds/st-tabs.js`, inside a section with the class
   `st-core` (the sky gradient). The page brings its words and one picture per tab: `Ranking`, `Steps` or `Base`.
4. Put what only this page has in `assets/css/pages/<id>/studio.css`, after the shared files.
5. Add the page to `STUDIO` in `tests/standards.spec.ts`, which measures it against this file.

First page done: AI strategy. Use it as the example.

## Character

Confident, calm and modern. Large type, much white, one strong blue. No navy fills, no grey bands, no rounded corners, no icons
on tabs or buttons (the arrow is the one exception), no 3D, no flow charts, no wireframe drawings.

## Backgrounds: one moment per page

White is the default. **Sections no longer alternate.** A page has at most two coloured sections:

| Role | Background | Homepage | Inner pages |
|---|---|---|---|
| Core section, exactly one | Sky gradient: `#D4E8FF`, blue `#A9CBFF` from the top right, aqua `#A8E6F2` bottom left, yellow `#FFE7AE` bottom right | For tech startups | What we do (What we build on the engineering pages) |
| Quiet section, one at most | Flat pale blue `#F1F6FF` | Insights | Why Rokkun, with the facts |
| Everything else | White | | |

- At least one white section lies between the two coloured ones.
- Two white sections in a row are separated by one hairline across the content width, never by a change of colour.
- Hero: deep ribbed blue on the homepage only. Inner pages have a flat banner in one light mustard (`#FFF1CF`):
  no ribs, no gradient. The whole colour turns slowly towards light apricot and back (`ds/st-drift.css`, a `<div className="st-drift">` first in the hero).
- Closing section: white, with the page's own faint pattern behind a white card. Footer: pale sky on every page.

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

## Type

Space Grotesk 500 for headlines, names and lead lines. Inter 400 for sentences, 500 for links and labels.

| Step | Desktop | Tablet | Phone |
|---|---|---|---|
| Section headline, two lines at most | 52 | 40 | 32 |
| Large item (the open panel) | 36 | 32 | 28 |
| Medium item (a step, a case) | 28 | 26 | 26 |
| Small item (a name in a list or card) | 24 | 22 | 22 |
| Lead line beside a headline | 20 | 20 | 18 |
| Sentences, list points, links | 16 | 16 | 16 |
| Labels, notes | 13 | 13 | 13 |
| Eyebrow, capitals, 2px letter spacing | 12 | 12 | 12 |
| Facts: number and words | 40, and 14 to 16 | 40, and 14 to 16 | 26 and 13 |

**Inner pages use fewer steps.** Desktop: 92 (hero), 52, 40 (facts), 36 (white paper, next step, open phase), 24 (names), 20 (leads), 16, 13, 12.
Phone: the hero, 32 (headlines and facts), 28 (next step and phase names), 24, 20, 18 (leads), 16, 13, 12. Nothing in between; the footer keeps its own 14px links.

The lead line beside a headline is Space Grotesk 500 in navy. A headline that would need three lines runs across the full width,
with the words and the panel starting on one line below it.

Text is left aligned. Text beside a panel starts at the panel's top, never centred against it.

## Spacing

| Where | Desktop | Tablet and phone |
|---|---|---|
| Above and below a section | 96 | 64 |
| Headline block to content | 48 | 32 |
| Eyebrow to headline, headline to lead, lead to link | 16, 24, 14 | same |
| Inside a panel or card | 32 | 24 |
| Between cards | 24 | 12 to 24 |
| Side of the screen | 40 | 40 tablet, 20 phone |

A section with one large component may fill the browser window exactly (window height less the 72px header). Its top and bottom
space then shrinks on shorter windows so nothing needs a second scroll.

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

Names in rows and cells slide 6px to the right on hover. Sentences, figures and headlines stay still.

Inner page hero: one flat colour that turns from light mustard to light apricot and back, 9 seconds each way (`ds/st-drift.css`).

Samples play once when they are opened: a list sorts itself, bars grow, figures come in row by row. Tabs still change only by click.

Curve `cubic-bezier(.22,1,.36,1)`; hovers .3s, lines .5s, entrances .85s. Everything that moves has a still version for people who ask for
less motion. Up, Down, Page Up, Page Down, Space, Home and End always scroll the page, also after a click on a tab or the menu.

## Components

- **Button:** one label, one arrow square. Blue; white on the deep blue hero.
- **Tabs of every kind:** the first is open; the others open on a click, never by scrolling. A tab row on top of a panel is only for What we do; in Phases the names are the section's headline. In the homepage's case studies the results stand under the picture in two lines (figure, caption) and the industry stands above the story's headline.
- **Trading places** (homepage, For tech startups): one large open panel and two smaller ones; a chosen one swaps places with the open one.
- **Startup tabs** (saved for inner pages, What we do): a row of joined tabs over one white panel on the sky gradient. Square, the open
  tab marked by a 2px blue line and navy words. Left: headline, one sentence, three points, a link. Right: a tinted picture, edge to
  edge. On phones and tablets the tabs become rows that open.
- **MOVE panels:** four tinted panels, each stronger than the last, one large letter each.
- **MOVE steps (stage pages, `MoveSteps.tsx`):** the four letters in one row, before The engagement. The page's own step is in brand blue and says "You are here"; the other three say when they start and link to their pages. It replaces any other section on the stages that follow. When the row is first seen the letters fill with blue from the bottom up, one after another, and only the page's own stays filled; pointing at another fills it (`ds/st-move.js`). Only the link at the foot of a step is clickable.
- **Phases (`Phases.tsx`, `ds/st-phases.css`, `ds/st-phases.js`):** how one stage runs. The names themselves are the headline (Frame. Find. Test. Fund.), with the blue line under the chosen one, exactly as wide as the name. Below: a title, one sentence, "You get" and the next step on the left; one white sample on a single blue stage on the right. All phases share one height, so choosing one never moves the page. The sample slides in and plays once. The same on phones, with the sample below the words. A link with `data-ph="2"` opens the third phase.
- **White paper (`PaperFeature.tsx`):** its own section straight before Why Rokkun, never below the questions. One wide panel: words on `#EAF0FF` left, the homepage's Insights picture right; the whole panel is the link and its bars grow on hover.
- **Lead lines:** two or three short lines at most. The rest of the thought goes in a plain 16px sentence below.
- **Phones and tablets:** panels are flat blue tints (`#EAF0FF`, `#DAE5FF`, `#C9D9FF`) without shadow or side bars; lists are rows with hairlines.
- **Facts row:** three equal cells between two lines. The same on every page.
- **Insights papers:** three white sheets rising from the lower edge.
- **Next step:** a white card with headline left, text and button right, over a quiet moving field: small strokes on the homepage, small squares that swell in waves on stage pages (`ds/st-squares.js`). No bars.

## Words

Short, but never cut to a slogan. Say what the client gets. No negatives, no invented results, no message twice on a page.
™ stands only after the full names: Rokkun MOVE™ and Rokkun ONICX™.
