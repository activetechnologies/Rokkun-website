# How the theme's files work together

For whoever builds a page. What a page must look like is in [STYLE.md](STYLE.md), the design rule book; this file only says which file does what.

## How a page joins

1. Set `theme: 'studio'` in the page's `plan.ts`. The shell then loads `assets/ds/st-theme.css` (buttons, footer) and
   `assets/ds/st-nav.js` and `st-menu.js` (header and menu), and closes the footer with the large wordmark.
2. At the end of the plan's body add `ds/st-inner.css`: square corners, white sections, headline sizes, blue lines, Why Rokkun,
   the white paper row and the next step, the same on every inner page. Then the shared pieces the page uses, each with
   its own files: `st-drift.css` (banner), `st-move` (MOVE steps), `st-phases`, `st-picker`, `st-paper.css`, `st-pages`
   (page numbers under a long list, with `src/components/shared/Pages.tsx`; its script stands before the page's own), `st-mosaic.js` (next step).
3. What we do: use `src/components/shared/StudioTabs.tsx` with `ds/st-tabs.css` and `ds/st-tabs.js`, inside a section with the class
   `st-core` (the sky gradient). The page brings its words and one picture per tab: `Ranking`, `Steps` or `Base`.
4. One more shared file, last, after the page's own `studio.css`: `ds/st-lead.css` (put the class `st-lead` on every lead line and `st-head` on
   a row that wraps headline and lead). The questions are `src/components/shared/Faq.tsx`: the page brings only its words, and
   `PageShell.tsx` loads `ds/st-faq.css` and `ds/st-faq.js` on every page.
5. Put what only this page has in `assets/css/pages/<id>/studio.css`, after the shared files.
6. Add the page to `STUDIO` in `tests/standards.spec.ts`, which measures it against STYLE.md.

The example to copy from is AI strategy; for a page with its own graphics, Data and systems.

Styles that more than one stage page needs are in `ds/st-sections.css` (banner words, Why Rokkun, next step, the size fixes). It loads
after the other `st-` files and before the page's `studio.css`. When a page needs a style another page has, move it there; never copy it.

Pages with one layout for every screen (White papers, the Industries overview) have no `v-d` or `v-m` class, so many rules of the shared files do not
reach them. They add `ds/st-single.css` after `ds/st-sections.css`: the same headings, next step card and pop-ups, by screen width. The industry
pages load it too; what the eight industries and their overview share is in `assets/css/pages/industries/studio.css`.

What pages with their own graphics share is in `ds/st-graphic.css`: the `--ds-` values, the step in the banner (`.ds-step`), words left and graphic right
(`.ds-g`, `.ds-w`, `.ds-stage card`) and the Rokkun ONICX™ graphic. Load it straight before the page's `studio.css`.

`Techniques.tsx` is the list of names inside a What we do tab (Put AI to work, Run and scale).

The two digital twin pages (physical assets, operations) share `ds/st-twin.css`: the sample pictures in What we do (`TwinSamples.tsx`),
the facts row, How we work and the phone cards. Only what one page needs is in its own `studio.css`. Their closing section has its own background,
`ds/st-twin-field.js`: a wave of small coloured dashes above the card and its twin below it, a moment later.

The two AI-first software pages (Build, Modernise existing systems) share `ds/st-software.css` and `ds/st-software.js`: the columns with one figure under them, the list beside a sample (all samples stand on one place, so
the page never moves), the six rows, the comparison table and the sample screens.

About pages (Our story, How we work, Trust and security, Life at Rokkun, Careers, Contact us): the shared About parts are restyled in `ds/st-about.css`; only these six pages load it.

What the eight For tech startups pages share:
- **What we do** (`StartupOffer.tsx`): the joined tabs, each with one small sample screen, then one line and two ways on. The words are `offer` in the
  page's content file. The samples play while they are in view (`ds/st-startups.js`); tabs change on a click only.
- **What we build** (`ds/st-bento.js`): one bento for six pages. A page gives only its boxes and samples, in its own `bento.js`.
- **Everything else they share** is in `ds/st-startups.css`: problem columns, Technologies, case studies, the next step, lists you pick from
  (`.rk-pick`), the switch (`.st-sw`, the one of Run and scale) and pictures of a phone (`.st-ph`: white frame, thin line).
- Only what one page needs is in its own `studio.css`.

**Switches that slide** (`ds/st-slide.js`, on every page): it watches each row in its list and, when another choice is on, lets a copy of the slab and the line glide there, then removes it. A page's own script and styles need nothing for it.
A switch with a class of its own is added to the list ROWS in that file.

## How the dark theme is made

`tools/build/dark.ts` reads a page's own stylesheets at build time and writes a dark copy of every colour rule, using the one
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

## How the shared parts work inside

What each part must look like and do is in STYLE.md; here is only which file does it, and what went wrong before.

**Headlines, lines and sizes.** `ds/st-sep.css` draws the dashed line above every section, so a new section needs nothing; the homepage draws the same line in `homepage/02-home.css`.
`ds/st-fit.css` holds the sizes that make a section fit one screen: sizes only, never a colour, because the dark theme does not read it. `ds/st-size.css` evens out the font sizes of the older pages. `ds/st-text.css` comes last and sets the smaller text of the inner pages on a computer; the homepage, Privacy and Terms do not link it. `ds/st-level.css` keeps the parts of columns side by side level (subgrid) and names in columns still under the pointer.
`text-wrap: pretty` in `ds/st-theme.css` fills the second line of a text. `ds/st-list.js` keeps the names of a list beside a picture and opens one part.

**Choices.** The next button is `.st-nx` in `ds/st-theme.css`. Phases: `ds/st-phases.css` and `.js`; a link with `data-ph="2"` opens the third phase. Picker: `ds/st-picker.css` and `.js`. Page numbers: `ds/st-pages.css` and `.js`.
The mark under an open tab is as wide as the whole row and cut with `clip-path`, because a narrow mark that is moved steps out by part of a pixel (`tests/edges.spec.ts`).

**Sections.** The words of the four MOVE steps stand once, in `src/content/site/move-steps.ts`; `MoveCard` in `phone/kit.tsx` shows them on phones, `ds/st-move.js` fills the letters. The outcome-based pricing link after the MOVE panels is `.obl`.
What we build: `ds/st-bento.js`, on phones its "pick". Next step: `ds/st-mosaic.js` (data mosaic), `ds/st-twin-field.js` (digital twins). ONICX graphic: `ds/st-graphic.css`. The arrows of the case studies band: `ds/st-arrows.css`.
The guides overview is `Overview.tsx` and `Peek.tsx` in `pages/guides`; the author is `By` in `Guide.tsx`; a link in a guide's text is written `[words](route id)` in the content file (`Words` in `guides/parts.tsx`). Exchange rates: `src/content/guides/currencies.ts`.

**Questions.** `Faq.tsx`, `ds/st-faq.css` and `ds/st-faq.js`. No other file styles `.faq`.

**Forms.** Enquiry form: `ds/st-ask.css` and `.js`. Phone field: `ds/st-tel.css` and `.js`; the country comes from the browser's time zone, or from the connection when the browser cannot tell.
Typing on a phone: `ds/st-type.js`. In a drawer, long notes and extras step aside (`data-nokeys`) and the row with the button (`data-go`) follows the last field. The field glides in .68s with the curve of the accordions; .46s with the drawer's curve felt like a jerk.
Only positions are animated, because a phone that is opening its keyboard stutters on anything else. The next step of a form opens without a chosen field, because a phone opens no keyboard for it. Following the keyboard does not work on an iPhone.

**Menu, pop-ups, cookie question.** `ds/st-menu.js`; the pop-up frame is `RK.pop`; `Visits.tsx` with `ds/st-visits.css`.

**Phones.** A page either has a `Phone.tsx` (the MOVE pages: `src/components/phone/kit.tsx` with `Deck`, `Sheets`, `Rows`, `Drawers`, `Sheet`, `Swipe`, and `ds/st-phone.css` and `.js`; a phone loads none of the page's other styles or scripts),
or it keeps its `mobile/` or single layout and one shared layer shortens it: `ds/st-fold.css` and `ds/st-fold.js`, words in `src/content/site/fold.ts`, tested in `tests/fold-phone.spec.ts`. That script moves the page's own parts, never copies them; a new section is added in its list "where each one stands".
The homepage: `css/pages/homepage/13-phone.css`, `js/pages/homepage/18-phone.js`, and the phone part of the case studies in `12-page.js`.

- *A choice takes the room it needs:* `ds/st-room.js`, on every page. It sees a click by itself; a script that changes a panel after a swipe calls `RK.room(by)` first. On the MOVE pages a `Deck` with the class `fit` does this, every other `Deck` keeps one height.
- *Bars:* `Dock` (the end of `ds/st-fold.css`; on the MOVE pages `ds/st-phone.css`), `TouchBar.tsx` (Get in touch alone), `QuietTouch.tsx` (homepage).
- *Next page:* `ds/st-next.js`, order in `src/config/next-page.ts`. Our AI in its drawer: `ds/st-next-ai.js`, its light `ds/st-next-light.js`. The glow is made of shadows and gradients, never of a blur filter, which Safari cuts off at a hard edge. Pages for a topic: `src/content/site/find-page.ts`.
  `npx tsx tools/checks/ask-guide.ts <address>` asks a running site about 150 questions and counts the right answers; run it after every change of that list or of the prompt. How it works: `docs/superpowers/specs/2026-12-27-ai-search-design.md`.
- *Swipes:* `ds/st-swipe.js`. One element has one swipe: a page's own handler on a block that has the shared one moves two steps at once.
- *Accordions:* `ds/st-rows.js` moves every one. A row is a button with `aria-expanded` or a `<summary>`. A page's own script only says open or closed; it never sets a height, scrolls or closes the other rows. Only `translate`, `transform` and `opacity` are animated, never a height or `clip-path`,
  because an iPhone stops every other movement while the page is busy. The new places are set at once, then everything glides there. On a computer, a new accordion is added to the list `WIDE` in that file; tabs and steps beside a picture are not accordions.
- *Drawers:* the arrow up and the top edge are in `ds/st-drawer.css`.
- *Taps:* `ds/st-tap.css`, also the empty layer that makes a small thing easy to tap. Write hover styles as always: `tools/build/touch.ts` keeps every `:hover` and `:active` rule for devices with a pointer when the site is built.
- *The blue ring of the keyboard:* `html.by-mouse` (`js/site/site.js`, `ds/st-tap.css`) keeps it away after a click until Tab or an arrow key moves on.
- *Sideways movement and zoom:* `ds/st-lock.css` on every page; bars hide with `html.zoomed` (`js/site/site.js`).

**What an iPhone needs.**

- Heights: the banner and Who we are use `100lvh`, the screen with Safari's bars folded away; with `100svh` the next section showed about 80px early. Chrome on an iPhone can keep the old height after a turn; `js/site/turned.js` notices it and gives the banner the window's height. It is not even fetched before the first turn (`tests/turned.spec.ts`).
- Movement with the finger is CSS `animation-timeline`; browsers without it stand still. A script moves the banner's words, because the CSS effect could stay at its end and leave them faded at the top.
- Logos: never one long moving strip, which is larger than a phone keeps in memory, so logos jerked and disappeared. The banner's moving picture rests while the logos are in view. A touch counts as a hover, which stopped them for good.
- The end of the page: while the footer is in view, `html` and `body` have its colour. Safari takes the body's plain colour first, Chrome the one of `html`.
- Safari can darken a site by itself (Adaptive Dark Mode, Safari 27.3). `PageShell` tells it not to. Plain `color-scheme:light` does not stop it, only `light only` does.

**Phones held sideways.** `ds/st-sideways.css` and `.js` for the side, the header and the footer of every such page; `ds/st-sideways-home`, `ds/st-sideways-move` and `ds/st-sideways-startup` for the page's own parts. `ds/st-sideways-inner.css` and `.js` hold what the industry pages, About and the guides share; `ds/st-sideways-industry`, `-about` and `-guide` hold the parts of each. `ds/st-sideways-enterprise.css` holds the parts of AI-first software, digital twins and private AI, on top of the startup files; `ds/st-sideways-insight.css` and `.js` those of the case studies and the white papers, on top of the inner ones. The two pages on a company in India use the files of the guides. `Sideways.tsx` loads them. The stylesheets apply to that screen only, the scripts are fetched only when the phone is held that way.
The dark theme does not read these stylesheets: their colours stand at the top of the file, light and dark. Chrome on an iPhone keeps the strip beside the camera free itself.

**Dark theme, two special cases.** A part in its own shadow root (the sample screens of What we build) gets its dark styles in the browser, from `ds/st-dark.js`. An animation between colours is repeated under its own name in the dark stylesheet, which is switched off in the light theme.
