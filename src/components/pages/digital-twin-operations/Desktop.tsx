/* digital-twin-operations: the desktop layout. Section order is the page order. */
import Top from './desktop/Top';
import Pnav from './desktop/Pnav';
import Signs from './desktop/Signs';
import What from './desktop/What';
import See from './desktop/See';
import Act from './desktop/Act';
import Offer from './sections/Offer';
import Hood from './desktop/Hood';
import Run from './desktop/Run';
import Rokkun from './desktop/Rokkun';
import Faq from './desktop/Faq';
import Contact from './desktop/Contact';

export function DesktopPart0() {
  return (
    <>
      <main id="main">
        <Top />
        <Pnav />
        <Signs />
        <What />
        <See />
        <Act />
        <Offer v="d" />
        <Hood />
        <Run />
        <Rokkun />
        <Faq />
        <Contact />
      </main>
    </>
  );
}

export const parts = [DesktopPart0];
