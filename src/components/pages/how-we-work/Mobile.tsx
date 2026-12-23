/* how-we-work: the phone and tablet layout, built for touch (23 Dec 2026). Section order is the page order.
   Each section has its own component; styles in css/pages/how-we-work/13-hw-m.css, behaviour in js/pages/how-we-work/21-hw-m.js. */
import AboutDock from '@/components/shared/AboutDock';
import { content } from '@/content/pages/how-we-work';
import Top from './mobile/Top';
import Habits from './mobile/Habits';
import Move, { StepDrawer } from './mobile/Move';
import Ways, { PricingDrawer } from './mobile/Ways';
import Rhythm from './mobile/Rhythm';
import People from './mobile/People';
import Checks from './mobile/Checks';
import Own from './mobile/Own';
import Rokkun from './mobile/Rokkun';
import Faq from './mobile/Faq';
import Contact from './mobile/Contact';

const c = content.sections;

const chapters = [
  { id: 'problem', label: c.problem.whatWeHoldTo },
  { id: 'move', label: c.move.rokkunMOVE },
  { id: 'ways', label: c.ways.waysToWorkWith },
  { id: 'rhythm', label: c.rhythm.theRhythm },
  { id: 'people', label: c.people.whoYouWorkWith },
  { id: 'checks', label: c.checks.qualityAndSecurity },
  { id: 'own', label: c.own.yourCodeYourIP },
  { id: 'rokkun', label: c.rokkun.whyRokkun },
  { id: 'faq', label: c.faq.questionsLeadersAsk },
];

export function MobilePart0() {
  return (
    <>
      <main id="main" className="abm hm">
        <Top />
        <Habits />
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
      <AboutDock chapters={chapters} />
      <StepDrawer />
      <PricingDrawer />
    </>
  );
}

export const parts = [MobilePart0];
