/* modernise-existing-systems: the mobile layout. Section order is the page order. */
import Top from './mobile/Top';
import Signs from './mobile/Signs';
import Ready from './mobile/Ready';
import Offer from './sections/Offer';
import Paper from './sections/Paper';
import Run from './mobile/Run';
import Scope from './mobile/Scope';
import Ai from './mobile/Ai';
import Proof from './mobile/Proof';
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
      <Signs />
      <Ready />
      <Offer v="m" />
      <Scope />
      <Ai />
      <Run />
      <Proof />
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
