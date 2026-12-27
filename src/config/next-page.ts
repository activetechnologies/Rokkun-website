/**
 * Where a page leads on phones: the row that rises out of the chapter bar (components/shared/NextPage.tsx, docs/STYLE.md, "Next page").
 * A service page leads to the next page of its section, and at the end of the section to a choice of the other sections.
 * Every other page only leads to one page: a guide to the guide nearest in topic, a case study to the one nearest in industry and work, an industry to a
 * project from it, an About page to the next one in the menu.
 */
import { navLinks } from '../content/site/navigation';
import { overview } from '../content/guides';
import { offersOf } from '../content/pages/case-offers';
import { cases, type CaseItem } from '../content/pages/case-studies';
import { industries, industryRoute } from '../content/site/industries';
import { audiences, nextPage as w, sections, shortNames, type SectionId } from '../content/site/next-page';
import { routeById } from './routes';

const menu = (...lists: string[]) => lists.flatMap((l) => navLinks[l].map((x) => x.route));
/** Pages that search engines lead to, and the section each one belongs to. */
const LANDING: Record<string, SectionId> = { 'ai-transformation-india': 'stages', 'digital-twin-india': 'twins' };
const names: Record<string, string> = {
  ...Object.fromEntries(overview.items.map((g) => [`guide-${g.slug}`, g.title])),
  ...shortNames,
};
/** The nearest first: what fits the page best by `score`, and among equals what comes next on the overview page, going round at its end. */
const near = <T,>(all: T[], at: T, score: (x: T) => number) => {
  const i = all.indexOf(at);
  return [...all.slice(i + 1), ...all.slice(0, i)].map((x, n) => ({ x, n, s: score(x) })).sort((p, q) => q.s - p.s || p.n - q.n).map((o) => o.x);
};
const guides = overview.items, stories = cases.filter((c) => c.route);
const topicOf = (id: string) => overview.topics.find((t) => t.id === id)!.name;
/** Topics that belong together: a reader of one is close to the other. */
const KIN: Record<string, string> = { twins: 'maintenance', maintenance: 'twins', vision: 'maintenance', agents: 'language', language: 'agents', projects: 'teams', teams: 'projects' };
/** A guide can have several topics, the main one first. */
const topicsOf = (g: { topic: string }) => g.topic.split(' ');
const plain = (title: string) => title.replace(/\.$/, '');
const story = (c: CaseItem, label: string): NextLink => ({ path: routeById(c.route!).path, label, name: plain(c.title) });
const shared = (a: CaseItem, b: CaseItem) => a.sectors.filter((x) => x !== 'other' && b.sectors.includes(x)).length;
const ordered: { ids: string[]; label: string }[] = [
  { ids: ['industries', ...menu('ind')], label: w.industry },
  { ids: menu('co', 'ppl'), label: w.page },
];

/** Insights and industries: the page that has most to do with this one. */
function related(id: string): NextLink[] | null {
  const guide = guides.find((g) => `guide-${g.slug}` === id);
  if (guide) {
    const mine = topicsOf(guide), both = (g: { topic: string }) => topicsOf(g).filter((t) => mine.includes(t));
    return near(guides, guide, (g) => (topicsOf(g)[0] === mine[0] ? 3 : both(g).length ? 2 : KIN[mine[0]] === topicsOf(g)[0] ? 1 : 0)).map((g) => ({ ...page(`guide-${g.slug}`), label: w.guideOn.replace('{topic}', topicOf(both(g)[0] ?? topicsOf(g)[0])) }));
  }
  const own = stories.find((c) => c.route === id);
  if (own) return near(stories, own, (c) => shared(own, c) * 10 + offersOf(c.id).filter((o) => offersOf(own.id).includes(o)).length + (c.kind === own.kind ? 1 : 0)).map((c) => story(c, w.storyIn.replace('{industry}', c.industry)));
  const industry = industries.find((i) => industryRoute(i.id) === id);
  const from = industry ? stories.filter((c) => (c.sectors as string[]).includes(industry.id)) : [];
  return industry && from.length ? from.map((c) => story(c, w.fromIndustry.replace('{industry}', industry.name))) : null;
}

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
  const kind = ordered.find((k) => k.ids.includes(id));
  const links = related(id) ?? (kind ? kind.ids.slice(kind.ids.indexOf(id) + 1).map((x) => ({ ...page(x), label: kind.label })) : []);
  return links.length ? { links, ask: null } : null;
}
