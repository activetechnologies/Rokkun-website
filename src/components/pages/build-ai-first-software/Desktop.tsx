/* build-ai-first-software: the desktop layout. Section order is the page order. */
import Hdr from './desktop/Hdr';
import Menu from './desktop/Menu';
import Top from './desktop/Top';
import Pnav from './desktop/Pnav';
import Signs from './desktop/Signs';
import Ready from './desktop/Ready';
import Offer from './sections/Offer';
import Paper from './sections/Paper';
import Run from './desktop/Run';
import Scope from './desktop/Scope';
import Ai from './desktop/Ai';
import Proof from './desktop/Proof';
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
      <Signs />
      <Ready />
      <Offer v="d" />
      <Scope />
      <Ai />
      <Run />
      <Proof />
      <Paper v="d" />
      <Rokkun />
      <Faq />
      <Contact />
    </>
  );
}

export const parts = [DesktopPart0];
