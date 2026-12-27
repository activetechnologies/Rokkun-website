/* cybersecurity-ai-security: the desktop layout. Section order is the page order. */
import Top from './desktop/Top';
import Pnav from './desktop/Pnav';
import Problem from './desktop/Problem';
import Offer from './sections/Offer';
import Attack from './desktop/Attack';
import Redteam from './desktop/Redteam';
import Feature from './desktop/Feature';
import Cases from './desktop/Cases';
import Paper from './sections/Paper';
import Proof from './sections/Proof';
import Rokkun from './desktop/Rokkun';
import Faq from './Faq';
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
        <Redteam />
        <Proof v="d" />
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
