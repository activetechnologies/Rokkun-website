/* our-story: the desktop layout. Section order is the page order. */
import Top from './single/Top';
import Numbers from './single/Numbers';
import Why from './single/Why';
import Story from './single/Story';
import People from './single/People';
import Believe from './single/Believe';
import Clients from './single/Clients';
import Trust from './single/Trust';
import Faq from './single/Faq';
import Contact from './single/Contact';

export function DesktopPart0() {
  return (
    <>
      <main id="main" className="os">
      <Top />
      <Numbers />
      <Why />
      <Story />
      <People />
      <Believe />
      <Clients />
      <Trust />
      <Faq />
      <Contact />
    </main>
    </>
  );
}

export const parts = [DesktopPart0];
