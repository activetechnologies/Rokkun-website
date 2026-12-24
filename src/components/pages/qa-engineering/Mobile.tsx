/* qa-engineering: the mobile layout. Section order is the page order. */
import Top from './mobile/Top';
import Problem from './mobile/Problem';
import Offer from './sections/Offer';
import Build from './mobile/Build';
import Catch from './mobile/Catch';
import Covlant from './mobile/Covlant';
import Feature from './mobile/Feature';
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
      <Problem />
      <Offer v="m" />
      <Build />
      <Catch />
      <Covlant />
      <Feature />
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
