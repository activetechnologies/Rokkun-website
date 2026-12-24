/* data-and-systems: the phone and tablet layout. Section order is the page order. Files in sections/ are shared with the desktop layout. */
import Top from './mobile/Top';
import Ready from './mobile/Ready';
import Run from './mobile/Run';
import Offer from './sections/Offer';
import Ai from './mobile/Ai';
import Scope from './mobile/Scope';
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
        <Ready />
        <Offer v="m" />
        <Ai />
        <Scope />
        <Run />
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
