/* trust-and-security: the phone and tablet layout. Section order is the page order; the hero, FAQ and closing block are shared with desktop. */
import AboutDock from '@/components/shared/AboutDock';
import { content } from '@/content/pages/trust-and-security';
import Top from './single/Top';
import Data, { StopDrawer } from './mobile/Data';
import Certs, { StandardDrawer } from './mobile/Certs';
import Answers from './mobile/Answers';
import Review from './mobile/Review';
import Faq from './single/Faq';
import Contact from './single/Contact';

const c = content.sections;

const chapters = [
  { id: 'data', label: c.data.followYourData },
  { id: 'certs', label: c.certs.certificationsAndCompliance },
  { id: 'answers', label: c.answers.securityQuestionnaire },
  { id: 'review', label: c.review.securityPack },
  { id: 'faq', label: c.faq.questionsBuyersAsk },
];

export function MobilePart0() {
  return (
    <>
      <main id="main" className="abm">
        <Top />
        <Data />
        <Certs />
        <Answers />
        <Review />
        <Faq />
        <Contact />
      </main>
      <StopDrawer />
      <StandardDrawer />
      <AboutDock chapters={chapters} />
    </>
  );
}

export const parts = [MobilePart0];
