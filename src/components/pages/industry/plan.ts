/* What an industry page and the Industries overview page load, in order (order matters: it is the CSS cascade). */
import type { BodyItem, PagePlan } from '@/components/site/plan-types';
import type { IndustryId } from '@/content/site/industries';

const PHONE = '(max-width:980px)';

const page = (css: BodyItem[], content: BodyItem[], js: string[]): PagePlan => ({
  head: [
    { kind: 'preconnect', href: 'https://fonts.googleapis.com' },
    { kind: 'ext-css', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@300..700&display=swap' },
    { kind: 'css', src: 'ds/rokkun-ds.css', id: 'rokkun-ds' },
    { kind: 'css', src: 'ds/rk-nav-css.css', id: 'rk-nav-css' },
    { kind: 'css', src: 'ds/rk-foot.css', id: 'rk-foot' },
    { kind: 'css', src: 'ds/rk-std.css', id: 'rk-std' },
    ...(css as PagePlan['head']),
    { kind: 'css', src: 'ds/rk-hero-sky.css', id: 'rk-hero-sky' },
    { kind: 'css', src: 'ds/rk-hero-ribs.css', id: 'rk-hero-ribs' },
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
    { kind: 'js', src: 'ds/rk-hero-ribs.js', id: 'rk-hero-ribs-js' },
  ],
});

const DIR = 'pages/industries';

/** Two layouts: desktop, and phone and tablet (industry-m.*). The chapter bar and the drawer are shared with other pages. */
export const industryPlan = (id: IndustryId) =>
  page(
    [
      { kind: 'css', src: `css/${DIR}/industry.css` },
      { kind: 'css', src: 'ds/rk-pop.css', id: 'rk-pop' },
      { kind: 'css', src: 'ds/rk-about-m.css', media: PHONE, id: 'rk-about-m' },
      { kind: 'css', src: `css/${DIR}/industry-m.css`, media: PHONE },
    ],
    [{ kind: 'layout', variant: 'desktop' }, { kind: 'layout', variant: 'mobile' }, { kind: 'loader' }],
    [`js/${DIR}/industry.js`, 'ds/rk-pop.js', 'ds/rk-about-m.js', `js/${DIR}/industry-m.js`, `js/${DIR}/pattern-${id}.js`, `js/${DIR}/bento.js`],
  );

export const overviewPlan = page(
  [{ kind: 'css', src: `css/${DIR}/industry.css` }, { kind: 'css', src: `css/${DIR}/overview.css` }],
  [{ kind: 'content', part: 0 }],
  [`js/${DIR}/overview.js`],
);
