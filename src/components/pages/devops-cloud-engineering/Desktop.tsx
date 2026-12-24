/* devops-cloud-engineering: the desktop layout. Section order is the page order. */
import Top from './desktop/Top';
import Pnav from './desktop/Pnav';
import Problem from './desktop/Problem';
import Offer from './sections/Offer';
import Build from './desktop/Build';
import Bill from './desktop/Bill';
import Tech from './desktop/Tech';
import Feature from './desktop/Feature';
import Cases from './desktop/Cases';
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
        <Bill />
        <Tech />
        <Feature />
        <Cases />
        <Rokkun />
        <Faq />
        <Contact />
      </main>
    </>
  );
}

export const parts = [DesktopPart0];
