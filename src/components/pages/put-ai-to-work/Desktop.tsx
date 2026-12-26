/* put-ai-to-work: the desktop layout. Section order is the page order. Files in sections/ are shared with the phone layout. */
import Hdr from './desktop/Hdr';
import Menu from './desktop/Menu';
import Top from './desktop/Top';
import Pnav from './desktop/Pnav';
import Gap from './desktop/Gap';
import MoveSection from '@/components/shared/MoveSection';
import { movePlace } from '@/content/pages/put-ai-to-work';
import Flow from './desktop/Flow';
import Stack from './desktop/Stack';
import Loop from './desktop/Loop';
import Score from './desktop/Score';
import Offer from './sections/Offer';
import Paper from './sections/Paper';
import Proof from './desktop/Proof';
import Rokkun from './desktop/Rokkun';
import Faq from './Faq';
import Contact from './desktop/Contact';

export function DesktopPart0() {
  return (
    <>
      <Hdr />
      <Menu />
      <main id="main">
        <Top />
        <Pnav />
        <Gap />
        <MoveSection place={movePlace} />
        <Offer v="d" />
        <Flow />
        <Stack />
        <Loop />
        <Score />
        <Proof />
        <Paper v="d" />
        <Rokkun />
        <Faq wide />
        <Contact />
      </main>
    </>
  );
}

export const parts = [DesktopPart0];
