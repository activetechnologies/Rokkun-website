/* homepage: what the page loads, in order (the order keeps the CSS cascade and the script order). */
import type { PagePlan } from '@/components/site/plan-types';

export const plan: PagePlan = {
  theme: 'studio',
  head: [
    { kind: 'ext-css', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap' },
    { kind: 'css', src: 'css/pages/homepage/07-rk-nav.css' },
    { kind: 'css', src: 'ds/rk-foot.css' },
    { kind: 'css', src: 'ds/btn-hover-6f4a.css' },
    { kind: 'css', src: 'css/pages/homepage/01-base.css' },
    { kind: 'css', src: 'css/pages/homepage/02-home.css' },
    { kind: 'css', src: 'css/pages/homepage/03-move.css' },
    { kind: 'css', src: 'css/pages/homepage/04-startups.css' },
    { kind: 'css', src: 'css/pages/homepage/05-insights.css' },
    { kind: 'css', src: 'css/pages/homepage/06-cases-theme.css' },
    { kind: 'css', src: 'css/pages/homepage/07-next.css' },
    { kind: 'css', src: 'css/pages/homepage/08-why.css' },
    { kind: 'css', src: 'css/pages/homepage/09-heads.css' },
    { kind: 'css', src: 'css/pages/homepage/10-polish.css' },
    { kind: 'css', src: 'css/pages/homepage/11-pictures.css' },
    { kind: 'css', src: 'css/pages/homepage/12-case-tabs.css' },
    { kind: 'css', src: 'ds/st-lead.css' },
  ],
  body: [
    { kind: 'header', fixed: true, deep: true },
    { kind: 'content', part: 0 },
    { kind: 'footer' },
    { kind: 'js', src: 'ds/rk-nav.js' },
    { kind: 'js', src: 'ds/btn-hover-6f4a.js' },
    { kind: 'js', src: 'ds/st-field.js' },
    { kind: 'js', src: 'js/pages/homepage/12-page.js' },
    { kind: 'js', src: 'js/pages/homepage/13-move.js' },
    { kind: 'js', src: 'js/pages/homepage/14-startups.js' },
    { kind: 'js', src: 'js/pages/homepage/15-insights.js' },
    { kind: 'js', src: 'js/pages/homepage/16-next-step.js' },
    { kind: 'js', src: 'js/pages/homepage/17-why.js' },
  ],
};
