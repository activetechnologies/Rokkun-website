/* product-engineering: the desktop layout. Section order is the page order. */
import Top from './desktop/Top';
import Pnav from './desktop/Pnav';
import Problem from './desktop/Problem';
import Offer from './sections/Offer';
import Build from './desktop/Build';
import Design from './desktop/Design';
import Reeng from './desktop/Reeng';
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
        <Build />
        <Design />
        <Reeng />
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
