/* ai-strategy: the mobile layout. Section order is the page order. */
import Top from './mobile/Top';
import Gap from './mobile/Gap';
import Start from './mobile/Start';
import Move from './mobile/Move';
import Engagement from './mobile/Engagement';
import Method from './mobile/Method';
import Offer from './mobile/Offer';
import Outcomes from './mobile/Outcomes';
import Paper from './mobile/Paper';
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
      <Start />
      <Move />
      <Engagement />
      <Method />
      <Offer />
      <Outcomes />
      <Paper />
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
