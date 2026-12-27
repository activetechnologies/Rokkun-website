/* One industry page. Section order is the page order; every industry uses the same sections and its own words.
   Phones and tablets have their own sections (mobile/), except the first screen, the software, Why Rokkun and the closing band. */
import { industryContent } from '@/content/industries';
import { shared } from '@/content/industries/shared';
import type { IndustryId } from '@/content/site/industries';
import { industryGraphics } from '@/components/graphics/industries';
import { href } from '@/lib/href';
import { Closing, Hero } from './HeroAndClosing';
import Problem from './Problem';
import UseCases, { CasePop } from './UseCases';
import Software from './Software';
import Control from './Control';
import Systems from './Systems';
import Start from './Start';
import Founders from './Founders';
import Why from './Why';
import Faq from './Faq';
import MobileProblem from './mobile/Problem';
import MobileControl from './mobile/Control';
import MobileSystems from './mobile/Systems';
import MobileStart from './mobile/Start';
import MobileFounders from './mobile/Founders';
import ChapterBar from '@/components/shared/AboutDock';

/** Words that the page's scripts draw: the bento boxes. `ask` is where their link leads: phones have no closing section to jump to. */
function pageData(id: IndustryId, ask: string) {
  const { software } = industryContent[id];
  return {
    bento: { items: software.items, ask: { href: ask, label: shared.software.ask } },
  };
}

const Data = ({ id, ask }: { id: IndustryId; ask: string }) => (
  <script type="application/json" id="hcData" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageData(id, ask)).replace(/</g, '\\u003c') }} />
);

export function DesktopIndustry({ id }: { id: IndustryId }) {
  const c = industryContent[id];
  const g = industryGraphics[id];
  return (
    <>
      <main id="main">
        <Hero name={c.name} {...c.hero} />
        <Problem c={c.problem} />
        <UseCases c={c.useCases} ask="#contact" />
        <Software c={c.software} />
        <Control c={c.control} />
        <Systems c={c.systems} data={c.data} icons={g.systems} />
        <Start c={c.start} />
        {c.founders && <Founders c={c.founders} />}
        <Why {...c.why} />
        <Faq c={c.faq} />
        <Closing {...c.closing} />
      </main>
      <CasePop c={c.useCases} drawings={g.drawings} ask="#contact" />
      <Data id={id} ask="#contact" />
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
        <MobileProblem c={c.problem} />
        <UseCases c={c.useCases} ask={href('contact')} />
        <Software c={c.software} />
        <MobileControl c={c.control} />
        <MobileSystems c={c.systems} data={c.data} icons={g.systems} />
        <MobileStart c={c.start} />
        {c.founders && <MobileFounders c={c.founders} />}
        <Why {...c.why} />
        <Faq c={c.faq} />
        <Closing {...c.closing} />
      </main>
      <CasePop c={c.useCases} drawings={g.drawings} ask={href('contact')} />
      <ChapterBar chapters={chapters.filter((x) => x.id !== 'founders' || c.founders)} />
      <Data id={id} ask={href('contact')} />
    </>
  );
}
