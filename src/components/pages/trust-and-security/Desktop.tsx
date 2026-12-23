/* trust-and-security: the desktop layout. Section order is the page order. */
import Top from './single/Top';
import Data from './single/Data';
import Certs from './single/Certs';
import Answers from './single/Answers';
import Review from './single/Review';
import Faq from './single/Faq';
import Contact from './single/Contact';

export function DesktopPart0() {
  return (
    <>
      <main id="main">
      <Top />
      <Data />
      <Certs />
      <Answers />
      <Review />
      <Faq />
      <Contact />
    </main>
    </>
  );
}

export const parts = [DesktopPart0];
