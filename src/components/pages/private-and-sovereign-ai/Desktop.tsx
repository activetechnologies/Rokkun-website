/* private-and-sovereign-ai: the desktop layout. Section order is the page order. */
import Top from './desktop/Top';
import Pnav from './desktop/Pnav';
import Value from './desktop/Value';
import Levels from './desktop/Levels';
import Journey from './desktop/Journey';
import Offer from './sections/Offer';
import Lyzr from './desktop/Lyzr';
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
        <Value />
        <Levels />
        <Journey />
        <Offer v="d" />
        <Lyzr />
        <Cases />
        <Rokkun />
        <Faq />
        <Contact />
      </main>
    </>
  );
}

export const parts = [DesktopPart0];
