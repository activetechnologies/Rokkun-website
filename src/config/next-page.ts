/**
 * Where a page leads on phones: the row that rises out of the chapter bar (components/shared/NextPage.tsx, docs/STYLE.md, "Next page").
 * A service page leads to the next page of its section, and at the end of the section to a choice of the other sections.
 * Every other page only leads to the next one of its own kind: guide, case study, industry, About page. The order is the menu's.
 */
import { navLinks } from '../content/site/navigation';
import { overview } from '../content/guides';
import { cases } from '../content/pages/case-studies';
import { audiences, nextPage as w, sections, shortNames, type SectionId } from '../content/site/next-page';
import { routeById } from './routes';

const menu = (...lists: string[]) => lists.flatMap((l) => navLinks[l].map((x) => x.route));
/** Pages that search engines lead to, and the section each one belongs to. */
const LANDING: Record<string, SectionId> = { 'ai-transformation-india': 'stages', 'digital-twin-india': 'twins' };
const names: Record<string, string> = {
  ...Object.fromEntries(overview.items.map((g) => [`guide-${g.slug}`, g.title])),
  ...Object.fromEntries(cases.flatMap((c) => (c.route ? [[c.route, c.industry]] : []))),
  ...shortNames,
};
const kinds: { ids: string[]; label: string }[] = [
  { ids: overview.items.map((g) => `guide-${g.slug}`), label: w.guide },
  { ids: cases.flatMap((c) => (c.route ? [c.route] : [])), label: w.story },
  { ids: ['industries', ...menu('ind')], label: w.industry },
  { ids: menu('co', 'ppl'), label: w.page },
];

export interface NextLink { path: string; label: string; name: string }
export interface NextSection { name: string; line: string; own: boolean; pages: { path: string; name: string }[] }
/** `links`: the pages that follow, nearest first. `ask`: for service pages, the sections under their headings, the reader's own heading first. */
export interface Next { links: NextLink[]; ask: { name: string; sections: NextSection[] }[] | null }

const page = (id: string) => ({ path: routeById(id).path, name: names[id] ?? routeById(id).title });

export function nextOf(id: string): Next | null {
  const own = LANDING[id] ?? (Object.keys(sections) as SectionId[]).find((s) => menu(s).includes(id));
  if (own) {
    const ids = menu(own);
    const label = (i: number) => (own === 'stages' ? w.step.replace('{n}', String(i + 1)) : w.within.replace('{section}', sections[own].name));
    const links = ids.map((x, i) => ({ ...page(x), label: label(i) })).slice(ids.indexOf(id) + 1);
    const ask = audiences.map((a) => ({ name: a.name, sections: a.sections.map((s) => ({ ...sections[s], own: s === own, pages: menu(s).map(page) })) }));
    return { links, ask: audiences[0].sections.includes(own) ? ask : ask.reverse() };
  }
  const kind = kinds.find((k) => k.ids.includes(id));
  const links = kind ? kind.ids.slice(kind.ids.indexOf(id) + 1).map((x) => ({ ...page(x), label: kind.label })) : [];
  return links.length ? { links: links.slice(0, 3), ask: null } : null;
}
