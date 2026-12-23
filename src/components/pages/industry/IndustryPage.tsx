/* One industry page. Section order is the page order; every industry uses the same sections and its own words. */
import { industryContent } from '@/content/industries';
import { shared } from '@/content/industries/shared';
import type { IndustryId } from '@/content/site/industries';
import { industryGraphics } from '@/components/graphics/industries';
import { Closing, Hero } from './HeroAndClosing';
import Problem from './Problem';
import UseCases from './UseCases';
import Software from './Software';
import Control from './Control';
import Systems from './Systems';
import Start from './Start';
import Founders from './Founders';
import Why from './Why';
import Faq from './Faq';
import { linkHref } from './parts';

/** Words that the page's scripts draw: the bento boxes and the questions. */
function pageData(id: IndustryId) {
  const { software, faq } = industryContent[id];
  return {
    bento: { items: software.items, ask: { href: '#contact', label: shared.software.ask } },
    faq: faq.questions.map((f) => [f.q, f.a]),
    faqLinks: faq.questions.map((f) => (f.link ? [f.link.label, linkHref(f.link)] : null)),
  };
}

export default function IndustryPage({ id }: { id: IndustryId }) {
  const c = industryContent[id];
  const g = industryGraphics[id];
  return (
    <>
      <main id="main">
        <Hero name={c.name} {...c.hero} />
        <Problem c={c.problem} icons={g.problem} />
        <UseCases c={c.useCases} drawings={g.drawings} />
        <Software c={c.software} />
        <Control c={c.control} />
        <Systems c={c.systems} data={c.data} icons={g.systems} />
        <Start c={c.start} />
        <Founders c={c.founders} />
        <Why {...c.why} />
        <Faq c={c.faq} />
        <Closing {...c.closing} pattern={<canvas id="hcC" aria-hidden="true" />} />
      </main>
      <script type="application/json" id="hcData" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageData(id)).replace(/</g, '\\u003c') }} />
    </>
  );
}
