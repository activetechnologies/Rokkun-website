/* run-and-scale: head and body assets in their original order (keeps the CSS cascade and script order).  */
import type { PagePlan } from '@/components/site/plan-types';

export const plan: PagePlan = {
  "theme": "studio",
  "dark": "run-and-scale",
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
      "src": "css/pages/run-and-scale/01-head.css"
    },
    {
      "kind": "css",
      "src": "ds/rk-nav-css.css",
      "id": "rk-nav-css"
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
      "src": "css/pages/run-and-scale/02-rk-run.css"
    },
    {
      "kind": "css",
      "src": "css/pages/run-and-scale/04-rk-pend.css"
    },
    {
      "kind": "css",
      "src": "ds/rk-hero.css",
      "media": "(min-width:981px)",
      "id": "rk-hero"
    },
    {
      "kind": "css",
      "src": "css/pages/run-and-scale/05-rk-std-1210.css"
    },
    {
      "kind": "css",
      "src": "css/pages/run-and-scale/06-rk-p4-onx.css"
    },
    {
      "kind": "css",
      "src": "css/pages/run-and-scale/08-rk-p4-story.css"
    },
    {
      "kind": "css",
      "src": "css/pages/run-and-scale/09-rk-p4-fix.css"
    },
    {
      "kind": "css",
      "src": "css/pages/run-and-scale/10-rk-props.css"
    },
    {
      "kind": "css",
      "src": "css/pages/run-and-scale/11-foot.css"
    },
    {
      "kind": "css",
      "src": "css/pages/run-and-scale/12-m12.css"
    },
    {
      "kind": "css",
      "src": "css/pages/run-and-scale/13-head.css"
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
      "kind": "js",
      "src": "js/pages/run-and-scale/14-body-script.js",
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
      "kind": "js",
      "src": "js/pages/run-and-scale/16-rk-faq-js.js",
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
      "kind": "css",
      "src": "ds/rk-pb.css",
      "media": "(min-width:981px)",
      "id": "rk-pb"
    },
    {
      "kind": "css",
      "src": "ds/rk-pb-hover.css",
      "media": "(min-width:981px)",
      "id": "rk-pb-hover"
    },
    {
      "kind": "css",
      "src": "ds/rk-pb-cells.css",
      "media": "(min-width:981px)",
      "id": "rk-pb-cells"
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
      "src": "js/pages/run-and-scale/23-rk-p4-story-js.js",
      "gate": "d",
      "id": "rk-p4-story-js"
    },
    {
      "kind": "run"
    },
    {
      "kind": "js",
      "src": "js/pages/run-and-scale/24-m12-js.js",
      "gate": "m",
      "id": "m12-js"
    },
    {
      "kind": "run"
    },
    {
      "kind": "js",
      "src": "js/pages/run-and-scale/25-body-script.js"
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
      "src": "css/pages/run-and-scale/studio.css"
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
      "src": "js/pages/run-and-scale/studio.js"
    }
  ]
};
