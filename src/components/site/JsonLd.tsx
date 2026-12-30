/** Structured data (schema.org) for search engines and AI assistants: Organization on every page, WebSite and WebPage on every page; breadcrumbs, services and case studies on the pages they describe. */
import type { RouteDef } from '@/config/routes';
import { routeById } from '@/config/routes';
import { authorOf } from '@/content/guides/authors';
import { offices } from '@/content/pages/contact';
import { company, facts } from '@/content/site/company';
import { SITE_URL } from '@/lib/env';

/** Pages that schema.org has a more exact type for. */
const PAGE_TYPE: Record<string, string> = { 'our-story': 'AboutPage', contact: 'ContactPage', 'case-studies': 'CollectionPage', 'white-papers': 'CollectionPage', industries: 'CollectionPage', guides: 'CollectionPage' };
/** Route groups whose pages each describe one service. */
const SERVICES = new Set(['enterprise', 'twins', 'software', 'startups']);

export function organization() {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: company.name,
    legalName: company.legalName,
    alternateName: company.formerName,
    url: SITE_URL,
    logo: `${SITE_URL}/images/site/logo.png`,
    telephone: company.phone,
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: company.phone, url: SITE_URL + routeById('contact').path },
    description: company.description,
    ...(facts.foundedYear.open ? {} : { foundingDate: String(facts.foundedYear.value) }),
    ...(facts.teamSize.open ? {} : { numberOfEmployees: { '@type': 'QuantitativeValue', minValue: parseInt(facts.teamSize.value, 10) } }),
    address: offices.map((o) => ({ '@type': 'PostalAddress', addressLocality: o.city, addressCountry: o.code })),
    sameAs: [company.linkedin],
  };
}

export default function JsonLd({ route, title, description }: { route: RouteDef; title: string; description: string }) {
  const url = SITE_URL + route.path;
  const org = { '@id': `${SITE_URL}/#organization` };
  const service = SERVICES.has(route.group), story = route.parent === 'case-studies' || route.id.startsWith('guide-');
  const author = authorOf[route.id];
  const graph: object[] = [
    organization(),
    { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: company.name, publisher: org },
    { '@type': PAGE_TYPE[route.id] ?? 'WebPage', '@id': `${url}#webpage`, url, name: title, description, isPartOf: { '@id': `${SITE_URL}/#website` }, about: service ? { '@id': `${url}#service` } : org },
  ];
  if (service) graph.push({ '@type': 'Service', '@id': `${url}#service`, name: route.title, description: route.summary, url, provider: org });
  if (story) graph.push({ '@type': 'Article', '@id': `${url}#article`, headline: route.title, description: route.summary, mainEntityOfPage: { '@id': `${url}#webpage` }, author: author ? { '@type': 'Person', name: author.name, jobTitle: author.role, description: author.about, image: `${SITE_URL}/images/pages/our-story/people/${author.photo}.jpg`, worksFor: org, url: `${SITE_URL}${routeById('our-story').path}#people` } : org, publisher: org });
  if (route.parent) {
    const trail = [route];
    while (trail[0].parent) trail.unshift(routeById(trail[0].parent));
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: trail.map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: r.title, item: SITE_URL + r.path })),
    });
  }
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
