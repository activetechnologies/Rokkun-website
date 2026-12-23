/** Structured data (schema.org) for search engines and AI assistants: Organization on every page, WebSite on the homepage, WebPage and breadcrumbs on inner pages. */
import type { RouteDef } from '@/config/routes';
import { routeById } from '@/config/routes';
import { company, facts } from '@/content/site/company';
import { SITE_URL } from '@/lib/env';

export function organization(contactPage = false) {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: company.name,
    legalName: company.legalName,
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.svg`,
    telephone: company.phone,
    description: company.description,
    ...(facts.foundedYear.open ? {} : { foundingDate: String(facts.foundedYear.value) }),
    address: { '@type': 'PostalAddress', addressLocality: company.city, addressCountry: company.country },
    sameAs: [company.linkedin],
  };
}

export default function JsonLd({ route, title, description }: { route: RouteDef; title: string; description: string }) {
  const url = SITE_URL + route.path;
  const graph: object[] = [organization(route.id === 'contact')];
  if (route.id === 'home') {
    graph.push({ '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: company.name, publisher: { '@id': `${SITE_URL}/#organization` } });
  }
  graph.push({ '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, isPartOf: { '@id': `${SITE_URL}/#website` }, about: { '@id': `${SITE_URL}/#organization` } });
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
