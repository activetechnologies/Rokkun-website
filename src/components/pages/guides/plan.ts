/* guides: head and body assets in their order (keeps the CSS cascade and script order). */
import type { PagePlan } from '@/components/site/plan-types';

export const plan: PagePlan = {
  theme: 'studio',
  dark: 'guides',
  head: [
    { kind: 'preconnect', href: 'https://fonts.googleapis.com' },
    { kind: 'ext-css', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@300..700&display=swap' },
    { kind: 'css', src: 'ds/rokkun-ds.css', id: 'rokkun-ds' },
    { kind: 'css', src: 'ds/rk-nav-css.css', id: 'rk-nav-css' },
    { kind: 'css', src: 'ds/rk-foot.css', id: 'rk-foot' },
    { kind: 'css', src: 'ds/rk-about.v-8ee84523.css', id: 'rk-about' },
    { kind: 'css', src: 'ds/rk-pop.css', id: 'rk-pop' },
    { kind: 'css', src: 'css/pages/guides/studio-parts.css', id: 'guides-css' },
  ],
  body: [
    { kind: 'header', fixed: true },
    { kind: 'content', part: 0 },
    { kind: 'footer' },
    { kind: 'css', src: 'ds/rk-std.css', id: 'rk-std' },
    { kind: 'js', src: 'ds/rokkun-ds.js' },
    { kind: 'js', src: 'ds/rk-pop.js', id: 'rk-pop-js' },
    { kind: 'js', src: 'js/pages/guides/01-guide.js' },
    { kind: 'js', src: 'ds/st-pages.js' },
    { kind: 'js', src: 'js/pages/guides/03-cover.js' },
    { kind: 'js', src: 'ds/rk-about.js', id: 'rk-about-js' },
    { kind: 'js', src: 'ds/rk-nav.js', id: 'rk-nav-js' },
    { kind: 'css', src: 'ds/btn-hover-6f4a.css', id: 'btn-hover-6f4a' },
    { kind: 'js', src: 'ds/btn-hover-6f4a.js', id: 'btn-hover-6f4a-js' },
    // the studio theme (docs/STYLE.md): shared files first, then what only this page has
    { kind: 'css', src: 'ds/st-inner.css' },
    { kind: 'css', src: 'ds/st-drift.css' },
    { kind: 'css', src: 'ds/st-sections.css' },
    { kind: 'css', src: 'ds/st-single.css' },
    { kind: 'css', src: 'ds/st-tel.css' },
    { kind: 'css', src: 'ds/st-ask.css' },
    { kind: 'css', src: 'css/pages/guides/studio.css' },
    { kind: 'css', src: 'css/pages/guides/studio-cover.css' },
    { kind: 'css', src: 'ds/st-pages.css' },
    { kind: 'css', src: 'ds/st-lead.css' },
    { kind: 'js', src: 'ds/st-mosaic.js' },
  ],
};
