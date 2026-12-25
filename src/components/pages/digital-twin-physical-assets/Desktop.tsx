/* digital-twin-physical-assets: the desktop layout. Section order is the page order. */
import Top from './desktop/Top';
import Pnav from './desktop/Pnav';
import Signs from './desktop/Signs';
import Twin from './desktop/Twin';
import Value from './desktop/Value';
import Offer from './sections/Offer';
import Beacon from './sections/Beacon';
import Hood from './desktop/Hood';
import Size from './desktop/Size';
import Uses from './desktop/Uses';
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
        <Twin />
        <Value />
        <Offer v="d" />
        <Beacon v="d" />
        <Hood />
        <Size />
        <Uses />
        <Run />
        <Rokkun />
        <Faq />
        <Contact />
      </main>
    </>
  );
}

export const parts = [DesktopPart0];
