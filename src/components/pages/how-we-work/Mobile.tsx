/* how-we-work: the mobile layout. Section order is the page order. */
import Top from './mobile/Top';
import Problem from './mobile/Problem';
import Move from './mobile/Move';
import Ways from './mobile/Ways';
import Rhythm from './mobile/Rhythm';
import People from './mobile/People';
import Checks from './mobile/Checks';
import Own from './mobile/Own';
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
      <Problem />
      <Move />
      <Ways />
      <Rhythm />
      <People />
      <Checks />
      <Own />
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
