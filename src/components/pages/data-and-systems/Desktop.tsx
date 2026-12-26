/* data-and-systems: the desktop layout. Section order is the page order. Files in sections/ are shared with the phone layout. */
import Hdr from './desktop/Hdr';
import Menu from './desktop/Menu';
import Top from './desktop/Top';
import Pnav from './desktop/Pnav';
import Signs from './desktop/Signs';
import MoveSection from '@/components/shared/MoveSection';
import { movePlace } from '@/content/pages/data-and-systems';
import Ready from './desktop/Ready';
import Run from './desktop/Run';
import Offer from './sections/Offer';
import Scope from './desktop/Scope';
import Paper from './sections/Paper';
import Rokkun from './desktop/Rokkun';
import Faq from './Faq';
import Contact from './desktop/Contact';

export function DesktopPart0() {
  return (
    <>
      <Hdr />
      <Menu />
      <main id="main">
        <Top />
        <Pnav />
        <Signs />
        <MoveSection place={movePlace} />
        <Ready />
        <Offer v="d" />
        <Scope />
        <Run />
        <Paper v="d" />
        <Rokkun />
        <Faq />
        <Contact />
      </main>
    </>
  );
}

export const parts = [DesktopPart0];
