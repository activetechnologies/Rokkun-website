/**
 * Addresses of the previous rokkun.io (its sitemap, 25 Dec 2026) and the page that answers the same need now. They become permanent redirects
 * (public/_redirects, written by tools/build/prepare.ts), so links and search results that point at the old site keep working after go-live.
 * Addresses that exist on both sites (/, /industries, /careers, /contact) need none. Cloudflare applies a rule even where a page exists,
 * so `npm run check:seo` fails when a rule covers a live page.
 * Old project pages all go to the case studies overview: a rule from one project to one story would say who the client is (docs/CASE-STUDIES.md).
 */
const article = (slug: string) => `/insights/${slug}`;

/** Route id: the old addresses that lead to it. `*` stands for everything after it, and comes last. */
export const redirects: Record<string, string[]> = {
  home: ['/services', '/sme', '/activeedge', '/technology-startups-enterprises'],
  'ai-strategy': ['/enterprise', '/artificial-intelligence-development-company', article('ai-ml-consulting-building-custom-ai-solutions-for-your-business'), article('how-a-machine-learning-development-company-drives-innovation')],
  'put-ai-to-work': ['/generative-ai', article('custom-machine-learning-solutions-innovations-opportunities')],
  'data-and-systems': ['/data-and-analytics'],
  'modernise-existing-systems': ['/app-modernization-experts'],
  'build-ai-first-software': ['/custom-software-development-services', article('custom-software-development-services-vs-ready-made-solutions'), article('how-when-and-what-custom-software-development-services-to-use'), article('10-factors-for-choosing-a-custom-software-development-companies')],
  'ai-engineering': ['/startup', article('benefits-of-custom-machine-learning-solutions-for-tech-startups')],
  'product-engineering': [article('angularjs-development-services-build-dynamic-web-apps-with-tech-active'), article('angularjs-development-services-transform-your-vision-into-reality'), article('how-to-create-an-sdk-for-your-api-a-step-by-step-guide')],
  'data-engineering': [article('supercharge-your-data-strategy-the-benefits-of-outsourcing-data-engineers')],
  'devops-cloud-engineering': ['/cloud-development-devops'],
  'qa-engineering': ['/quality-assurance-as-a-service'],
  'remote-teams': [
    '/talent-on-demand',
    ...['a-guide-to-hiring-top-remote-developers-across-the-globe', 'tech-active-guide-nurturing-connectivity-with-remote-team-building', 'captive-setup-vs-outsourcing-strategic-decision-making-in-2024',
      'why-remote-software-development-teams-are-the-future', 'unveiling-the-best-places-to-hire-front-end-developers-in-india', 'how-to-hire-a-dedicated-software-development-team-in-2024',
      'how-to-build-your-dedicated-software-development-team', 'maximizing-efficiency-offshore-developers-vs-in-house-teams'].map(article),
  ],
  'industry-fintech': ['/fintech'],
  'industry-healthcare': ['/digital-health'],
  'industry-recruitment': [article('rokkun-s-advanced-ai-chatbots-a-game-changer-for-recruitment-agencies')],
  industries: ['/smart-cities', article('revolutionizing-urban-parking-smart-city-projects')],
  'our-story': ['/about', article('rokkun-sets-up-dallas-office-and-appoints-rakesh-nair')],
  'how-we-work': ['/approach'],
  'white-papers': ['/insights'],
  contact: ['/contacts'],
  privacy: ['/privacypolicy'],
  terms: ['/termsandconditions'],
  'case-studies': ['/work', '/work/*'],
  careers: ['/careers/*'],
};
