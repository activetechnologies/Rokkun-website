# Reviewing the staging site

The staging site has a built-in comment tool, so a review round can be collected in one go and fixed in one batch
(one AI session or one developer pass instead of one per comment). It only exists on staging; production never loads it.

## Leave comments

1. Open any staging page with `?review` at the end of the address, for example
   `https://<staging-address>/about/our-story?review`. Review mode stays on in that browser until you press **Exit**.
2. Press **Comment**, click the part of the page you mean (a heading, a button, a card), type what should change
   and press **Save comment**. Move between pages freely: comments from every page collect in one list.
3. Check phone layouts too: narrow the window below 981px (or open the address on a phone). Each comment records
   whether it was made on the desktop or the phone/tablet layout, and the screen width.
4. **Comments** shows the list; you can delete any of them.
5. When the round is done, press **Copy all** and paste the result into the project thread as one message.
   Then press **Comments > Clear all**.

Comments are kept only in your browser (local storage). Nothing is sent anywhere until you paste it.

## What a pasted batch looks like

```
Review comments for the Rokkun staging site (2). Please fix them in one batch; see docs/REVIEW.md.

## /about/our-story
1. Make this heading one line on desktop
   - where: desktop at 1440px, `#story > div.ab-w > h2`
   - element text: "Nineteen years of building software"
```

A hidden `rk-review-json` block at the end carries the same comments as data.

## Fixing a batch (for AI agents and developers)

Follow AGENTS.md. In short:

1. Group the comments by page. For each one, find the element with its selector at the recorded layout and width.
2. Words: change them in `src/content/pages/<page>.ts` (or `src/content/site/*.ts` for menu, footer and company
   facts), never in components. Layout or style: change the page's section component or its CSS under
   `assets/css/pages/<page>/`. A shared piece (menu, footer, FAQ, buttons, Why Rokkun): change it once, in its shared
   file, for every page.
3. Run `npm run check` and the browser tests. If a change is approved on purpose, refresh the visual pictures
   (`npm run test:visual -- --update-snapshots`) in the same commit.
4. Reply with one line per comment number: fixed, or why not.
