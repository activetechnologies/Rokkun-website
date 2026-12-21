/* run-and-scale: the single layout. Section order is the page order. */
import Hdr from './single/Hdr';
import Menu from './single/Menu';
import Top from './single/Top';
import Pnav from './single/Pnav';
import Gap from './single/Gap';
import Layer from './single/Layer';
import Build from './single/Build';
import Trace from './single/Trace';
import Portfolio from './single/Portfolio';
import Run from './single/Run';
import Rokkun from './single/Rokkun';
import Faq from './single/Faq';
import Contact from './single/Contact';

export function SinglePart0() {
  return (
    <>
      <Hdr />
      <Menu />
      <Top />
      <Pnav />
      <Gap />
      <Layer />
      <Build />
      <Trace />
      <Portfolio />
      <Run />
      <Rokkun />
      <Faq />
      <Contact />
    </>
  );
}

export const parts = [SinglePart0];
