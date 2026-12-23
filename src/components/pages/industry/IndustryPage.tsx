/* One industry page. Section order is the page order; every industry uses the same sections and its own words.
   Phones and tablets have their own sections (mobile/), except the first screen, the software, Why Rokkun and the closing band. */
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
import MobileProblem from './mobile/Problem';
import MobileUseCases, { CaseDrawer } from './mobile/UseCases';
import MobileControl from './mobile/Control';
import MobileSystems from './mobile/Systems';
import MobileStart from './mobile/Start';
import MobileFounders from './mobile/Founders';
import MobileFaq from './mobile/Faq';
import ChapterBar from '@/components/shared/AboutDock';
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

const Data = ({ id }: { id: IndustryId }) => (
  <script type="application/json" id="hcData" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageData(id)).replace(/</g, '\\u003c') }} />
);
const pattern = <canvas id="hcC" aria-hidden="true" />;

export function DesktopIndustry({ id }: { id: IndustryId }) {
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
        <Closing {...c.closing} pattern={pattern} />
      </main>
      <Data id={id} />
    </>
  );
}

const chapters = Object.entries(shared.phone.chapters).map(([id, label]) => ({ id, label }));

export function MobileIndustry({ id }: { id: IndustryId }) {
  const c = industryContent[id];
  const g = industryGraphics[id];
  return (
    <>
      <main id="main" className="im">
        <Hero name={c.name} {...c.hero} />
        <MobileProblem c={c.problem} icons={g.problem} />
        <MobileUseCases c={c.useCases} />
        <Software c={c.software} />
        <MobileControl c={c.control} />
        <MobileSystems c={c.systems} data={c.data} icons={g.systems} />
        <MobileStart c={c.start} />
        <MobileFounders c={c.founders} />
        <Why {...c.why} />
        <MobileFaq c={c.faq} />
        <Closing {...c.closing} pattern={pattern} />
      </main>
      <CaseDrawer c={c.useCases} drawings={g.drawings} />
      <ChapterBar chapters={chapters} />
      <Data id={id} />
    </>
  );
}
