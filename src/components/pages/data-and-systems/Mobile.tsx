/* data-and-systems: the phone and tablet layout. Section order is the page order. Sections in sections/ are shared with the desktop layout. */
import Top from './mobile/Top';
import Signs from './sections/Signs';
import Ready from './sections/Ready';
import Move from './sections/Move';
import Run from './sections/Run';
import Offer from './sections/Offer';
import Ai from './sections/Ai';
import Scope from './sections/Scope';
import Onicx from './sections/Onicx';
import Paper from './sections/Paper';
import Rokkun from './mobile/Rokkun';
import Faq from './mobile/Faq';
import Contact from './mobile/Contact';
import Dk from './mobile/Dk';
import Sh from './mobile/Sh';

export function MobilePart0() {
  return (
    <>
      <main className="m" id="m">
        <Top />
        <Signs v="m" />
        <Ready v="m" />
        <Move v="m" />
        <Run v="m" />
        <Offer v="m" />
        <Ai v="m" />
        <Scope v="m" />
        <Onicx v="m" />
        <Paper v="m" />
        <Rokkun />
        <Faq />
        <Contact />
      </main>
      <Dk />
      <Sh />
    </>
  );
}

export const parts = [MobilePart0];
