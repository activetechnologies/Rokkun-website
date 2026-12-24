/* data-and-systems: the desktop layout. Section order is the page order. Sections in sections/ are shared with the phone layout. */
import Hdr from './desktop/Hdr';
import Menu from './desktop/Menu';
import Top from './desktop/Top';
import Pnav from './desktop/Pnav';
import Signs from './sections/Signs';
import Ready from './sections/Ready';
import Move from './sections/Move';
import Run from './sections/Run';
import Offer from './sections/Offer';
import Ai from './sections/Ai';
import Scope from './sections/Scope';
import Onicx from './sections/Onicx';
import Paper from './sections/Paper';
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
      <Signs v="d" />
      <Ready v="d" />
      <Move v="d" />
      <Run v="d" />
      <Offer v="d" />
      <Ai v="d" />
      <Scope v="d" />
      <Onicx v="d" />
      <Paper v="d" />
      <Rokkun />
      <Faq />
      <Contact />
    </>
  );
}

export const parts = [DesktopPart0];
