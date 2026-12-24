/** The legal pages: head and body assets in their order. */
import type { PagePlan } from './plan-types';

export const plan: PagePlan = {
  theme: 'studio',
  dark: 'legal',
  head: [
    { kind: 'preconnect', href: 'https://fonts.googleapis.com' },
    { kind: 'ext-css', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@300..700&display=swap' },
    { kind: 'css', src: 'ds/rokkun-ds.css', id: 'rokkun-ds' },
    { kind: 'css', src: 'ds/rk-nav-css.css', id: 'rk-nav-css' },
    { kind: 'css', src: 'ds/rk-foot.css', id: 'rk-foot' },
    { kind: 'css', src: 'ds/rk-about.v-8ee84523.css', id: 'rk-about' },
    { kind: 'css', src: 'css/site/legal.css', id: 'rk-legal' },
  ],
  body: [
    { kind: 'header', fixed: true },
    { kind: 'content', part: 0 },
    { kind: 'footer' },
    { kind: 'js', src: 'js/site/legal.js' },
    { kind: 'js', src: 'ds/rk-about.js', id: 'rk-about-js' },
    { kind: 'js', src: 'ds/rk-nav.js', id: 'rk-nav-js' },
    { kind: 'css', src: 'ds/btn-hover-6f4a.css', id: 'btn-hover-6f4a' },
    { kind: 'js', src: 'ds/btn-hover-6f4a.js', id: 'btn-hover-6f4a-js' },
    { kind: 'js', src: 'ds/st-mosaic.js' },
    { kind: 'css', src: 'ds/st-drift.css' },
    { kind: 'css', src: 'ds/st-about.css' },
    { kind: 'css', src: 'ds/st-lead.css' },
  ],
};
