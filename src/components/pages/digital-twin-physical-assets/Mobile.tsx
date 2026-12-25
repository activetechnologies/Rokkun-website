/* digital-twin-physical-assets: the mobile layout. Section order is the page order. */
import Top from './mobile/Top';
import Signs from './mobile/Signs';
import Twin from './mobile/Twin';
import Value from './mobile/Value';
import Offer from './sections/Offer';
import Beacon from './sections/Beacon';
import Hood from './mobile/Hood';
import Size from './mobile/Size';
import Uses from './mobile/Uses';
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
      <Twin />
      <Value />
      <Offer v="m" />
      <Beacon v="m" />
      <Hood />
      <Size />
      <Uses />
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
