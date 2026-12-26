/**
 * The page that comes next, for the row that rises out of the chapter bar on phones (components/shared/NextPage.tsx, docs/STYLE.md, "Next page").
 * The order follows the menu, and stays with one kind of reader: a page for enterprises never leads to a page for startups.
 * A second page is named too, for a reader who has just come from the first one.
 */
import { navLinks } from '../content/site/navigation';
import { overview } from '../content/guides';
import { cases } from '../content/pages/case-studies';
import { shortNames } from '../content/site/next-page';
import { routeById } from './routes';

const menu = (...lists: string[]) => lists.flatMap((l) => navLinks[l].map((x) => x.route));
const guides = overview.items.map((g) => `guide-${g.slug}`);
const stories = cases.flatMap((c) => (c.route ? [c.route] : []));

/** Each path is read from left to right, and a page follows the first path that names it. The last service leads to the proof: the case studies. */
const PATHS: string[][] = [
  [...menu('co'), 'case-studies', 'white-papers'],
  [...menu('stages', 'sov', 'twins', 'soft'), 'case-studies', 'our-story'],
  [...menu('eng', 'ways'), 'case-studies', 'our-story'],
  ['life-at-rokkun', 'careers', 'life-at-rokkun', 'our-story'],
  [...stories, 'case-studies', 'ai-strategy'],
  [...guides, 'guides', 'case-studies'],
  // pages that search engines lead to
  ['ai-transformation-india', 'ai-strategy', 'case-studies'],
  ['digital-twin-india', 'digital-twin-physical-assets', 'digital-twin-operations'],
];
/** Someone who reads about one industry does not need the next one: they go on to where a project starts. */
const INDUSTRY = ['ai-strategy', 'case-studies'];
/** A guide by the title on the Guides page, a case study by its industry: its own title would need three lines. */
const names: Record<string, string> = {
  ...Object.fromEntries(overview.items.map((g) => [`guide-${g.slug}`, g.title])),
  ...Object.fromEntries(cases.flatMap((c) => (c.route ? [[c.route, `${c.industry} case study`]] : []))),
  ...shortNames,
};

export interface NextPage { path: string; name: string }

export function nextPages(id: string): NextPage[] {
  const { group } = routeById(id);
  const path = PATHS.find((p) => p.includes(id));
  const ids = group === 'industries' ? INDUSTRY : path ? path.slice(path.indexOf(id) + 1, path.indexOf(id) + 3).filter((x) => x !== id) : [];
  return ids.map((x) => ({ path: routeById(x).path, name: names[x] ?? routeById(x).title }));
}
