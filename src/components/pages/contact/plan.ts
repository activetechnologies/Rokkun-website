/* contact: head and body assets in their order (keeps the CSS cascade and script order). */
import type { PagePlan } from '@/components/site/plan-types';

export const plan: PagePlan = {
  theme: 'studio',
  dark: 'contact',
  head: [
    { kind: 'preconnect', href: 'https://fonts.googleapis.com' },
    { kind: 'ext-css', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@400;500;600&display=swap' },
    { kind: 'css', src: 'ds/rokkun-ds.css', id: 'rokkun-ds' },
    { kind: 'css', src: 'ds/rk-nav-css.css', id: 'rk-nav-css' },
    { kind: 'css', src: 'ds/rk-foot.css', id: 'rk-foot' },
    { kind: 'css', src: 'ds/rk-about.v-8ee84523.css', id: 'rk-about' },
    { kind: 'css', src: 'ds/st-tel.css' },
    { kind: 'css', src: 'css/pages/contact/01-contact.css', id: 'contact-css' },
  ],
  body: [
    { kind: 'header', fixed: true },
    { kind: 'content', part: 0 },
    { kind: 'footer' },
    { kind: 'css', src: 'ds/rk-std.css', id: 'rk-std' },
    { kind: 'js', src: 'ds/rokkun-ds.js' },
    { kind: 'js', src: 'ds/st-tel.js' },
    { kind: 'js', src: 'js/pages/contact/02-details.js' },
    { kind: 'js', src: 'js/pages/contact/03-form.js' },
    { kind: 'js', src: 'js/pages/contact/04-page.js' },
    { kind: 'js', src: 'ds/rk-about.js', id: 'rk-about-js' },
    { kind: 'js', src: 'ds/rk-nav.js', id: 'rk-nav-js' },
    { kind: 'css', src: 'ds/btn-hover-6f4a.css', id: 'btn-hover-6f4a' },
    { kind: 'js', src: 'ds/btn-hover-6f4a.js', id: 'btn-hover-6f4a-js' },
    { kind: 'css', src: 'ds/st-drift.css' },
    { kind: 'css', src: 'ds/st-about.css' },
    { kind: 'css', src: 'css/pages/contact/studio.css' },
    { kind: 'css', src: 'ds/st-lead.css' },
  ],
};
