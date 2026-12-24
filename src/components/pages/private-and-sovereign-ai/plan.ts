/* private-and-sovereign-ai: head and body assets in their original order (keeps the CSS cascade and script order). */
import type { PagePlan } from '@/components/site/plan-types';

export const plan: PagePlan = {
  "theme": "studio",
  "dark": "private-and-sovereign-ai",
  "head": [
    {
      "kind": "preconnect",
      "href": "https://fonts.googleapis.com"
    },
    {
      "kind": "ext-css",
      "href": "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@400;500;600&display=swap"
    },
    {
      "kind": "css",
      "src": "css/pages/private-and-sovereign-ai/01-head.css"
    },
    {
      "kind": "css",
      "src": "ds/rk-accordion.css",
      "media": "(min-width:981px)"
    },
    {
      "kind": "css",
      "src": "css/pages/private-and-sovereign-ai/02-q-css.css"
    },
    {
      "kind": "css",
      "src": "ds/rk-nav-css.css",
      "id": "rk-nav-css"
    },
    {
      "kind": "css",
      "src": "css/pages/private-and-sovereign-ai/04-p6-std.css"
    },
    {
      "kind": "css",
      "src": "css/pages/private-and-sovereign-ai/05-p6-faq.css"
    },
    {
      "kind": "css",
      "src": "ds/rk-emph.css",
      "media": "(min-width:981px)",
      "id": "rk-emph"
    },
    {
      "kind": "css",
      "src": "ds/rk-marks.css",
      "media": "(min-width:981px)",
      "id": "rk-marks"
    },
    {
      "kind": "css",
      "src": "ds/rk-stage.css",
      "media": "(min-width:981px)",
      "id": "rk-stage"
    },
    {
      "kind": "css",
      "src": "ds/rk-pend.css",
      "media": "(min-width:981px)",
      "id": "rk-pend"
    },
    {
      "kind": "css",
      "src": "ds/rk-hero.css",
      "media": "(min-width:981px)",
      "id": "rk-hero"
    },
    {
      "kind": "css",
      "src": "css/pages/private-and-sovereign-ai/06-rk-std-1210.css"
    },
    {
      "kind": "css",
      "src": "css/pages/private-and-sovereign-ai/10-sv-d.css"
    },
    {
      "kind": "css",
      "src": "css/pages/private-and-sovereign-ai/11-rk-props.css"
    },
    {
      "kind": "css",
      "src": "css/pages/private-and-sovereign-ai/12-foot.css"
    },
    {
      "kind": "css",
      "src": "css/pages/private-and-sovereign-ai/13-m12.css"
    },
    {
      "kind": "css",
      "src": "ds/rk-hero-sky.css",
      "id": "rk-hero-sky"
    }
  ],
  "body": [
    {
      "kind": "header",
      "fixed": false
    },
    {
      "kind": "layout",
      "variant": "desktop"
    },
    {
      "kind": "layout",
      "variant": "mobile"
    },
    {
      "kind": "loader"
    },
    {
      "kind": "footer"
    },
    {
      "kind": "css",
      "src": "ds/rk-std.css",
      "id": "rk-std"
    },
    {
      "kind": "css",
      "src": "ds/rk-how.css",
      "id": "rk-how"
    },
    {
      "kind": "js",
      "src": "ds/rk-how.js",
      "id": "rk-how-js"
    },
    {
      "kind": "css",
      "src": "ds/rk-cases.css",
      "id": "rk-cases"
    },
    {
      "kind": "js",
      "src": "ds/rk-cases.js",
      "id": "rk-cases-js"
    },
    {
      "kind": "js",
      "src": "js/pages/private-and-sovereign-ai/14-body-script.js",
      "gate": "d"
    },
    {
      "kind": "run"
    },
    {
      "kind": "js",
      "src": "ds/rk-nav.js",
      "id": "rk-nav-js"
    },
    {
      "kind": "css",
      "src": "ds/btn-hover-6f4a.css",
      "id": "btn-hover-6f4a"
    },
    {
      "kind": "js",
      "src": "ds/btn-hover-6f4a.js",
      "id": "btn-hover-6f4a-js"
    },
    {
      "kind": "js",
      "src": "ds/rk-emph.js",
      "gate": "d",
      "id": "rk-emph-js"
    },
    {
      "kind": "run"
    },
    {
      "kind": "css",
      "src": "ds/rk-sh-std.css",
      "media": "(min-width:981px)",
      "id": "rk-sh-std"
    },
    {
      "kind": "run"
    },
    {
      "kind": "js",
      "src": "ds/rk-hero.js",
      "gate": "d",
      "id": "rk-hero-js"
    },
    {
      "kind": "run"
    },
    {
      "kind": "js",
      "src": "js/pages/private-and-sovereign-ai/22-sv-d-js.js",
      "gate": "d",
      "id": "sv-d-js"
    },
    {
      "kind": "run"
    },
    {
      "kind": "js",
      "src": "js/pages/private-and-sovereign-ai/23-m12-js.js",
      "gate": "m",
      "id": "m12-js"
    },
    {
      "kind": "run"
    },
    {
      "kind": "css",
      "src": "ds/st-inner.css"
    },
    {
      "kind": "css",
      "src": "ds/st-tabs.css"
    },
    {
      "kind": "css",
      "src": "ds/st-drift.css"
    },
    {
      "kind": "css",
      "src": "ds/st-sections.css"
    },
    {
      "kind": "css",
      "src": "ds/st-graphic.css"
    },
    {
      "kind": "css",
      "src": "css/pages/private-and-sovereign-ai/studio.css"
    },
    {
      "kind": "css",
      "src": "ds/st-lead.css"
    },
    {
      "kind": "css",
      "src": "ds/st-faq.css",
      "media": "(min-width:981px)"
    },
    {
      "kind": "js",
      "src": "ds/st-tabs.js"
    },
    {
      "kind": "js",
      "src": "ds/st-mosaic.js"
    },
    {
      "kind": "js",
      "src": "js/pages/private-and-sovereign-ai/studio.js"
    }
  ]
};
