/* put-ai-to-work: the mobile layout. Section order is the page order. Files in sections/ are shared with the desktop layout. */
import Top from './mobile/Top';
import Gap from './mobile/Gap';
import Flow from './mobile/Flow';
import Stack from './mobile/Stack';
import Loop from './mobile/Loop';
import Prove from './mobile/Prove';
import Offer from './sections/Offer';
import Paper from './sections/Paper';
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
      <Gap />
      <Offer v="m" />
      <Flow />
      <Stack />
      <Loop />
      <Prove />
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
