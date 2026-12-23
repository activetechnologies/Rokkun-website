/* our-story: the phone and tablet layout. Section order is the page order; the hero, FAQ and closing block are shared with desktop. */
import AboutDock from '@/components/shared/AboutDock';
import { content } from '@/content/pages/our-story';
import Top from './single/Top';
import Numbers from './mobile/Numbers';
import Why from './mobile/Why';
import Story from './mobile/Story';
import People from './mobile/People';
import Believe from './mobile/Believe';
import Clients from './mobile/Clients';
import Trust from './mobile/Trust';
import Faq from './single/Faq';
import Contact from './single/Contact';

const c = content.sections;

const chapters = [
  { id: 'numbers', label: c.numbers.inNumbers },
  { id: 'why', label: c.why.whyWeExist },
  { id: 'story', label: c.story.howWeGotHere },
  { id: 'people', label: c.people.leadership },
  { id: 'believe', label: c.believe.whatWeBelieve },
  { id: 'clients', label: c.clients.whoWeWorkWith },
  { id: 'trust', label: c.trust.certifiedAndCompliant },
  { id: 'faq', label: c.faq.questionsAboutRokkun },
];

export function MobilePart0() {
  return (
    <>
      <main id="main" className="os abm">
        <Top />
        <Numbers />
        <Why />
        <Story />
        <People />
        <Believe />
        <Clients />
        <Trust />
        <Faq />
        <Contact />
      </main>
      <AboutDock chapters={chapters} />
    </>
  );
}

export const parts = [MobilePart0];
