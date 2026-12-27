/** The small marker of a page in the drawer "Where to next?": what kind of page a tap opens (Akshay, 27 Dec 2026). */
import { navLinks } from '../content/site/navigation';
import { kinds, sections, type SectionId } from '../content/site/next-page';
import { routeById } from './routes';

export function kindOf(id: string): string {
  if (id.startsWith('guide-')) return kinds.guide;
  if (id.startsWith('case-') && id !== 'case-studies') return kinds.story;
  if (id.startsWith('industry-')) return kinds.industry;
  const own = (Object.keys(sections) as SectionId[]).find((s) => navLinks[s].some((l) => l.route === id));
  if (own === 'stages') return kinds.step.replace('{n}', String(navLinks.stages.findIndex((l) => l.route === id) + 1));
  if (own === 'sov') return kinds.enterprise; // a section of one page: its name is the page's own
  if (own) return sections[own].name;
  if (id === 'contact') return kinds.contact;
  return { insights: kinds.insights, industries: kinds.industry, about: kinds.about }[routeById(id).group as string] ?? kinds.enterprise;
}
