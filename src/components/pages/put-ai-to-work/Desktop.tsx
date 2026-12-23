/* put-ai-to-work: the desktop layout. Section order is the page order. */
import Hdr from './desktop/Hdr';
import Menu from './desktop/Menu';
import Top from './desktop/Top';
import Pnav from './desktop/Pnav';
import Gap from './desktop/Gap';
import Flow from './desktop/Flow';
import Stack from './desktop/Stack';
import Loop from './desktop/Loop';
import Score from './desktop/Score';
import Decide from './desktop/Decide';
import Build from './desktop/Build';
import Proof from './desktop/Proof';
import Rokkun from './desktop/Rokkun';
import Faq from './desktop/Faq';
import Contact from './desktop/Contact';

export function DesktopPart0() {
  return (
    <>
      <Hdr />
      <Menu />
      <Top />
      <Pnav />
      <Gap />
      <Flow />
      <Stack />
      <Loop />
      <Score />
      <Decide />
      <Build />
      <Proof />
      <Rokkun />
      <Faq />
      <Contact />
    </>
  );
}

export const parts = [DesktopPart0];
