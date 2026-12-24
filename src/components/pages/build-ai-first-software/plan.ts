/* build-ai-first-software: head and body assets in their original order (keeps the CSS cascade and script order). */
import type { PagePlan } from '@/components/site/plan-types';

export const plan: PagePlan = {
  "theme": "studio",
  "dark": "build-ai-first-software",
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
      "src": "css/pages/build-ai-first-software/01-head.css"
    },
    {
      "kind": "css",
      "src": "ds/rk-accordion.css",
      "media": "(min-width:981px)"
    },
    {
      "kind": "css",
      "src": "css/pages/build-ai-first-software/02-q-css.css"
    },
    {
      "kind": "css",
      "src": "ds/rk-nav-css.css",
      "id": "rk-nav-css"
    },
    {
      "kind": "css",
      "src": "css/pages/build-ai-first-software/03-rk-nav-css-p5.css"
    },
    {
      "kind": "css",
      "src": "ds/rk-faq.css",
      "media": "(min-width:981px)",
      "id": "rk-faq"
    },
    {
      "kind": "css",
      "src": "ds/rk-emph.css",
      "media": "(min-width:981px)",
      "id": "rk-emph"
    },
    {
      "kind": "css",
      "src": "ds/rk-why.css",
      "media": "(min-width:981px)",
      "id": "rk-why"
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
      "src": "css/pages/build-ai-first-software/04-rk-std-1210.css"
    },
    {
      "kind": "css",
      "src": "css/pages/build-ai-first-software/06-p5-run-p6.css"
    },
    {
      "kind": "css",
      "src": "css/pages/build-ai-first-software/07-rk-props.css"
    },
    {
      "kind": "css",
      "src": "css/pages/build-ai-first-software/08-foot.css"
    },
    {
      "kind": "css",
      "src": "css/pages/build-ai-first-software/09-m12.css"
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
      "kind": "css",
      "src": "ds/st-shots.css",
      "id": "st-shots"
    },
    {
      "kind": "js",
      "src": "ds/rk-cases.js",
      "id": "rk-cases-js"
    },
    {
      "kind": "js",
      "src": "js/pages/build-ai-first-software/10-body-script.js",
      "gate": "d"
    },
    {
      "kind": "run"
    },
    {
      "kind": "css",
      "src": "css/pages/build-ai-first-software/11-body.css"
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
      "kind": "js",
      "src": "js/pages/build-ai-first-software/13-rk-faq-js.js",
      "gate": "d",
      "id": "rk-faq-js"
    },
    {
      "kind": "run"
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
      "kind": "js",
      "src": "ds/rk-why.js",
      "gate": "d",
      "id": "rk-why-js"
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
      "src": "js/pages/build-ai-first-software/17-m12-js.js",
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
      "src": "ds/st-paper.css"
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
      "src": "ds/st-software.css"
    },
    {
      "kind": "css",
      "src": "css/pages/build-ai-first-software/studio.css"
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
      "src": "ds/st-software.js"
    }
  ]
};
