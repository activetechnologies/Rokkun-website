/* how-we-work: the desktop layout. Section order is the page order. */
import Top from './desktop/Top';
import Pnav from './desktop/Pnav';
import Problem from './desktop/Problem';
import Move from './desktop/Move';
import Ways from './desktop/Ways';
import Rhythm from './desktop/Rhythm';
import People from './desktop/People';
import Checks from './desktop/Checks';
import Own from './desktop/Own';
import Rokkun from './desktop/Rokkun';
import Faq from './desktop/Faq';
import Contact from './desktop/Contact';

export function DesktopPart0() {
  return (
    <>
      <main id="main">
        <Top />
        <Pnav />
        <Problem />
        <Move />
        <Ways />
        <Rhythm />
        <People />
        <Checks />
        <Own />
        <Rokkun />
        <Faq />
        <Contact />
      </main>
    </>
  );
}

export const parts = [DesktopPart0];
