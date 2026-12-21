/* cybersecurity-ai-security: the desktop layout. Section order is the page order. */
import Top from './desktop/Top';
import Pnav from './desktop/Pnav';
import Problem from './desktop/Problem';
import Offer from './desktop/Offer';
import Attack from './desktop/Attack';
import Exposure from './desktop/Exposure';
import Redteam from './desktop/Redteam';
import Trust from './desktop/Trust';
import Tech from './desktop/Tech';
import Feature from './desktop/Feature';
import Cases from './desktop/Cases';
import Rokkun from './desktop/Rokkun';
import Faq from './desktop/Faq';
import Contact from './desktop/Contact';

export function DesktopPart0() {
  return (
    <>
      <Top />
      <Pnav />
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
    </>
  );
}

export const parts = [DesktopPart0];
