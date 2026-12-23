/* run-and-scale: the desktop layout. Section order is the page order. */
import Hdr from './desktop/Hdr';
import Menu from './desktop/Menu';
import Top from './desktop/Top';
import Pnav from './desktop/Pnav';
import Gap from './desktop/Gap';
import Layer from './desktop/Layer';
import Build from './desktop/Build';
import Portfolio from './desktop/Portfolio';
import Trace from './desktop/Trace';
import Run from './desktop/Run';
import Rokkun from './desktop/Rokkun';
import Faq from './desktop/Faq';
import Contact from './desktop/Contact';

export function DesktopPart0() {
  return (
    <>
      <Hdr />
      <Menu />
      <Top />
      <Pnav />
      <Gap />
      <Layer />
      <Build />
      <Portfolio />
      <Trace />
      <Run />
      <Rokkun />
      <Faq />
      <Contact />
    </>
  );
}

export const parts = [DesktopPart0];
