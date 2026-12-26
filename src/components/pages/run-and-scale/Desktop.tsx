/* run-and-scale: the desktop layout. Section order is the page order. Files in sections/ are shared by both layouts. */
import Hdr from './desktop/Hdr';
import Menu from './desktop/Menu';
import Top from './desktop/Top';
import Pnav from './desktop/Pnav';
import Gap from './desktop/Gap';
import MoveSection from '@/components/shared/MoveSection';
import { movePlace } from '@/content/pages/run-and-scale';
import Layer from './desktop/Layer';
import Offer from './sections/Offer';
import Portfolio from './desktop/Portfolio';
import Trace from './desktop/Trace';
import Run from './desktop/Run';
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
        <Gap />
        <MoveSection place={movePlace} />
        <Layer />
        <Offer v="d" />
        <Portfolio />
        <Trace />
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
