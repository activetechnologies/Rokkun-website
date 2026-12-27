/* What an industry page and the Industries overview page load, in order (order matters: it is the CSS cascade). */
import type { BodyItem, PagePlan } from '@/components/site/plan-types';

const PHONE = '(max-width:980px)';
const DIR = 'pages/industries';

const page = (dark: string, css: BodyItem[], content: BodyItem[], js: string[]): PagePlan => ({
  theme: 'studio',
  dark,
  head: [
    { kind: 'preconnect', href: 'https://fonts.googleapis.com' },
    { kind: 'ext-css', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@300..700&display=swap' },
    { kind: 'css', src: 'ds/rokkun-ds.css', id: 'rokkun-ds' },
    { kind: 'css', src: 'ds/rk-nav-css.css', id: 'rk-nav-css' },
    { kind: 'css', src: 'ds/rk-foot.css', id: 'rk-foot' },
    { kind: 'css', src: 'ds/rk-std.css', id: 'rk-std' },
    ...(css as PagePlan['head']),
    { kind: 'css', src: 'ds/rk-banner.css', id: 'rk-banner' },
  ],
  body: [
    { kind: 'header', fixed: true },
    ...content,
    { kind: 'footer' },
    { kind: 'js', src: 'ds/rokkun-ds.js' },
    ...js.map((src): BodyItem => ({ kind: 'js', src })),
    { kind: 'js', src: 'ds/rk-about.js', id: 'rk-about-js' },
    { kind: 'js', src: 'ds/rk-nav.js', id: 'rk-nav-js' },
    { kind: 'css', src: 'ds/btn-hover-6f4a.css', id: 'btn-hover-6f4a' },
    { kind: 'js', src: 'ds/btn-hover-6f4a.js', id: 'btn-hover-6f4a-js' },
    // the studio theme (docs/STYLE.md): shared files first, then what only these pages have
    { kind: 'css', src: 'ds/st-inner.css' },
    { kind: 'css', src: 'ds/st-drift.css' },
    { kind: 'css', src: 'ds/st-sections.css' },
    { kind: 'css', src: 'ds/st-single.css' },
    { kind: 'css', src: `css/${DIR}/studio.css` },
    { kind: 'css', src: 'ds/st-lead.css' },
    { kind: 'js', src: 'ds/st-mosaic.js' },
  ],
});

/** Two layouts: desktop, and phone and tablet (industry-m.*). The chapter bar and the drawer are shared with other pages. */
export const industryPlan = page(
  'industry',
  [
    { kind: 'css', src: `css/${DIR}/industry.css` },
    { kind: 'css', src: 'ds/rk-pop.css', id: 'rk-pop' },
    { kind: 'css', src: `css/${DIR}/studio-use-cases.css` },
    { kind: 'css', src: 'ds/rk-about-m.css', media: PHONE, id: 'rk-about-m' },
    { kind: 'css', src: `css/${DIR}/industry-m.css`, media: PHONE },
  ],
  [{ kind: 'layout', variant: 'desktop' }, { kind: 'layout', variant: 'mobile' }, { kind: 'loader' }],
  [`js/${DIR}/industry.js`, 'ds/rk-pop.js', `js/${DIR}/use-cases.js`, 'ds/rk-about-m.js', `js/${DIR}/industry-m.js`, `js/${DIR}/bento.js`, 'ds/st-bento.js'],
);

export const overviewPlan = page(
  'industries-overview',
  [{ kind: 'css', src: `css/${DIR}/industry.css` }, { kind: 'css', src: `css/${DIR}/overview.css` }],
  [{ kind: 'content', part: 0 }],
  [`js/${DIR}/overview.js`],
);
