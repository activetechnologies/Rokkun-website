# The Rokkun website design rule book

This is the only source of design rules for rokkun.io. Read it before you design, build or change anything a visitor sees,
also a preview, a mock-up or a single section. It holds only what counts today. Every rule is Akshay's decision.

How the theme's files work together is in [THEME-FILES.md](THEME-FILES.md). How a finished page is tested is in [QA-CHECKLIST.md](QA-CHECKLIST.md).

## Before you design

1. Read "The ten rules" and "Turned down" below, then the section for each thing you will touch. Take the newest version: `git fetch origin main`, and the
   open pull request if one changes this file.
2. Open the page on staging and one page of the same kind. Use what is there: the shared parts under "Components" come before anything new.
3. Write down, before the first drawing, which rules apply to the piece you are making. Check every version against that list before Akshay sees it.
   A version that breaks a rule is not shown, not even as one of several options.
4. If a rule stands in the way, or this file has no answer, ask Akshay. Never guess, and never take the answer from an older page, file, preview or skill.

**What wins when two things differ:** what Akshay says now, then this file, then the site on staging. Nothing else counts: no skill, no artifact, no file in the
project folder, no code comment and no memory of an earlier version. If staging and this file differ, tell Akshay and correct the one that is wrong.

**When Akshay decides something new:** change the rule here in the same pull request, in the section where it belongs. Replace the old rule, never add a second one
beside it, and write no history: Git keeps that. An idea Akshay turns down gets one line under "Turned down". If a test can measure the rule, add it to the test.

## The ten rules

1. **The banner of an inner page is one flat pale cream with words and at most one button.** No gradient, band, pattern, ribs, picture, graphic, figures or second link.
2. **White is the page.** One section on the sky gradient, one on flat pale blue, and the case studies band, which the homepage has on phones and tablets only. No grey bands and no sections that take turns in colour.
3. **Blue is the only strong colour.** Navy is for words, never a fill. Yellow is a small accent inside a picture.
4. **Corners are square**, everywhere.
5. **Two typefaces.** Space Grotesk 500 for headlines and names, Inter for everything read as a sentence. Only the sizes in the table under "Type".
6. **A dashed line starts every section**, and there are 96px above and below it, 64px on phones and tablets.
7. **The headline first, the lead line under it** on the same left edge. Words left, graphic right.
8. **Tabs change on a click only.** On a computer nothing on the page moves when one is chosen; on phones and tablets a choice takes the room it needs.
9. **What can be used answers to the pointer in one way; what is only read stays still.** On a phone, what does nothing shows nothing.
10. **Every rule holds in both themes and on every screen**: light and dark, computer, tablet and phone.

## Turned down

Never bring these back, not even as an option to choose from.

| Where | Not this |
|---|---|
| Banner | the sky gradient, drifting colour clouds, glass ribs, glass columns, bands, arrows or other patterns, a sample or product picture, a row of facts, a bright mustard, a line under the headline |
| Backgrounds | grey bands, sections in alternating colours, panels that step up in blue, glows (one exception: the light around the field of our AI, see "Next page"), blue or yellow behind a graphic (one exception: the pictures of the projects on the case studies overview, see "Behind a graphic") |
| Lines | the three-colour line in yellow, aqua and blue, plain lines between sections, plus signs where lines cross |
| Shape | round corners, 3D, isometric or wireframe drawings, blocks with depth, flow charts, icons on boxes, tabs or buttons |
| Colour | navy buttons, tabs, tags or cards; a chosen tab filled with blue (the Picker is the one exception); green or orange for a state |
| Guides page | a grid of small charts and figures, one per guide, with a text link "Read the guide" that gets lost between them |
| Page numbers | bare figures under a thin line, with Previous and Next far away at the edges |
| Layout | the lead line beside the headline (the homepage has three exceptions, see "Lead lines"), a headline across the top of a graphic, an empty left column, large outlined numbers |
| Movement | tabs that change by themselves or on scroll, a scene that holds the scroll, How it runs as a wave or in many colours |
| Next step | bars, 3D scenes or line drawings behind the card, extra links in it, long words: a headline of two lines, one sentence and a short note are enough |
| Menu | a tint, an arrow or a line on top on hover, icons, a preview panel, a separate "All industries" item |
| Phones | a row of cards that runs off the screen, except the shared swipe cards; tablet or desktop parts made narrow; a closing next step section where the bar or the homepage's button has Get in touch |

## Character

Confident, calm and modern. Large type, much white, one strong blue. A new section continues the parts the site has; it never brings a look of its own.
A graphic is there only when it explains something better than words.

## The banner

| | Rule |
|---|---|
| Colour | flat `#FFFBF1`. The whole surface turns slowly to pale apricot (`#FDF1E2` at half strength) and back, 9 seconds each way (`ds/st-drift.css`) |
| In it | the small title, the headline in two lines, the lead line, one button. Nothing else. A stage page of Rokkun MOVE™ after the first adds one line on a computer that says which step it is. A case study story also has its white card with the facts of the project; no other page gets a card. A guide has one row of small lines (13px) under the button: its author first, then who it is for and when it was checked |
| Words | headline Space Grotesk 500 in navy, up to 92px; on phones up to 44px. Guides 76, a case study story 60, Contact 62 |
| Button | 32px under the lead line, on every screen. Lists (White papers, Guides) and legal pages have none |
| Height | exactly one screen on service, industry and About pages, on phones too (`100svh`). Lists, guides, case studies and legal pages start with their content |
| Dark theme | flat `#162F7A`, turning to `#1B3C9C` |
| Homepage | the one exception: deep ribbed blue with white words and a white button. Its height is the screen with the browser's bars folded away (`100lvh`), so the next section never shows under it; the words stay above the bars (Akshay, 26 Dec 2026) |

The colour of the browser's bar follows the banner while it is at the top (`ds/st-dark.js`). `tests/standards.spec.ts` checks the banner of every page.

## Backgrounds

White is the default.

| Role | Background | Homepage | Inner pages |
|---|---|---|---|
| Core section, one at most | sky gradient: `#E6F1FF`, blue `#A9CBFF` from the top right, aqua `#A8E6F2` bottom left, yellow `#FFE7AE` bottom right (`.st-core`) | For tech startups | What we do; Use cases on the industry pages |
| Quiet section, one at most | flat pale blue `#F1F6FF` | Insights | Why Rokkun with the facts; the self-check or calculator of a guide |
| Case studies | flat blue `#E4EDFF` from edge to edge, white cards, and the slowly moving arrows (`ds/st-arrows.css`) | on a computer white, without the band and the arrows; on phones and tablets the band with the arrows | the band with the arrows, on every page that has them |
| Everything else | white | | |

- At least one white section lies between the core section and the quiet one. The case studies band may stand right beside the quiet section, because it is one step stronger.
- Closing section: white, with a faint flat pattern behind a white card.
- Footer: pale sky, the same on every page.

## Colour

| Use | Value |
|---|---|
| Headings, names, points | navy `#172C50` |
| Sentences | `#4A5872`; on a tinted panel navy, with labels in `#3D4C68` |
| Lead lines | `#3D4C68` |
| Links, eyebrows, the active item | `#143DB2` |
| Buttons | gradient 112°, `#1D4CD0` to `#3565F2` |
| Active lines | gradient 90°, `#143DB2` to `#386AF8` |
| Tinted panels, light to strong | `#EAF0FF`, `#DAE5FF`, `#C9D9FF`, `#B7CCFF` |
| A panel that only holds text to read | `#F1F6FF` |
| Groups inside a graphic, chips | near-white `#F7F8FB` |
| Accent, inside pictures only | yellow `#FFC44D`, `#FFDC94` |
| A state in a graphic | met or correct: blue on `#EAF0FF`; missed or waiting: navy on `#FFF1CF` or `#FFDC94` |

`#386AF8` is never the colour of words. `npm run check:rules` holds the full list of colours and refuses any other.

## Lines

| Where | Line |
|---|---|
| Between sections | dashed, 1.5px `#D3DAE6`, as wide as the content |
| Inside a white section | 1px navy at 12%: `rgba(23,44,80,.12)` |
| On a tinted blue panel | 1px brand blue at 40%: `rgba(20,61,178,.4)`; the line for white is too faint there |
| Between rows of a list | under each row, the full width of the list, 10 to 12px above and below the words |
| Active item | 2px gradient line on top of a cell or under an open tab. **Never upright beside a row, a list or a text:** an open row or a chosen name turns `#143DB2` instead (Akshay, 26 Dec 2026). The line starts and ends exactly with the cell, and an open tab has one straight edge with the panel under it. A mark that glides under several tabs is as wide as the whole row and is cut to the open one with `clip-path`; a narrow mark that is moved steps out by part of a pixel (`tests/edges.spec.ts`) |
| Page frame | two faint upright lines at the edges of a 1152px frame; content sits 36px inside (1080px) and never touches them |

- **Never two lines under each other with nothing between them.** One line closes a list, a row or a card. When a list stands last in a row that opens, or right above a row, a table, a set of facts or the edge of its card, one of the two lines goes. `tests/lines.spec.ts` looks for pairs on every page, also with every row, tab and drawer open.
- **Between sections:** above every section, also where the background changes colour. None above the first section after the banner and none above the closing one. `ds/st-sep.css` draws it on
  every page and every screen, so a new section needs nothing; the homepage draws the same line in `homepage/02-home.css`.
- **Upright:** without a break from the first section below the banner to the last one before the closing section, and again through the footer. None in the banner or behind the closing card.
- **Under a link:** always `var(--st-line)`, never a colour of its own. It is blue; on a strong blue surface it is white, in both themes. Give that surface the class `st-on-blue`.

## Type

Space Grotesk 500 for headlines, names and figures. Inter 400 for sentences, 500 for lead lines, links and labels. Text is left aligned.

**The whole list of sizes (Akshay, 27 December 2026: "comprehensive font size rules, so it's not missed again").** Find the job of the text in the first column and take its size. Computer is 981px and wider, tablet 641 to 980, phone up to 640. A text without a row here takes the size of the job closest to it; a new row needs Akshay's yes.

| The job of the text | Computer | Tablet | Phone |
|---|---|---|---|
| **Headlines** | | | |
| Banner of a page | up to 92 | 48 to 72 | 35 to 44, so that the longest line fits |
| Banner of a guide | 76 | 48 | 43 |
| Banner of a case study story, Contact | 60 to 62 | 40 to 56 | 40 |
| Section headline, two lines at most | 52 | 40 | 32 |
| Large item: the open panel, the white paper, the next step, the next story, a figure or an answer with words in a guide | 36 | 32 | 28 |
| Medium item: a step or a case on the homepage, the open step on the MOVE pages | 28 | 26 | 26 |
| **Names** | | | |
| A name in a row of three or four columns, on a card, in the steps of how we work; a closing line under a section | 24 | 22 | 22 |
| A name in five narrow columns, or on a card with its own picture | 20 | 20 | 20 |
| A tab, or a name in a list you pick from | 20 | 16 to 20 | 16 to 20 |
| A question in the questions and answers | 20 | 17 | 17 |
| **Reading** | | | |
| Lead line | 18 | 18 | 18 |
| Sentences, list points, links, the section links under the header | 16 | 16 | 16 |
| The label of a button, a choice in a form or a tray | 16 | 16 | 16 |
| **Figures** | | | |
| A key figure, also in a graphic | 40 | 40 | 26 to 32 in a row or list, 40 alone |
| The figure of a case study beside its picture | 36 | 32 | 28 |
| The result of a calculator | 52 | 40 | 40 |
| The words under a figure | 16 | 16 | 13 |
| **Small text** | | | |
| A name inside a graphic | 16 | 16 | 16 |
| Labels, notes, captions, numbers of a list, everything else inside a graphic, the four letters of MOVE | 13 | 13 | 13 |
| Eyebrow, capitals, weight 600, 2px letter spacing | 12 | 12 | 12 |

- **Only these sizes.** Computer: 12, 13, 16, 18, 20, 24, 28, 36, 40, 52. Tablet: 12, 13, 16, 17, 18, 20, 22, 26, 32, 40. Phone: 12, 13, 16, 17, 18, 20, 22, 26, 28, 32, 40. Nothing in between (never 14 or 15), nothing under 12, nothing that grows with the screen except the banner. A page has ten sizes at most on a computer and nine on a phone.
- **Same job, same size.** Every headline with an eyebrow above it is a section headline, also a second one inside a section, such as Rokkun ONICX™. Two texts of the same kind in one section never differ, also when one of them is open or chosen: that shows in colour.
- **A bigger text stands above a smaller one.** Headline, then name, then sentence, then label; a name is never larger than the headline of its section, and a sentence never larger than the lead line.
- **When the words don't fit,** shorten the words or give them more room. Never make the text smaller.
- **Five exceptions, and no others:** the footer (links and labels 14), Privacy and Terms (a document: headlines 28, names 20, text 17, side list and tables 14 and 15), the picture of a product's screen or of a white paper's cover (it is a picture), one figure or word that is itself the picture of a section ("19" on Our story, "Week 1" on Careers), and a phone held sideways, where a section may use 14, 15 and 21 because the screen is only 290px high.
- **For a new section or page:** use the shared parts (Components); their sizes are right. Write a size only for a text that no shared part has, take it from the table, and look at it at 1440, 820 and 390px. Never copy a size from an older page.
- **How it is checked:** `tests/sizes.spec.ts` opens every page, new ones too, at 1440, 820 and 390px, and measures every visible text against the list of sizes. For buttons, columns, tabs and figures it also checks the job. What it can't see is a listed size on the wrong job in a new kind of section: look that up in the table yourself. `ds/st-size.css` evens out the older pages.

## Spacing

| Where | Desktop | Tablet and phone |
|---|---|---|
| Above and below a section | 96 | 64 |
| Headline block to content | 48, or 32 above a block that fills the screen | 32 |
| Eyebrow to headline | 16 | 12 |
| Headline to lead line | 20 above a full-width block, 24 in a column | 16 |
| Lead line to a figure, list or second sentence under it | 32 | 32 |
| Inside a panel or card | 32 | 24 |
| Between cards | 24 | 12 to 24 |
| Side of the screen | 40 | 40 tablet, 20 phone |

The space around a section never depends on the height of the window. A large component may follow the window's height, but the space above and below it stays, on short laptop
windows too. `npm run test:spacing` measures every section of every page. After a change on purpose, run `npm run test:spacing:baseline` and commit the file.
**One screen per section.** On inner pages a section's main part, such as a panel, a table or a set of boxes, is seen at once: at most 771px on a computer (a window of 900 less the header and the chapter bar), and about 660px on a phone. The space around the section stays.
When a section is too tall, take these steps in this order: put equal parts side by side; tighten the inside of cards and rows; for a list beside a picture, keep the names and open one part (`ds/st-list.js`, on computers); on a phone, let equal cards move sideways or stand behind a row that opens a drawer. Words keep their size and are never cut.
Notes and links under the main part may stand below the screen. Long reading runs on: guides, case stories, Privacy, Terms, the questions, and lists people search, such as the technologies and open jobs. Sizes for all pages: `ds/st-fit.css` (sizes only, never a colour, because the dark theme does not read it). `tests/one-screen.spec.ts` measures it.
Outside the case studies, no word is hidden to save height: what does not stand open is always one tap away.
**The case studies fit one screen on every page**, on computers, tablets and phones: from the small title to the choices everything is seen at once under the header, on inner pages under the chapter bar too.
On phones that is the height Safari leaves with its bars showing, about 660px on an iPhone.
The picture takes the height that is left; the words keep their size and are never cut, so on a very short window the section runs on.
On inner pages the lead line gives way first: phones and laptop windows up to 860px high leave it out, never with a filler line in its place. "What we engineered" is left out on phones and in windows up to 740px high. A new headline takes three lines at most on a phone. `tests/case-studies.spec.ts` measures it.

## Shape and depth

- Corners are square: buttons, cards, inputs, pictures, tags, pop-ups. Round are only real round things: a dot, a map pin, a radio button, a spinner, and the frame of a phone or photo in a product picture.
- A white card that lifts off the page: `0 1px 2px rgba(23,44,80,.05), 0 20px 50px rgba(23,44,80,.1)`.
- The white card behind a graphic: 1px navy at 8%, `0 24px 48px -16px rgba(23,44,80,.16)`.

## Hover and motion

| Element | On hover |
|---|---|
| Button | the arrow's square grows until it fills the button, the words change colour once, a line draws under them |
| Text link | a blue line draws under the words from the left, the arrow moves 4px. When the link takes two lines, the arrow follows the last word, never alone at the right (Akshay, 26 Dec 2026) |
| Fact, logo, table cell, box | pale sky `#F1F6FF` and a 2px blue line drawn along the top, over the full width |
| White card | the shadow deepens; the card stays where it is |
| Name in a list, row or cell | turns `#143DB2` and slides 6px to the right |
| A step on a line (a square with a number and a name) | its square turns pale blue with a blue edge and the name turns blue; no tint around them |
| A row of plain text, such as a numbered list | the tint only, no line |

- The tint can be seen: pale sky, never white on white or near-white grey. It leaves at least 16px of room left and right of the words, pictures and arrows in it, also in the first cell of a row.
- **Small rows inside a graphic, a sample or a panel** ("We deliver", a bill, a check list) and chips have no hover: they are read, not chosen. Sentences, figures and headlines stay still.
- Only a link is clickable, not the block around it. The white paper panel and the cards of the case studies are the exceptions. Links open in the same window.
- **Choosing never moves the page:** on a computer everything that opens in one place has the height of the tallest. On phones and tablets a choice takes only the room it needs, see "Every other page on phones". Tabs, phases and choices change on a click or the arrow keys, never by scrolling and never by themselves.
- Samples play once when they are opened: a list sorts itself, bars grow, figures come in row by row.
- Curve `cubic-bezier(.22,1,.36,1)`; hovers .3s, lines .5s, entrances .85s. Accordions have a softer curve of their own, see "Accordions, drawers and taps". Movement starts after the page has loaded, and everything that moves has a still version for people who ask for less motion.
- Up, Down, Page Up, Page Down, Space, Home and End always scroll the page, also after a click on a tab or the menu.
- Tests: `hover-lines.spec.ts` measures every line under a link, `hover-room.spec.ts` the room around every hover.

## Components

Use the shared part. Change a part in its own file, for every page at once, never in one page.

- **Button:** one label, one arrow square. Blue; white on a strong blue surface, such as the hero of the homepage and the result of a calculator. There is no second kind (Akshay, 26 Dec 2026): the button that opens
  the next step, story or box ("Next: Fix what matters") is this same button, as wide as its card, and says "Back to ..." with the arrow turned at the end. Never a pale row, a white box with a line, or an arrow without its square.
  Use `NextButton.tsx` (`.st-nx` in `ds/st-theme.css`). On the first step there is no greyed out back arrow beside it. `tests/buttons.spec.ts` checks it.
- **Tabs of every kind:** names in Space Grotesk 500, 20px, `#4A5872` until chosen, then navy. The first is open; the others open on a click, never by scrolling. A tab row on top of a panel is only for What we do; in Phases the names are the section's headline. In the homepage's case studies one pale tray (`#EAF0FF`, on the blue band of phones and tablets `#DAE5FF`, 8px padding) stands 16px under the story, and a white slab with a 2px blue line on top slides to the open case: always two lines, never three: the figure, then the caption, with no words such as "View case" or "Now showing" (a small arrow marks the closed ones); the industry stands above the story's headline. Below 981px: the name only, and the result stands in the story. The tray is never joined to the story, because visitors then read the tabs as facts. The picture starts on the left edge of the second tab. All three results are the same size (28px), each starts on the same line as the words in the story above it, and the story's shadow stops before the tray.
- **Trading places** (homepage, For tech startups): one large open panel and two smaller ones; a chosen one swaps places with the open one.
- **What we do (`StudioTabs.tsx`; on the startup pages `StartupOffer.tsx`):** a row of joined tabs over one white panel on the sky gradient. Square, the open
  tab marked by a 2px blue line and navy words. Left: headline, one sentence, three points, a link. Right: a tinted picture, edge to
  edge, or a list of names on near-white `#F7F8FB`, one open at a time. On phones and tablets the tabs become rows that open; on the MOVE pages three sheets.
- **Case studies on phones and tablets:** the industries are tabs on top of the card, one story at a time. On inner pages a button below names the
  next one on tablets; on phones a tab or a swipe turns to it, and the result stands on one line under the picture. The picture has the full width of the card and runs off its bottom edge only, where it fades out, so no word in it is cut. Never cards that scroll sideways.
- **MOVE panels:** four tinted panels, each stronger than the last, one large letter each. On the homepage, one sentence and the link to outcome-based pricing stand after them (`.obl`): on desktop under the step names, level with the panels' bottom edge.
- **MOVE steps (all four stage pages, `MoveSection.tsx` on computers, `MoveCard` in `phone/kit.tsx` on phones and upright tablets):** the four letters in one row, straight after the section on the opening problem (on AI strategy after the three ways to start; decided by Akshay, 26 Dec 2026). The eyebrow is Rokkun MOVE™. The four headlines lead from page to page: First, Next, Now, Then. The lead line says what the reader arrives with and leaves with. The page's own step is in brand blue and says "You are here"; the other three say when they start and link to their pages. On phones the card opens on the page's own step. The words of all four steps stand once, in `src/content/site/move-steps.ts`. When the row is first seen the letters fill with blue from the bottom up, one after another, and only the page's own stays filled; pointing at another fills it (`ds/st-move.js`). Only the link at the foot of a step is clickable.
- **Phases (`Phases.tsx`, `ds/st-phases.css`, `ds/st-phases.js`):** how one stage runs. The names themselves are the headline (Frame. Find. Test. Fund.), with the blue line under the chosen one, exactly as wide as the name. Below: a title, one sentence, "You get" and the next step on the left; one white sample on the right, with the thin line and soft shadow of every graphic and no blue behind it. All phases share one height, so choosing one never moves the page. The sample slides in and plays once. The same on phones, with the sample below the words. A link with `data-ph="2"` opens the third phase.
- **Picker (`Picker.tsx`, `ds/st-picker.css`, `ds/st-picker.js`):** one short answer for each of a few choices, such as what the CEO, CFO, CMO, CTO and COO each get. The answer stands on a `#EAF0FF` panel: a 13px label, then one sentence of about ten words in the 24px name size (20 on phones). The choices are joined in one row under it, on white with hairlines, in 20px (16 on phones). The chosen one is solid button blue with white words, and the blue slides from one to the next. All answers share one height. Use it for three to five short names, one sentence each; anything longer is Phases or rows.
- **White paper (`PaperFeature.tsx`):** its own section straight before Why Rokkun, never below the questions. One wide panel: words on `#EAF0FF` left, the homepage's Insights picture right; the whole panel is the link and its bars grow on hover.
- **Lead lines:** the text straight under a headline, banner and next step included.
  - *Look, always the same:* Inter 500, 18px on every screen, line height 1.55, letter spacing -0.01em, `#3D4C68`. Never Space Grotesk, no second weight or colour inside it. Headlines and names are Space Grotesk; everything that is read as a sentence is Inter.
  - *Only where it says something (Akshay, 25 Dec 2026):* a lead line stands only where it tells the reader something the headline doesn't: a fact, a figure, a reason, a condition. Otherwise there is none, and the block follows the headline. It has no minimum length and is never written to fill the width; one short line is fine. Never: a second way to say the headline, a list of what the cards below say, "Straight answers to what leaders ask us", "Pick one below", or an excuse such as "told without the client's name". What matters goes in the first sentence.
  - *Line breaks:* on desktop, above a full-width block, the headline takes two even lines, and the longer one fills about 70% of the 1080px, so the right side is not empty: about 54 to 62 characters, using only what the page already says. `tests/standards.spec.ts` accepts 60% to 80%. Where Akshay asks for a shorter head, that wish wins: mark that `.st-head` with `data-short` (so far only on the MOVE pages, for headlines whose words he approved one by one on 26 Dec 2026: the MOVE steps on all four, The execution gap, Where leaders start and What we do on AI strategy, How it runs on Prepare your data and systems, and What we do, Rokkun ONICX™ and Why Rokkun on Put AI to work). Small text (card names, lists, steps, tables, questions) that spills over by a word or two is shortened too. Text that needs two lines has two full ones (`text-wrap: pretty` in `ds/st-theme.css`). Facts, official names and certificates are never shortened.
  - *Position (one below the other, without an empty right side):* always below the headline, on its left edge. On desktop, above a full-width block (`.st-head`), the headline is at most 840px wide and the lead line 780px, 20px apart. In a column beside a graphic it is 24px below and at most 760px wide; on phones and tablets 16px. The next step card, which has two columns, keeps it above the button.
  - *Homepage:* the same type. In For tech startups, Case studies and Insights, where a short headline stands above a full-width block, the lead line and its link stand on the right (`.st-side`), on the left edge of that block's last column and level with the headline's last line. Under the headline they left the right side empty. Below 981px they stand under it. Why Rokkun and For enterprises have a graphic or list on the right, so there the lead line stays under the headline. The hero stands on deep blue, so its lead line is white (`.hx-lead`). For tech startups closes with one small line, the Bay Area founders, a sentence of 16px and weight 400, 24px under the three tiles and outside them (`.st-trust`; Akshay, 26 Dec 2026).
  - *Words:* A second, smaller sentence never stands right under a lead line, because the two read as one block with mixed sizes. It goes 32px below, between two hairlines, 16px, where a figure or a list would stand.
- **Side by side (words left, graphic right):** the left column holds everything: eyebrow, headline, lead line, then 32px below it a figure, list or link if there is one. The right column holds the graphic. Two equal columns 64px apart (10 to 13 for a wide table); the shorter column is centred on the taller one. The headline never runs above the graphic, because that leaves the left column empty.
  A list you pick from belongs to the left column too, and the same rule holds: equal columns, never a narrow one of 360 to 400px, where the headline breaks into four lines, the words run long and the graphic hangs too high. In a graphic with many rows the 13px label stands above its answer. The standards test measures it.
- **Behind a graphic:** no colour. Every graphic stands on one white card: 1px navy line at 8%, soft shadow `0 24px 48px -16px rgba(23,44,80,.16)`, 32px inside. Groups inside it, and the sample beside a list, use the near-white `#F7F8FB`. Blue stays for the one thing that matters: the active block, the ticks, the thin line. A picture that fills its own sample screen, such as the press camera in the case studies, stands on the pale sky `#F1F5FF` to `#C3D5FF`, never on solid blue. It never looks like an app: no title bar, tabs, boxed or selected rows, or checkboxes, because visitors click them. Notes beside it are plain names with a thin line for the score.
  - *The one exception, `/insights/case-studies` only:* each project's picture stands on a flat colour that belongs to its sector: `#D5E1FE`, `#D9F0DC`, `#FBE1BD` or `#CDEDF0`; in dark
    `#24489A`, `#155463`, `#4A6BB8` and `#155463`, in the same order. The projects follow one by one, and the picture and the words change sides from row to row.
- **Guides page (`Overview.tsx` and `Peek.tsx` in `pages/guides`):** one guide per row: label, name 36, one sentence and the button "Read guide" on the left; on the right a piece of the guide itself on the pale sky. The button always stands beside or under the picture, never in it, and is the solid blue one. Above the list four filters in the look of the case studies: topic (the technology), your question, industry, and the country of the prices, below it the page numbers.
- **Use cases of an industry (`UseCases.tsx` in `pages/industry`):** the kinds of use case stand together on the left, each with its name, how many there are and a few words; beside them up to six cards, each with a piece of its sample, the name and one sentence. Three cards take a row each. A card opens the whole use case in the pop-up: today, with AI and what you get from us on the left, the sample on the right, Previous and Next, and "Talk to us about this". In the drawer the name of the next use case stands left of two solid arrow squares, above that button (Akshay, 27 Dec 2026). On phones and upright tablets the kinds are one row of names that scrolls, and each use case is a shared swipe card with its picture, name, one sentence that says what we would build, and "See how it works", which opens the drawer; the next card shows at the edge. Never a grid of names over a list of rows: it looked cluttered (Akshay, 27 Dec 2026). Nothing plays by itself.
- **Who wrote a guide (`By` in `Guide.tsx`):** under the sources, 64px below them (48 on phones), a flat `#F1F6FF` panel with the author's photo from Our story on the left, 160px wide and 4:5. Beside it "Written by" in 13px, the name in 24 (22 on phones), the role, and one sentence on experience. On phones the photo is 96px and the sentence runs below. It is only read, so it has no hover and no link (Akshay, 27 Dec 2026).
- **Links inside a guide's text (`Words` in `guides/parts.tsx`):** written in the content file as `[words](route id)`, blue with a thin line that always shows, so they can be told from the text without a mouse. One to three in a guide, in a lead, a note or the text under a chart, and only where the other page answers the reader's next question. The words of the link name what that page is about. Never "click here", and never to another website.
- **Page numbers (`Pages.tsx`, `ds/st-pages.css`, `ds/st-pages.js`):** the one way to split a long list, on every page that has one (Akshay, 25 Dec 2026): guides and case studies today. Six entries a page, and no "Show more" button. On the left "Guides 7 to 12 of 40"; on the right one joined bar in the look of the filters with Previous, the numbers and Next. The open page is solid blue; at the first and last page Previous or Next turns grey but stays. Phones have two arrows with "Page 2 of 7" between them. A new page starts at the top of the list, a filter starts on page 1, and the address keeps both. A list that fits on one page has no bar.
- **A filter row** (Trust and security): the question, the choices and the result are one line, so all are 16px Inter; the question in navy 500, the result in 400.
- **Currency of a calculator** (`Payback.tsx`): the first row of the form, INR, USD, AUD and EUR as joined names in 16px Inter 500, the chosen one navy over a 2px blue line. A guide
  in another currency offers its own first. The calculator of any other guide starts in the currency of the visitor's country (Akshay, 27 Dec 2026); GBP and AED then take the place of AUD, so four stay in the row. Choosing one converts every amount; the rates are in `src/content/guides/currencies.ts`, and the page shows no date for them.
- **Questions: one component, `Faq.tsx`, with one style and one script (`ds/st-faq.css`, `ds/st-faq.js`), on every page, phone and computer** (Akshay, 26 Dec 2026). A page gives it only its words: small title, headline,
  questions, and the two "right fit" lists if it has them. No page has question rows, styles or a script of its own, and no other file styles `.faq`. To change how questions look or move, change these three files. `npm run check` stops a page that builds its own, and `tests/faq.spec.ts` compares every page with the first one.
  - *A row:* the question in Space Grotesk, 400 and 20px on a computer, 500 and 17px on phones and upright tablets; a hairline under it; a plus that becomes a minus. The open question is `#143DB2`; no line stands beside it. On phones the number (13px) stands in front and the plus is plain; on a computer the plus stands in its pale square. The answer is 16px.
  - *Computer:* the headline and the link stay in place, 176px from the top, while the questions pass beside them. That column holds nothing else, because it must be at least 200px shorter than the questions or nothing moves. The "right fit" card stands under both, in two columns.
  - *Phone and upright tablet:* headline, the "right fit" card with its switch (it takes the room of the open list; on the MOVE pages that of the longer one), the rows, the link. Up to seven rows stand there; of a longer list five, and a drawer.
- **Chips** are for short names in a row, such as the tools under "Built with": 13px Inter 500 in navy, near-white `#F7F8FB`, thin line, square corners, 6px by 10px inside, 8px apart. They are read, not pressed: no hover, no blue fill. Sentences and results ("You get") stay as text.
- **Text inside a graphic** is smaller than the page's: names 16px, everything else 13px, icons 16px in 28px tiles, lines 1px. The key beside or above a graphic (what each colour means) belongs to the graphic: names 16px, text 13px.
- **Steps (How it runs, `HowWeWork.tsx`):** one straight 2px line on top that draws from left to right, `#B7CCFF` to `#386AF8` to `#143DB2`, and white columns with hairlines between them. On phones one step at a time, with a button that names the next.
- **Phones and tablets:** what belongs together stands on one white card with hairlines between its parts, the same line and shadow as on the computer; no row of blue tints and no side bars.
- **Facts row:** three equal cells between two lines. The same on every page.
- **Insights papers:** three white sheets rising from the lower edge.
- **Next step:** a white card with headline left, text and button right, over a quiet moving field: small strokes on the homepage, the data mosaic on the four MOVE pages and Private and sovereign AI (`ds/st-mosaic.js`): square tiles in cream and pale cyan at the edges, blue towards the card. The digital twin pages have a wave of small dashes (`ds/st-twin-field.js`). Every pattern is flat: one simple mark repeated across the whole section.
  The card is 1080 by 448 on every page, 64/48 inside, with its content in the middle: label 12, headline 36 (28 on phones), lead line 18 level with the headline, button 24px under it, note 13. Only the button and its note, no extra links; a list that is not links goes bottom left, under the headline.
  On the For enterprises and For tech startups pages the card holds the enquiry form instead of a button (see below): label, headline, lead line and note left, the form right, two equal columns 64px apart, both starting on one line. It grows when the second step opens. On phones this section is left out, because Get in touch is always in reach.
- **Enquiry form (`AskForm.tsx`, `ds/st-ask.css`, `ds/st-ask.js`):** one question written for the page, in 16px Inter 500, and one large field with an example; then what our AI understood, one question back with answers to tap, and name, work email and phone (optional). Never a longer form: place and time come from the connection
  ([CONTACT-FORM.md](CONTACT-FORM.md)). It stands at the end of a guide, in the next step of the For enterprises and For tech startups pages, and on phones in a drawer. On phones and upright tablets that drawer takes the place of the form at the end on every page, and asks the page's own question (Akshay, 26 Dec 2026).
  *The drawer* opens from every Get in touch on phones and upright tablets: in the bar, in the banner, in a section, under the questions and in the menu, on every page but Contact (Akshay, 27 Dec 2026). On Careers it opens the job application instead, on every screen, so that job seekers never come in as leads; the form itself keeps sending them to Careers (Akshay, 27 Dec 2026). Only "Contact us" in the menus and the footer leads to the page itself. Title "Get in touch", one sentence, the form, and its button across the full width. What is typed stays when it is closed.
  From the first field on, the drawer fills the screen from the top and keeps that size. With the keyboard open, the question, its field and Continue stand above it; in the details the fields keep their normal spacing and Send enquiry comes into view with the phone number, never over a field (Akshay, 26 Dec 2026).
  *The phone number* has the code of the visitor's own country in front of it, found without a question from the browser's time zone, or from the connection when the browser cannot tell. A tap on the code opens the searchable list of the Contact page (Akshay, 27 Dec 2026). Both are one component, `Phone.tsx` with `ds/st-tel.css` and `ds/st-tel.js`; never a second kind of phone field.
- **Typing on a phone (`ds/st-type.js`), in every field of the site:** the field and its button stand above the keyboard. In a drawer as above: long notes and extras step aside (`data-nokeys`), and the row with the button (`data-go`) follows the last field. In a page the label moves to 12px below the header, and no bar floats above the keyboard. The field takes its place before the keyboard opens and glides there in .68s with the soft curve of the accordions, never in a jump (.46s with the drawer's curve felt like a jerk); only positions are animated, because a phone that is opening its keyboard stutters on anything else. A drawer glides back the same way as soon as the keyboard closes, whatever closed it, and no empty half stays behind. A drawer grows to the full screen once, at the first field, and keeps that size until it is closed. Nothing in a form changes its spacing for the keyboard, and the button is never pinned over a field: it keeps its normal gap, scrolls with the form and comes into view with the last field. The next step of a form opens without a chosen field, because a phone opens no keyboard for it. From field to field a form stays still as long as the next field can be seen, and a finger never pulls the page along behind the keyboard. Following the keyboard does not work on an iPhone. A new form needs no code of its own.
  Under the first question stands one text link, "Message us on WhatsApp" (Akshay, 26 Dec 2026). It goes once someone gives their details, and it is only in this drawer, never in the card on a computer.
- **Menu (`ds/st-menu.js`):** the same words in every menu, with one small picture per box. For enterprises: the four letters of
  Rokkun MOVE, 44px so they stay quiet, light to strong; they fill from the bottom when the menu opens and up to the step you point at. The box of
  each menu carries a picture of flat blocks in blues with one yellow part, which builds itself on opening and on hover. Links stand in cells between
  hairlines, names 18px. On hover the name turns blue and a 1.5px blue line draws under it from the left, like every text link. The Industries label is itself the link to all industries, with an arrow; there is no separate "All industries"
  item. No icons, no preview panel, no blue fills. On phones the letters stand beside the steps.
- **What we build (`ds/st-bento.js`):** one bento for every engineering page. A page gives only its boxes and their samples. On phones the names stand in one row, with one box and a button that names the next.
- **Case studies (`CaseStudies.tsx`):** one shared section for one to three stories, on the `#E4EDFF` band; on the homepage on white on a computer. No client is named.
- **Rokkun ONICX™ graphic (`ds/st-graphic.css`):** flat, on the white card. Layers of an earlier step are light blue, layers this step starts are white with a blue edge.
- **Words stay with the words they belong to (Akshay, 27 December 2026).** "You get", "Built with", a result or a link stands in the same column as its text, directly under it. The column of a graphic holds the graphic and its own caption, nothing else. When a section is too tall for one screen, tighten the space or shorten the words; never move words under the graphic to save height. On phones everything is one column, so the words come first and the graphic after them.
- **Nothing runs over anything else, also while the page is scrolled.** A headline that stays in view stops where its own column ends. Between a headline and what follows it are at least 28px, and no part of a section may be missing or stand outside it. `tests/belongs.spec.ts` checks all of this on every page.
- **You get:** what the client receives stands directly under the text it belongs to, not at the bottom of the column. Figures such as "60%" stand under the lead line.
- **Pop-ups:** one frame, `RK.pop`: a pop-up on a computer, a drawer from the bottom at 980px and below.
- **Cookie question** (`Visits.tsx`, `ds/st-visits.css`): one small white card in the lower right corner, clear of the words of a banner, 24px from the edges and 400px wide; on phones 12px from both sides, and the
  bars at the foot of the screen wait until it is answered. It never covers the page with a tint or holds the scroll. Name 24 (22 on phones), one short text, the link to the Privacy page, then
  Decline and Accept as two joined cells of the same size and look, because neither answer may be favoured. "Choose" beside the link opens two tick boxes, both empty, and Accept becomes Save. Only visitors who must be asked see it ([ANALYTICS.md](ANALYTICS.md)).

## Easy to use

Approved by Akshay on 27 December 2026. They hold for every new page, and for a page when it is changed.

1. **Easy to tap.** On phones and tablets, everything you tap answers on at least 44 by 44px, and two areas never overlap. The look can stay smaller: `ds/st-tap.css` adds an empty layer around it. A link inside a sentence keeps the height of its line, and source numbers in guides end where the next one starts. `tests/tap-size.spec.ts` measures it.
2. **Seven choices at most** in one group seen at once. A longer list is split into named groups, or the rest goes in a drawer. On a new page the technologies stand in named groups of three areas at most (`ToolStack.tsx`, as on Cybersecurity). Product and software, AI, data and DevOps engineering keep their own Technologies section (Akshay, 27 December 2026). Lists people look through, such as the questions and the guides, are exempt.
3. **Ten sections at most** between the banner and the next step. This holds for new pages (Akshay, 27 December 2026): Put AI to work and Product and software engineering keep their eleven sections. A new section replaces or joins an old one. Guides and legal pages are exempt. `tests/tap-size.spec.ts` counts them.
4. **The strongest point first, the second strongest last,** in every list, row of cards and set of reasons. Steps keep their own order.
5. **An answer within 0.4 seconds.** Every tap shows something at once. If our server needs longer, the button says what is happening.
6. **Forms forgive.** They accept spaces and any way of writing a phone number, say how to fix a mistake, and keep what was typed until it is sent, in the visitor's own tab only.
7. **A good ending.** After sending, the visitor reads what happens next, by when, and gets one useful page to read. We reply within 1 business day; the words are in `src/content/pages/contact.ts`.
8. **One action, one name.** The contact button in banners and sections is "Discuss your project" on every page. In the header and in the bar at the bottom of phones it is "Get in touch".
9. **Readable for everyone.** Text has a contrast of at least 4.5 to 1 in both themes, also text that waits for its turn. The item chosen with the keyboard has a visible blue outline. `tests/a11y.spec.ts` measures it.

## Dark theme

On every page. Layout, type, spacing, hovers and words are those of the light theme; only colours differ.

**Who sees it.** The device decides, until the visitor presses the switch in the header (`ds/st-dark.js`); their choice is kept in the browser.
A page without a dark theme stays light on every device and shows no switch.

How it is made and how a page gets it: [THEME-FILES.md](THEME-FILES.md).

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
| Banner of an inner page | pale cream, turning to apricot | strong blue `#162F7A`, turning to `#1B3C9C`. Never a blue close to the page's own, and never teal, violet, plum or graphite |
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

## The homepage on phones

Designed for phones (640px and below), not the desktop layout made narrow. Tablets keep their own layout. Files: `css/pages/homepage/13-phone.css`, `js/pages/homepage/18-phone.js`,
and the phone part of the case studies in `12-page.js`; tested in `tests/home-phone.spec.ts`. The words are the same as on desktop.

- **Sheets and cards** keep their 20px margin. No statement from edge to edge, and no scene that holds the scroll.
- **Who we are:** as tall as the screen below the header (`100lvh`, the screen with Safari's bars folded away, because they are gone by the time anyone scrolls here; with `100svh` the next section showed about 80px early) and never held in place: the sentence stands in the middle at its usual size, the facts at the bottom of the screen. While it passes, the words rise, the blue runs through them, the picture moves and the figures count up. The blue in the sentence drifts slowly through the words and back while the section is in view, on every screen size; it stands still for people who ask for less motion.
  *Words and background:* one sentence in one size, with no second line: "Rokkun is an outcome-driven applied AI engineering studio for growing enterprises and startups." It says one thing: applied AI, outcome-driven. Its background is the sunrise field on every screen in the light theme. Under the drawn field lies the same sunrise as a still CSS gradient (yellow `#FFC44D` from the bottom right, pale blue `#DCE8FF` from the top), never grey, so the section looks the same where the browser cannot draw the field or takes it away. The first fact reads "19+ years of client success", not "years of experience" (the same words stand after the 19 years in Why Rokkun on every page, in Our story and in the guides' fact rows; sentences that say what the years were spent on, such as "19 years of business-critical software", keep their own words): a customer asked for it to be about helping companies succeed, and a longer line did not fit the cell (Akshay, 25 Dec 2026).
- **Facts:** three in one row, 26px over 13px, the same in Who we are and Why Rokkun. A tap does nothing, as on every figure.
- **Rokkun MOVE™:** the four letters on top, one step at a time on one card, and a button under it that names the next step.
- **For tech startups:** three sheets on top of each other; the chosen one opens in place, always one open.
- **Case studies:** the names stand above the picture, and the section fits one screen, as on a computer (see "Spacing"). "See all case studies" stands beside the small title, and the result stands in the picture, beside the drawing, which has no small labels there.
- **Why Rokkun:** the reasons are swipe cards with the next one showing at the edge and a line that follows, as on the inner pages.
- **Get in touch, no Chapters:** the homepage has no bar. A small, quiet Get in touch stands in the lower right corner, 12px from the edges and 44px high: white, a thin line, navy words. It comes up after the banner,
  steps aside for the footer, turns blue when it is tapped and opens the enquiry drawer. The same on upright tablets (`QuietTouch.tsx`). It takes the place of the closing next step section, as the bar does elsewhere. Never the wide bar here (Akshay, 27 Dec 2026).
- **Swipes:** the MOVE card and the case studies follow the finger and turn to the next choice. `tests/home-phone.spec.ts` swipes with a real finger.
- **Insights:** one white sheet, one paper per row.
- **Motion while scrolling (the page felt too static):** headlines come up word by word, then the lead line and link; rows and cards rise as they are reached, once. The banner, the statement, the startup sheets, the case study and the last card follow the finger (CSS `animation-timeline`; browsers without it show them still. The banner's words are the exception, here and on the MOVE pages: a script moves them, because on an iPhone the CSS effect could stay at its end and leave them faded at the top, Akshay, 26 Dec 2026). With reduced motion nothing moves.
- **Logos:** every logo travels by itself; never one long moving strip, which is larger than a phone keeps in memory, so logos jerked and disappeared. The banner's moving picture rests while the logos are in view. No mask over moving rows, and only a mouse pauses them; on a phone a touch counts as a hover and stopped them for good.
- **Footer:** the large wordmark runs off the lower edge as on desktop; "All rights reserved." has its own line, with the office directly after it; 20px under the links, 12px between the lines, 40px above the wordmark.
- **The banner fills the screen after every turn of the phone** (Akshay, 26 Dec 2026). Chrome on an iPhone can keep the old height in `svh` and `lvh`; `js/site/turned.js` notices it and gives the banner the window's height.
  **What only a turned phone needs has files of its own,** so nothing changes for anyone else (Akshay, 26 Dec 2026): `turned.js` is not even fetched before the first turn.
  `tests/turned.spec.ts` measures it.
- **The end of the page, at every size** (Akshay, 26 Dec 2026: pulled further, the page showed empty white space under the footer): the footer and its wordmark settle into the footer's base colour over the last 96px, `#EDF3FF`, dark `#0D1529`,
  and while the footer is in view `html` and `body` have that colour too, so the bounce continues the footer. Safari takes the body's plain colour first, Chrome the one of `html`. At the top the page keeps its own colour.
- **How to move things:** animate only position and opacity (`transform`, `opacity`); the thin fill of a letter is the one exception. A choice never changes the height of the page. Never size anything from the
  window's height while the visitor scrolls: the browser's address bar changes it and the page would jump.

## The MOVE pages on phones

The four pages have one layout for phones and upright tablets (980px and below), after the homepage; tablets on their side and computers share the desktop layout. An upright tablet gets the same page in one column of at most 720px, with larger type and more air. Each page has a `Phone.tsx` beside its other
layouts, built from one set of parts: `src/components/phone/kit.tsx`, `ds/st-phone.css`, `ds/st-phone.js`; tested in `tests/move-phone.spec.ts`. A phone loads none of the
page's other styles or scripts. The words come from the same content file as on desktop, in the same section order.

- **Banner:** the small title, the headline, one sentence and the button, with room around them, and the next section showing below. No large letter, no step line, no row of the four stages: each made it crowded. The four stages have their own card further down (MOVE steps).
- **One card, one choice (`Deck`):** the choices on top, one body open, and a button under it that names the next one. Looks: letters, figures, names, numbers, a switch, a row of names, a list. All bodies share one place.
- **A graphic follows its choice:** the same parts change where they stand (the 40 cases, the review map, who runs what, one or twenty use cases). It is never a new picture.
- **What we do (`Sheets`):** three sheets on top of each other, one open: the question, the answer, and what the client gets, the tools and the sample in one drawer. **Longer lists (`Rows`)** open where they stand and everything below glides.
- **Save space, the right part for each job (for the whole site):**
  - *Drawer (`Drawers`, `Sheet`)*: long lists, comparisons, large graphics and less important parts stand behind one row and rise from the bottom. A pop-up on desktop is always a drawer on a phone. It is the site's one pop-up frame, `RK.pop`.
  - *Accordion (`Rows`)*: questions and short answers, opened in place. One open at a time: opening one closes the other.
  - *Swipe cards (`Swipe`)*: three to six equal points, such as the reasons in Why Rokkun. The next card always shows at the edge and a line follows. Nothing needed to understand the page stands only on a later card's end.
  - *Row of names that scrolls (`Deck` "scroll")*: four or more choices with names too long for one row.
  - *Names down the left (`Deck` "side")*: three to five steps with short names.
- **Chapter bar (`Dock`), on phones and upright tablets, on every page but Contact and the homepage, which has a small button instead:** a ring with the number of the section you are in, "Chapters" (opens the list in a drawer) and Get in touch, which opens the enquiry form in a drawer. It comes up when the banner leaves and steps aside for the last lines of the footer. It looks the same on every page and never changes its width or its words: 12px from both sides on a phone, 440px in the middle on a portrait tablet (`st-phone.css` for the MOVE pages, the end of `st-fold.css` for the others). A page without chapters has the same bar with Get in touch alone, across its whole width (`TouchBar.tsx`): the overviews of guides, case studies and white papers (Akshay, 27 Dec 2026: Chapters only where a page needs them, Get in touch everywhere). On Careers and Life at Rokkun the button says "See open roles". The chapters are the page's sections, named by their small titles. Because Get in touch is always in reach, **a phone page has no closing next step section**; the desktop layout keeps it.
- **Next page (`NextPage.tsx`, `ds/st-next.js`; the AI in its drawer: `ds/st-next-ai.js`, its light: `ds/st-next-light.js`), on every page with the chapter bar except Privacy, Terms and Careers:** it takes the visitor to the next page in one tap, without the menu (Akshay, 27 Dec 2026). A row rises out of the bar, as wide as the bar: a small line that says what it is, the name, an arrow.
  It comes once 60% of the page has been seen, without the footer (Akshay, 26 Dec 2026: by then the main content is over, and not everyone reads Why Rokkun and the questions), or when a finger races down more than two and a half screens in a second, and goes when the reader turns back up. Chapters and Get in touch stay where they are, so nothing changes under a thumb.
  *One steady answer:* the row names one page and keeps to it while the page is open, slow or fast, up or down. A page read in this visit is passed over; after 30 minutes the visit is over.
  *On For enterprises and For tech startups* it names the next page of the section, with "More" beside it. When the section is over it says "Where to next?". Both open a drawer: the other sections under the menu's two headings, the reader's own heading first, each with its name and one line on what the client gets.
  On top of that drawer stands one field, "Ask our AI anything" (Akshay, 27 Dec 2026). Pages come while the visitor types. *A question* gets one short line and one link, to the section that answers it.
  *A topic* gets every page that fits, four at most. Never a chat. Each link has a small marker of its kind over the name: Rokkun MOVE™ step 2, Digital twins, Engineering, Industry, Guide, Case study. When no page fits, the link is Get in touch, which opens the drawer with the form and brings the question along.
  *The field* (Akshay, 27 Dec 2026) is one box: its edge runs around all of it, and the blue square of the arrow stands inside with the same 6px above, below and beside it. The edge never stops where the button begins.
  *The light* (Akshay, 27 Dec 2026) says what the AI is doing. A tap in the field: two lights leave its left edge, draw the line and meet at the arrow. While the AI reads: one light circles the question on its card. The answer: the light runs down and the card opens behind it, the pages one after another.
  It is always a gradient of blues, from deep over bright to sky, in the line and in the soft glow around it, never plain blue and never several colours. The glow is made of shadows and gradients, never of a blur filter, which Safari cuts off at a hard edge. For people who ask for less motion only the line around the field is left, and a line of words says that the AI reads.
  *The next question* (Akshay, 27 Dec 2026): the field empties itself as soon as something is asked. Each question stands on a card with two parts that never look alike (Akshay, 27 Dec 2026): on top, on `#EAF0FF`, the question (Inter 400, 16px) and the answer (Inter 500, 16px, navy), to be read;
  under it, on white, "Related pages" in small capitals, as over the sections, and the pages as rows in link blue, each with its arrow, to be tapped.
  The cards are the site's swipe cards: the newest on the left edge of the field, all of one height, the edge of the next one on the right and a line that follows under them. At the second question the cards lean aside once and come back, so that the swipe is seen.
  No arrows, no other icons and no words about swiping; a tap on the next one's edge does the same as the swipe.
  The answer takes the place of the sections, so the drawer is never crowded; "Show all sections" under the card brings them back. A price is in the currency of the visitor's country. How it works: `docs/superpowers/specs/2026-12-27-ai-search-design.md`.
  The pages for a topic: `src/content/site/find-page.ts`. `npx tsx tools/checks/ask-guide.ts <address>` asks a running site about 150 questions and counts the right answers; run it after every change of that list or of the prompt.
  On a phone the drawer fills the screen, so the field stands above the keyboard from the start and nothing jumps when it opens.
  *Everywhere else* it leads to one page: a guide to the guide nearest in topic, a case study to the nearest in industry, an industry to a project from it, an About page to the next one in the menu.
  Words say where a tap leads: names, never a slogan or a guess about the reader. There is no way to the previous page: the phone's back gesture does that. Order: `src/config/next-page.ts`; tested in `tests/next-page.spec.ts`.
- **Hand gestures (`ds/st-swipe.js`):** a swipe on a card goes to the next or previous choice; the words and the line over the choices follow the finger. A swipe along the chapter bar goes to the next or previous chapter; a pull on a drawer's bar closes it. Every gesture is a shortcut: a button always does the same. Left to the phone: up and down (scroll), two fingers (zoom), the 24px at each edge (back). A card inside a card, and a zoomed page, answer to taps only.
- **List of chapters:** one look on every page: the title "On this page", a number and a name per row, and the tag "You’re here" at the end of the row you are in.
- **The page holds still (these four pages only):** a choice never changes the height of the page, and no scene holds the scroll. Only an accordion row that opens makes room.
- **Motion:** only position, opacity and clipping. Headlines come word by word, cards rise once, figures count up; the banner follows the finger. With reduced motion nothing moves.

## Accordions, drawers and taps

Each of these has one file, for every page.

- **Accordions: `ds/st-rows.js` moves every one,** on computers, tablets and phones, on the MOVE pages, the homepage, the footer and inside drawers too. A row is a button with `aria-expanded` or a `<summary>`. A page's own script only says open or closed; it never sets a height, scrolls or closes the other rows.
  - **The tapped row stays under the finger,** also when a row above it closes: what is above comes down, what is below goes up. Only if its text would end up below the screen or behind the chapter bar, everything goes up together, just as far as the text needs, and never so far that the row is behind the header. The same with a mouse.
  - **They open and close smoothly, never fast:** curve `cubic-bezier(.25,.2,.15,1)`, .48s for a short text up to .64s for a long one. It answers at once and lands softly. The text fades in while it is uncovered; its parts never come in one after another. The three sheets of What we do on phones move the same way.
  - **The phone moves it, not the page:** only `translate`, `transform` and `opacity` are animated, never a height or `clip-path`. An iPhone stops every other movement while the page is busy, and that is a jerk.
  - On a computer, a new accordion is added to the list `WIDE` in that file; tabs and steps beside a picture are not accordions.
  - One row is open at a time in a list.
  - The new places are set at once, then everything glides there as one movement.
  - Short texts of one card (the reasons in Why Rokkun) take the same room, so nothing below the list moves.
  - A plain plus or minus: it opens here. **An arrow up in its square: a drawer comes up.** Never a plus on something that opens a drawer.
  - That arrow is one component, `components/shared/Up.tsx`, styled in `ds/st-drawer.css` (Akshay, 26 Dec 2026): a 9px corner turned to point up, line 1.6px, `#143DB2`, in a square of 36px, `#EAF0FF`, white on a pale card, 28px in the chapter bar and on small tiles.
    Never a bare arrow, an arrow to the side or a round button. Get in touch keeps the arrow of a button. `tests/drawer-arrows.spec.ts` checks it on every page.
  - **Every drawer has the same top edge** (Akshay, 26 Dec 2026): a 2px line from `#143DB2` to `#386AF8` across its whole width, then the small grey bar to pull it down, the title and the close button. One rule in `ds/st-drawer.css`; a page never draws its own. The same test checks it.
- **Taps: `ds/st-tap.css`.** A phone has no hover.
  - *Answers a tap:* a link, a button, a tab, a row that opens, a card that leads somewhere. It dims to 60% for as long as the finger is on it. Nothing moves, grows or changes colour. One exception: the quiet Get in touch on the homepage turns blue.
  - *Does not answer:* figures and stats, cards that only hold words, lists, pictures. If it does nothing, it shows nothing.
  - Write hover styles as always. `tools/build/touch.ts` keeps every `:hover` and `:active` rule for devices with a pointer when the site is built.
- **Tests:** `tests/taps.spec.ts` taps rows and buttons on every page with movement on and measures every frame: no row turns back, jumps or takes the page with it, and no hover rule reaches a finger.

## Every other page on phones

980px and below is one approach for phones and upright tablets; tablets on their side and computers share the desktop layout. Pages without a `Phone.tsx`
keep their `mobile/` or single layout, and one shared layer shortens it: `ds/st-fold.css` and `ds/st-fold.js`, words in `src/content/site/fold.ts`, tested in `tests/fold-phone.spec.ts`.
The script moves the page's own parts, never copies them. A new section is added in its list "where each one stands".

- **Rows that open:** the reasons on tablets, beliefs, design steps, the sections of Privacy and Terms.
- **Drawers:** what a service delivers with its sample screen, comparisons, lists for the IT team, and everything a box of What we build says after its first line.
- **Swipe cards:** the use cases of an industry, the four situations, the reasons in Why Rokkun on phones, photos and other cards of equal weight. The next card shows at the edge, and "1 of 4" with two arrows stands under them.
  That row stands on one plain background, 28px below the cards (Akshay, 26 Dec 2026: the cut shadow of the cards looked like the edge of two sections). The cards' shadow here is short, `0 12px 20px -10px`, so it ends above the row.
  Both arrows are solid squares, `#EAF0FF`, white on a pale blue section; at the first and the last card only the arrow itself fades.
- **What we build:** names in one row, one box, a button that names the next one (`ds/st-bento.js`, "pick").
- **Chapter bar:** on every page with a closing next step section, which it replaces on phones. It steps aside for the last lines of the footer. The homepage has only its quiet Get in touch, and Contact has neither, because it is the next step itself.
  Every other page keeps its bar. White papers, the Guides overview and the Case studies overview have none today; Akshay has not decided about these three, so ask before changing them.
- **A choice takes the room it needs** (Akshay, 26 Dec 2026: panels as tall as the tallest left big empty gaps). No space is kept free under a short one. What was tapped stays under the finger, what stands above the panel
  stays where it is, and what follows glides to its new place with the curve of the accordions (`st-fold.js`). Where a sample stands above the words it may take the room that is left. `tests/room.spec.ts` measures it.
- **One accordion row open at a time,** on every page, the homepage, the footer and inside drawers. Opening one closes the others. See "Accordions, drawers and taps".
- **Hand gestures,** on every page and the homepage. A sideways swipe on a block with tabs, steps or boxes opens the next or the previous one, and stops at the first and the last. It takes 48px
  and more than twice the way up or down. One element has one swipe: a page's own handler on a block that has the shared one moves two steps at once. It never starts on something that moves sideways itself, on a slider or a form field, within 24px of the edge (there it means "go back"), or while the page is zoomed. A drawer closes with a pull on its top bar.
  A gesture is always an extra: the same thing can be done with a tap.
- **No scene holds the scroll.** The story and the MOVE block move with their arrows.

## Sideways and zoom

`ds/st-lock.css` loads on every page. The page never moves sideways. Two-finger zoom stays on, because people with weak eyesight need it, and the layout holds while zoomed.
A double tap and a tap into a form field no longer zoom the page: form fields are 16px or larger at 980px and below. Bars that float over the page hide while it is zoomed (`html.zoomed`, `js/site/site.js`).

## Phones held sideways

A phone held sideways is wide and low: 641 to 980px wide, at most 500px high, about 290px of it under the header. The homepage has a layout of its own there (Akshay, 26 Dec 2026: "build the homepage first ground up on sideways"). The MOVE pages follow, then the For tech startups pages, then the industry pages, About, Careers, Contact and the guides; then the other pages.

- **Files of its own, never the main ones.** `ds/st-sideways.css` and `.js` for the side, the header and the footer of every such page; `ds/st-sideways-home`, `ds/st-sideways-move` and `ds/st-sideways-startup` for the page's own parts. `ds/st-sideways-inner` for what the industry pages, About and the guides share, with one script for all of them, and `-industry`, `-about` and `-guide` for the parts of each. `Sideways.tsx` loads them. The stylesheets apply to that screen only, the scripts are fetched only when the phone is held that way. No other file gets a rule for this screen, and these never change another one.
- **The upright phone page is the model,** with its pictures, swipes and movement (Akshay, 26 Dec 2026, on the first version made of rows of tabs: "your ui components are repetitive and basic"). What a section can do upright, it can do sideways.
- **A headline across the page, then one working part** under it that fits one screen. **Every section has a form of its own;** no two sections use the same one:
  - For enterprises: M, O, V and E are four sheets side by side. The open one is wide, with its letter large; a tap or a swipe slides the sheets over each other.
  - For tech startups: three coloured sheets, one large and two small. The chosen one trades places with the large one.
  - Why Rokkun: words only, no graphics (Akshay, 26 Dec 2026). All four points stand on the left, the sentence of the chosen one large on the right. One blue shape holds both; a tap or a swipe slides its arm to another point.
  - Case studies: one picture, whole, beside its story, the choices under both. Never cards that scroll sideways.
  - Insights: three papers beside each other.
- **The parts of the MOVE pages** (the markup is the upright one, `phone/kit.tsx`):
  - Figures: a reel. The chosen number stands large on blue, the others wait above and below it.
  - Where leaders start: three voices beside each other; the chosen one turns blue and opens onto its answer.
  - MOVE steps: the four sheets of the homepage. What we do: the large sheet and two small ones that trade places. Why Rokkun: the blue shape of the homepage.
  - The engagement: four questions side by side, standing on the one thing they lead to.
  - Phases: the names as a headline, the sample beside the words on one card.
  - Signs to tick: the count on the left, the five signs on the right. What ready means: five large numbers, the evidence beside the words.
  - A switch with a picture or a board (next use case, who runs it): the switch stands at the left, what it changes beside it. The demo and the first week live stand open beside each other, because both fit.
  - Workflow steps and the trace: rows on the left, what the chosen row does on the right.
  - Go live: the forty cases beside the words. The scorecard: five measures beside what must be true. The reviews: the map beside its list.
  - The ONICX stack: each group is one band with its name on the left, so the whole stack is seen at once.
  - What each leader gets: one large answer over the row of people. Questions: the two lists of who we fit stand open beside each other.
  - No button names the next choice, because all choices are in view and a swipe goes on.
  - Chapters and Get in touch stand in the header. The next page comes out under the header as one thin row.
- **The parts of the For tech startups pages** (the upright markup, arranged by the stylesheet):
  - Where startups get stuck: four doors side by side. The open one is wide and blue, a tap or a swipe opens the next.
  - What we do: the large sheet and two small ones that trade places. What we build: the sample beside its words, all eight names under them.
  - How we work: a track of four steps, the open step's sentence beside who does what. Case studies, Why Rokkun and the questions: as on the homepage and the MOVE pages, with the record in one strip under the blue shape.
  - Technologies: ten small tiles at most, five in a row; each opens its sheet.
  - Rows that open upright (attacks, what breaks, requests, legacy work): the names on the left, the chosen answer on the right, one always open.
  - A product in layers, the hours of a day, a cloud bill, a map of customers: the whole drawing is seen at once, its choices beside or above it.
- **The parts of the industry pages:**
  - Who we work with: the teams as a large headline, the chosen one's day today pointing into the blue answer.
  - Use cases: the kinds on top, all cases of the kind as open tiles. What we build: as on the For tech startups pages.
  - The inbox: messages on the left, the open one on the right. The systems we connect: a map with three systems on each side of Rokkun.
  - MOVE: four letters over four columns, all open; a switch changes the example. Where to start: a pile of cards with the drawing beside the words.
  - All industries: eight tiles, four in a row. Startup or enterprise: tabs, a blue answer, the links beside it.
- **The parts of About, Careers and Contact:**
  - How we work: a pile of cards; the word MOVE beside the open step; four names on top; the dial beside the meeting; pairs of people in rows; checks beside what each one does; five bars beside their words.
  - Our story: a receipt beside the figures; the curve beside its words; the layers beside the chapter, where a tap on a layer goes to its chapter; people in one row; six beliefs open in two rows; two cards; two seals beside the laws.
  - Life at Rokkun: the wheel of names; the days of a week; one wall of photos; six tiles.
  - Trust and security: six stops on one line; standards under three tabs; the questionnaire as names and answers; the documents to tick beside the request.
  - Careers: roles in two columns; three names of benefits over one card; the hiring steps on a line; the slider beside what you will have done.
  - Contact: the two questions of the form beside each other; the map beside the chosen office.
- **The guides:** the banner has its answer on the left, the button and who wrote it on the right. A calculator or a checklist has its blue answer beside it, and that answer stays in view while the list scrolls. Prices are low rows with their bar. Steps stand on one line. A table, a price list or a list of questions is there to be read, so it may be longer than a screen; a table then keeps the names of its columns in view. The list of guides stands three across, its four filters in one row.
- **A headline never stands in a narrow column.** It takes two lines at most.
- **The header is 52px high** and holds Get in touch, so nothing floats over the page. The banner fits the screen with its button and the rating.
- **The side is 20px,** or the camera's edge when the page runs under it. Chrome on an iPhone keeps that strip free itself; the strip takes the colour of the section in view.
- The dark theme does not read this stylesheet: its colours stand at the top of the file, light and dark.

`tests/sideways.spec.ts` measures this at the sizes of real phones, with movement on, also after a turn, and checks that no other screen uses these files.

## The inner page, section by section

The order and the look of every stage page. AI strategy is the example. A page leaves out what it has no content for; it does not invent a new look.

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
| Why Rokkun | pale blue, four reasons and the facts row; lead line below the headline | the same pale blue; the reasons as swipe cards on phones and rows that open on tablets, then the facts |
| Questions | headline and link stay in place left, the questions pass on the right; the fit card below both, in two columns | rows that open |
| Next step | white card over its flat pattern | left out where the chapter bar or the homepage's button has Get in touch |


## Words

- Plain, short sentences that say what the client gets. Short, but never cut to a slogan. How long, not what it costs, unless the question is about price.
- No negatives, no invented results, no message twice on a page, and no client named in a case study.
- The full names with the sign: Rokkun MOVE™ and Rokkun ONICX™. Never ™ on MOVE or ONICX alone.
- Don't count in headlines and lead lines ("four steps", "three layers"): name the things, or leave the number out. No sayings, and no "not this, but that" (Akshay, 26 Dec 2026).
- What they mean (Akshay, 26 Dec 2026): Rokkun MOVE™ is the method, the journey in four steps. Rokkun ONICX™ is the AI engineering stack we build on, from data to governance and assurance. Never mix the two.
- Private AI runs in the client's own cloud. Sovereign AI runs on the client's own premises. Use the two words only in this sense.
- The enterprise pages never talk about IP or who owns it. Say that the code, and every output, is the client's. The pages for tech startups keep their IP lines (Akshay, 26 Dec 2026).
- Company facts come from `src/content/site/company.ts`: founded in 2008, 19 years, 100+ engineers. Never type a fact from memory.
- When a page is restyled, its sections, graphics and full text stay. Shorten only what the rules for lead lines and small text name, or what Akshay asks for.
  The open text in a list you pick from is one short sentence, two at most; what stands beside a label is two to six words.

## Before a page is shown

1. Go through "The ten rules" and "Turned down" line by line, with the page open.
2. Run `npm run typecheck`, `lint`, `check:rules`, `check:links`, `check:seo`, `test:standards` and the page's own tests.
3. List every text size on the page. All come from the table under "Type".
4. Look at every section at 1440, 1024, 768, 390 and 320, in light and dark, and open and point at everything: no movement, no sideways scroll, no old colour in a hover line.
5. Put it next to staging, section by section: nothing missing, nothing less polished.
6. Read it once from top to bottom: no message twice, no price in a line about time.
7. Speed (Lighthouse) at least 0.9.

[QA-CHECKLIST.md](QA-CHECKLIST.md) says which of these a test measures.
