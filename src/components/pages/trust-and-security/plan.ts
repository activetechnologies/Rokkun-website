/* trust-and-security: head and body assets in their original order (keeps the CSS cascade and script order). Imported, then the phone layout was added by hand (23 Dec 2026). */
import type { PagePlan } from '@/components/site/plan-types';

export const plan: PagePlan = {
  "theme": "studio",
  "dark": "trust-and-security",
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
      "src": "ds/rokkun-ds.css",
      "id": "rokkun-ds"
    },
    {
      "kind": "css",
      "src": "ds/rk-nav-css.css",
      "id": "rk-nav-css"
    },
    {
      "kind": "css",
      "src": "ds/rk-foot.css",
      "id": "rk-foot"
    },
    {
      "kind": "css",
      "src": "ds/rk-about.css",
      "id": "rk-about"
    },
    {
      "kind": "css",
      "src": "ds/rk-pop.css",
      "id": "rk-pop"
    },
    {
      "kind": "css",
      "src": "css/pages/trust-and-security/01-ts.css",
      "id": "ts"
    },
    {
      "kind": "css",
      "src": "ds/rk-about-m.css",
      "media": "(max-width:980px)",
      "id": "rk-about-m"
    },
    {
      "kind": "css",
      "src": "css/pages/trust-and-security/02-ts-m.css",
      "media": "(max-width:980px)"
    }
  ],
  "body": [
    {
      "kind": "header",
      "fixed": true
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
      "src": "ds/rokkun-ds.js"
    },
    {
      "kind": "js",
      "src": "js/pages/trust-and-security/02-body-script.js"
    },
    {
      "kind": "js",
      "src": "js/pages/trust-and-security/03-ts.js"
    },
    {
      "kind": "js",
      "src": "ds/rk-pop.js"
    },
    {
      "kind": "js",
      "src": "ds/rk-about-m.js"
    },
    {
      "kind": "js",
      "src": "js/pages/trust-and-security/04-ts-m.js"
    },
    {
      "kind": "js",
      "src": "ds/rk-about.js",
      "id": "rk-about-js"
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
      "kind": "css",
      "src": "ds/st-inner.css"
    },
    {
      "kind": "css",
      "src": "ds/st-drift.css"
    },
    {
      "kind": "css",
      "src": "ds/st-about.css"
    },
    {
      "kind": "css",
      "src": "css/pages/trust-and-security/studio.css"
    },
    {
      "kind": "css",
      "src": "ds/st-lead.css"
    },
    {
      "kind": "css",
      "src": "ds/st-faq.css",
      "media": "(min-width:981px)"
    }
  ]
};
