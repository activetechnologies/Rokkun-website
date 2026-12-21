/* build-ai-first-software: the single layout. Section order is the page order. */
import Hdr from './single/Hdr';
import Menu from './single/Menu';
import Top from './single/Top';
import Pnav from './single/Pnav';
import Signs from './single/Signs';
import Ready from './single/Ready';
import Offer from './single/Offer';
import Run from './single/Run';
import Scope from './single/Scope';
import Ai from './single/Ai';
import Proof from './single/Proof';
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
      <Signs />
      <Ready />
      <Offer />
      <Run />
      <Scope />
      <Ai />
      <Proof />
      <Rokkun />
      <Faq />
      <Contact />
    </>
  );
}

export const parts = [SinglePart0];
