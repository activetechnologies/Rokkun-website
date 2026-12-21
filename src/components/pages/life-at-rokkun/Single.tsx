/* life-at-rokkun: the single layout. Section order is the page order. */
import Top from './single/Top';
import Studio from './single/Studio';
import Habits from './single/Habits';
import Week from './single/Week';
import Grow from './single/Grow';
import Moments from './single/Moments';
import Care from './single/Care';
import Faq from './single/Faq';
import Contact from './single/Contact';

export function SinglePart0() {
  return (
    <>
      <main id="main">
      <Top />
      <Studio />
      <Habits />
      <Week />
      <Grow />
      <Moments />
      <Care />
      <Faq />
      <Contact />
    </main>
    </>
  );
}

export const parts = [SinglePart0];
