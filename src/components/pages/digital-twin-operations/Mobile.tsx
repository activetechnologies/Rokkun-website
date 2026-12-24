/* digital-twin-operations: the mobile layout. Section order is the page order. */
import Top from './mobile/Top';
import Signs from './mobile/Signs';
import What from './mobile/What';
import See from './mobile/See';
import Act from './mobile/Act';
import Offer from './sections/Offer';
import Hood from './mobile/Hood';
import Run from './mobile/Run';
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
      <What />
      <See />
      <Act />
      <Offer v="m" />
      <Hood />
      <Run />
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
