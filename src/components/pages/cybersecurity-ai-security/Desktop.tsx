/* cybersecurity-ai-security: the desktop layout. Section order is the page order. */
import Top from './desktop/Top';
import Pnav from './desktop/Pnav';
import Problem from './desktop/Problem';
import Offer from './sections/Offer';
import Attack from './desktop/Attack';
import Exposure from './desktop/Exposure';
import Redteam from './desktop/Redteam';
import Trust from './desktop/Trust';
import Tech from './desktop/Tech';
import Feature from './desktop/Feature';
import Cases from './desktop/Cases';
import Paper from './sections/Paper';
import Rokkun from './desktop/Rokkun';
import Faq from './desktop/Faq';
import Contact from './desktop/Contact';

export function DesktopPart0() {
  return (
    <>
      <main id="main">
        <Top />
        <Pnav />
        <Problem />
        <Offer v="d" />
        <Attack />
        <Exposure />
        <Redteam />
        <Trust />
        <Tech />
        <Feature />
        <Cases />
        <Paper v="d" />
        <Rokkun />
        <Faq />
        <Contact />
      </main>
    </>
  );
}

export const parts = [DesktopPart0];
