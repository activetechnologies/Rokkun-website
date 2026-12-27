# The checklist for every page

Every rule a page is tested against, in one place. The rules themselves live in [STYLE.md](STYLE.md), the design rule book, which wins if the two differ.
**Auto** means a test measures it on every page; **eye** means a person (or Claude, with screenshots) looks.

## 1. Look

| Check | How |
|---|---|
| Section headlines 52px desktop, 40px tablet, 32px phone; two lines at most | Auto: `test:standards` (size); eye (lines) |
| Lead line under the headline: Inter 500, 18px, `#3D4C68`, on the headline's left edge | Auto: `test:standards` |
| Text 16px in sections, nothing under 12px, ten sizes at most on desktop and nine on phones | Auto: `check:rules`, `test:standards`; eye |
| Square corners everywhere, ticks and tags included | Auto: `test:standards` |
| No navy fills. Buttons in the blue gradient; the active line runs `#143DB2` to `#386AF8`, edge to edge | Eye |
| One sky section and one pale one at most, never next to each other, and the case studies band; no grey bands | Eye |
| A dashed line above every section, none above the first after the banner or above the closing one | Auto: `test:standards` |
| 96px above and below a section, 64px on tablets and phones; both column guides drawn down every section | Auto: `test:standards` (guides); eye (space) |
| Banner: one flat cream that drifts slowly, one button at most, nothing else | Auto: `test:standards` |
| Next step: the same white box, sizes and order on every page, text in the middle, one button | Eye |
| Footer: pale sky, square icons, WhatsApp and LinkedIn, no crowded lines on phones | Auto: `test:site`; eye |
| Graphics are original, say something about the section and are not oversized; no icons on boxes | Eye |
| Words with a list beside a graphic: two equal columns, 64px apart, the shorter one centred on the other | Eye |
| The banner button stands 32px under the lead line | Eye |
| The FAQ is one component and looks and moves the same on every page | Auto: `check:rules`, `tests/faq.spec.ts` |
| No upright blue line beside a row, a list or a text | Auto: `check:rules`, `tests/faq.spec.ts` |
| A filter row (question, choices, result) has one size: 16px Inter | Eye |
| No empty column, no uneven columns, nothing crowded; content starts close under its heading | Eye |

## 2. Hover, tabs and motion

| Check | How |
|---|---|
| Every box, logo and row a visitor can point at reacts: pale sky and a 2px blue line, 16px of room beside the words | Eye |
| Small rows inside a sample stay still; chips are for reading, not clicking | Eye |
| Computer: choosing a tab never moves the page, everything opened in one place has the height of the tallest | Auto: `tests/steady.spec.ts` |
| Phone and tablet: a choice leaves no empty space under it, and what was tapped stays under the finger | Auto: `tests/room.spec.ts` |
| A step on a line has no tinted box on hover: its square turns pale blue with a blue edge and its name turns blue | Eye |
| Tabs open on a click only; the open one has the blue line, never a fill; names in a list are 20px | Auto: `test:standards`; eye |
| The FAQ headline stays in view beside the questions | Auto: `tests/faq.spec.ts` |
| Nothing moves for visitors who ask for less motion | Eye |

## 3. Phone and tablet

| Check | How |
|---|---|
| Nothing scrolls sideways, cards are swiped only in the shared swipe part, no cut text | Auto: `test:site`, `test:standards` |
| Everything on desktop is also on the phone, in words | Eye |
| Things to tap answer on at least 44px, and a page has ten sections at most | Auto: `tests/tap-size.spec.ts` |
| Small text in drawings is 12px as shown, down to a 320px screen | Eye |

## 4. Words

| Check | How |
|---|---|
| Plain, short sentences; nothing negative; no message twice on a page | Eye |
| No template text left ("Headline: …", "0 days") | Eye |
| No client named in a case study; no invented result | Eye |
| Rokkun MOVE™ and Rokkun ONICX™ carry the sign; the company name does not | Eye |
| Facts agree on every page: 100+ engineers, 19 years, 120+ companies, 9.2/10, +91 98868 73001 | Eye |
| Figures from others name their source and year; none is out of date | Eye |
| Links are named after the page they open | Eye |

## 5. Under the hood

| Check | How |
|---|---|
| No script errors, no missing files, every link opens a real page or section | Auto: `test:site`, `check:links` |
| WCAG 2.2 AA; one main region and one h1 per page; the keyboard reaches everything | Auto: `test:a11y`, `tests/steady.spec.ts`, `test:site` |
| Title and description on every page, descriptions of 160 characters at most | Auto: `check:seo` |
| Staging is never indexed | Auto: `check:seo` |
| The first screen looks as approved | Auto: `test:visual` |
| Fast on a phone | Auto: `test:lighthouse` |

Safari, Firefox and real phones are not covered by the automatic tests: look at them by hand before launch.
