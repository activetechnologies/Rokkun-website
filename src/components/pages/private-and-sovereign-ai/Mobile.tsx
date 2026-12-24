/* private-and-sovereign-ai: the mobile layout. Section order is the page order. */
import Top from './mobile/Top';
import Value from './mobile/Value';
import Levels from './mobile/Levels';
import Journey from './mobile/Journey';
import Offer from './sections/Offer';
import Lyzr from './mobile/Lyzr';
import Cases from './mobile/Cases';
import Rokkun from './mobile/Rokkun';
import Faq from './mobile/Faq';
import Contact from './mobile/Contact';
import Dk from './mobile/Dk';
import Sh from './mobile/Sh';

export function MobilePart0() {
  return (
    <>
      <main className="m" id="m">
      <Top />
      <Value />
      <Levels />
      <Journey />
      <Offer v="m" />
      <Lyzr />
      <Cases />
      <Rokkun />
      <Faq />
      <Contact />
    </main>
      <Dk />
      <Sh />
    </>
  );
}

export const parts = [MobilePart0];
