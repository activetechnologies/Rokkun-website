/* cybersecurity-ai-security: the mobile layout. Section order is the page order. */
import Top from './mobile/Top';
import Problem from './mobile/Problem';
import Offer from './mobile/Offer';
import Attack from './mobile/Attack';
import Exposure from './mobile/Exposure';
import Redteam from './mobile/Redteam';
import Trust from './mobile/Trust';
import Tech from './mobile/Tech';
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
      <Offer />
      <Attack />
      <Exposure />
      <Redteam />
      <Trust />
      <Tech />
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
