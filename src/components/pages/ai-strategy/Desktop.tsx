/* ai-strategy: the desktop layout. Section order is the page order. */
import Hdr from './desktop/Hdr';
import Menu from './desktop/Menu';
import Top from './desktop/Top';
import Pnav from './desktop/Pnav';
import Gap from './desktop/Gap';
import MoveSection from '@/components/shared/MoveSection';
import { movePlace } from '@/content/pages/ai-strategy';
import Engagement from './desktop/Engagement';
import Method from './desktop/Method';
import Offer from './desktop/Offer';
import Ways from './desktop/Ways';
import Outcomes from './desktop/Outcomes';
import Paper from './desktop/Paper';
import Rokkun from './desktop/Rokkun';
import Faq from './Faq';
import Contact from './desktop/Contact';
import Modal from './desktop/Modal';

export function DesktopPart0() {
  return (
    <>
      <Hdr />
      <Menu />
      <main id="main">
        <Top />
        <Pnav />
        <Gap />
        <Ways />
        <MoveSection place={{ ...movePlace, link: { ...movePlace.link, to: '#engagement' } }} />
        <Engagement />
        <Method />
        <Offer />
        <Outcomes />
        <Paper />
        <Rokkun />
        <Faq wide />
        <Contact />
      </main>
      <Modal />
    </>
  );
}

export const parts = [DesktopPart0];
