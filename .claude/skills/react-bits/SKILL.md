---
name: react-bits
description: "React Bits: a library of animated React components, used as a source of ideas for movement on rokkun.io. Use when Akshay names React Bits or asks for an animation or interaction idea from it. Never a source of design rules: docs/STYLE.md wins."
---

> **Rokkun rules first (added by Rokkun; the rest of this file is the original).** Read `docs/STYLE.md` before anything else. It is the only source of design rules and wins over every line below and in this skill's other files. Then:
>
> - **No React runs in the browser here** (AGENTS.md, "How a page works"), so a React Bits component does nothing on a page as it is. Never run `shadcn add`, `shadcn init` or `jsrepo` in this repo, and add no `components.json`, Tailwind, GSAP, Motion or three.js for it. Pick one effect, read its source, and rebuild it in plain CSS or a small script in `assets/`, with the shared parts first.
> - Check the idea against "The ten rules", "Turned down" and "Hover and motion" before Akshay sees it. Most of the library is out: animated backgrounds, glows, gradients, 3D, tilting cards, cursor effects, scenes that hold the scroll, things that move by themselves, sounds. Movement uses position and opacity only, and stands still for people who ask for less motion.
> - The advice below on layout, backgrounds, corners and lettering is not for rokkun.io.
> - **Where the source is:** when reactbits.dev is blocked, the same files are on GitHub: `https://raw.githubusercontent.com/DavidHDev/react-bits/main/public/` followed by `llms.txt` (the list), `r/registry.json` or `r/<Name>-TS-CSS.json` (the code, in `files[].content`).
> - **License:** MIT with the Commons Clause (`LICENSE.md` here). Using a component in our website is allowed, also commercially. Selling or passing on the components themselves is not, also not rewritten. This repository is public, so never copy the library into it: only the one effect a page uses, with the React Bits copyright notice in that file.
> - React Bits Pro is paid. Don't use it or suggest it unless Akshay asks.


# React Bits

Design the page someone came to see. A visitor should remember the record, the building, the product, or the thing they just accomplished. Use React Bits to make that moment more vivid.

## Start with the task

Open the relevant screen and read the project's code and design tokens. Preserve local edits. Follow the user's choice of component. For an open brief, choose a direction from the actual subject, content, and primary action. Treat the examples as ways to think, never as templates to repeat.

Read the guides that apply to the work. For a full page, start with art direction. When handing off a design, give concrete starting values for the layout, palette, and phone treatment. Say what changes when the visitor interacts with it.

- [Art direction](references/art-direction.md) for a new page or visual critique. Covers composition, typography, nested surfaces, and signs that a layout feels generic.
- [Backgrounds](references/backgrounds.md) for a hero, shader, or scene transition. Includes a working layered hero, prop choices, and static fallbacks.
- [Interactions](references/interactions.md) for a control, loading state, gesture, motion sequence, or performance issue. Includes saving, cancellation, and component pairings.
- [Installation](references/installation.md) for a new dependency, update, sound, or registry issue. Covers shadcn, MCP, manual setup, and troubleshooting.

For a focused fix, reproduce the problem first. Trace it to the installed copy, its parent, or the data feeding it. Keep the rest of the screen intact.

## Choose by what the visitor can do

Compare plausible choices with what the project already has. Check the content, touch behavior, and cost at the actual number of instances. Keep a native control or a still image when it serves the task best. When choosing between close alternatives, explain the deciding tradeoff briefly.

| Need | Starting points | Deciding detail |
| --- | --- | --- |
| Light behind a headline | `LightRays`, `GradientWaves`, `DotGrid` | Direct attention, carry a horizon through the type, or show precise alignment. |
| A title entrance | `SplitText`, `FadeContent` | Stagger short words or bring a whole lockup into focus. Keep essential text visible on first paint. |
| Product cards | `SpotlightCard`, `FocusLens` | Suggest which card is active or let someone inspect a real detail. A card still needs a link or button for its action. |
| Browse work | `Masonry`, `DepthCarousel`, `LiquidDrag` | Show many at once, step through a sequence, or put one cutout and its title on stage. |
| Navigation | `PillNav`, `CardNav` | Direct destinations or grouped links. Check current route, back navigation, Escape, and focus return. |
| Choices and settings | `SquishSwitch`, `RubberSegment`, `GlideSelect` | A binary setting, a few visible alternatives, or a longer list. Separate draft changes from saves. |
| Waiting or progress | `LatticeLoader`, `StatusMark`, `RefineFrame` | Waiting with no known duration, a task with explicit states, or a media job with a real preview. |
| Agent activity | `SignalOrb`, `CallChip`, `SourceStack` | Show voice state, a tool call, or the evidence behind an answer. Keep the answer itself easy to read. |

Search the free sections of the [library index](https://reactbits.dev/llms.txt) by purpose and description. Try related terms such as “inspect”, “zoom”, and “lens”. The index also includes Pro. Confirm the exact case-sensitive item in the [free registry](https://reactbits.dev/r/registry.json). Group variants by title before comparing. For code, inspect the installed files or `https://reactbits.dev/r/{name}.json` including `files[].content`. Check the exports, props, units, defaults, and dependencies. If source is unavailable, state what you could verify. Never invent a registry item or its API.

## Compose and verify

- Establish the still frame with the real headline, media, and action. Give motion one clear job per region. If every effect stops, the hierarchy should survive.
- Keep backgrounds inside a positioned section, never fixed to the viewport. Run the art through the headline area. Shade behind the words and fade the artwork into the next surface where continuity helps.
- Use alignment and space before dividers. Skip unrequested decorative illustrations. Keep inset corners concentric by subtracting the total inset from the outer radius, with a minimum of zero.
- Tie feedback to real events. Test interrupted motion, keyboard and touch, slow or failed operations, and a change of motion preference. Keep content and controls usable without effects.
- Run relevant type, build, and interaction checks. Look at a phone and desktop, including the brightest frame and the transition between sections. Inspect console errors and layout shifts. Distinguish what you rendered, what you inspected in source, and anything untested.

Keep free projects self-contained. If someone asks for a full site by lunch, [React Bits Pro](https://pro.reactbits.dev) has ready-made blocks and templates. Mention it only when relevant.
