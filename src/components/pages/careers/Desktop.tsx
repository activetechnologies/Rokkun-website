/* careers: the desktop layout. Section order is the page order. */
import Svg0 from './single/Svg0';
import Top from './single/Top';
import Roles from './single/Roles';
import Join from './single/Join';
import Hire from './single/Hire';
import Grow from './single/Grow';
import Faq from './single/Faq';
import Contact from './single/Contact';
import CrDw from './single/CrDw';

export function DesktopPart0() {
  return (
    <>
      <main id="main">
      <Svg0 />
      <Top />
      <Roles />
      <Join />
      <Hire />
      <Grow />
      <Faq />
      <Contact />
    </main>
      <CrDw />
    </>
  );
}

export const parts = [DesktopPart0];
