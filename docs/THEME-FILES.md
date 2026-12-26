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

