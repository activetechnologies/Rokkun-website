/* run-and-scale: the mobile layout. Section order is the page order. Files in sections/ are shared by both layouts. */
import Top from './mobile/Top';
import Gap from './mobile/Gap';
import Layer from './mobile/Layer';
import Offer from './sections/Offer';
import Portfolio from './mobile/Portfolio';
import Trace from './mobile/Trace';
import Run from './mobile/Run';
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
      <Gap />
      <Layer />
      <Offer v="m" />
      <Portfolio />
      <Trace />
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
