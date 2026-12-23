/* life-at-rokkun: the phone and tablet layout. Section order is the page order; the hero, the care panels, FAQ and closing block are shared with desktop. */
import AboutDock from '@/components/shared/AboutDock';
import { aboutPhone } from '@/content/site/about-phone';
import { content } from '@/content/pages/life-at-rokkun';
import Top from './single/Top';
import Studio from './single/Studio';
import Habits from './mobile/Habits';
import Week from './mobile/Week';
import Grow from './mobile/Grow';
import Moments, { PhotoViewer } from './mobile/Moments';
import Care from './single/Care';
import Faq from './single/Faq';
import Contact from './single/Contact';

const c = content.sections;

const chapters = [
  { id: 'studio', label: c.studio.theStudio },
  { id: 'habits', label: c.habits.howWeWorkTogether },
  { id: 'week', label: c.week.aWeekHere },
  { id: 'grow', label: c.grow.learningAndGrowth },
  { id: 'moments', label: c.moments.outsideTheSprint },
  { id: 'care', label: c.care.whatWeLookAfter },
  { id: 'faq', label: c.faq.questionsCandidatesAsk },
];

export function MobilePart0() {
  return (
    <>
      <main id="main" className="abm">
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
      <PhotoViewer />
      <AboutDock chapters={chapters} action={{ href: '/careers', label: aboutPhone.seeOpenRoles }} />
    </>
  );
}

export const parts = [MobilePart0];
