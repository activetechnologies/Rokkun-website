/* What an industry page and the Industries overview page load, in order (order matters: it is the CSS cascade). */
import type { BodyItem, PagePlan } from '@/components/site/plan-types';
import type { IndustryId } from '@/content/site/industries';

const page = (css: string[], js: string[]): PagePlan => ({
  head: [
    { kind: 'preconnect', href: 'https://fonts.googleapis.com' },
    { kind: 'ext-css', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@300..700&display=swap' },
    { kind: 'css', src: 'ds/rokkun-ds.css', id: 'rokkun-ds' },
    { kind: 'css', src: 'ds/rk-nav-css.css', id: 'rk-nav-css' },
    { kind: 'css', src: 'ds/rk-foot.css', id: 'rk-foot' },
    { kind: 'css', src: 'ds/rk-std.css', id: 'rk-std' },
    ...css.map((src): BodyItem & { kind: 'css' } => ({ kind: 'css', src })),
    { kind: 'css', src: 'ds/rk-hero-sky.css', id: 'rk-hero-sky' },
  ],
  body: [
    { kind: 'header', fixed: true },
    { kind: 'content', part: 0 },
    { kind: 'footer' },
    { kind: 'js', src: 'ds/rokkun-ds.js' },
    ...js.map((src): BodyItem => ({ kind: 'js', src })),
    { kind: 'js', src: 'ds/rk-about.js', id: 'rk-about-js' },
    { kind: 'js', src: 'ds/rk-nav.js', id: 'rk-nav-js' },
    { kind: 'css', src: 'ds/btn-hover-6f4a.css', id: 'btn-hover-6f4a' },
    { kind: 'js', src: 'ds/btn-hover-6f4a.js', id: 'btn-hover-6f4a-js' },
  ],
});

const DIR = 'pages/industries';

export const industryPlan = (id: IndustryId) =>
  page([`css/${DIR}/industry.css`], [`js/${DIR}/industry.js`, `js/${DIR}/pattern-${id}.js`, `js/${DIR}/bento.js`]);

export const overviewPlan = page([`css/${DIR}/industry.css`, `css/${DIR}/overview.css`], [`js/${DIR}/overview.js`]);
