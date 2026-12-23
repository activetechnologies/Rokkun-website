/* careers: the phone and tablet layout. Section order is the page order; only the roles section has its own markup here,
   the other sections share desktop's and are laid out again in css/pages/careers/02-careers-m.css. */
import AboutDock from '@/components/shared/AboutDock';
import { content } from '@/content/pages/careers';
import Svg0 from './single/Svg0';
import Top from './single/Top';
import Roles, { RoleDrawers } from './mobile/Roles';
import Join from './single/Join';
import Hire from './single/Hire';
import Grow from './single/Grow';
import Faq from './single/Faq';
import Contact from './single/Contact';
import CrDw from './single/CrDw';

const c = content.sections;

const chapters = [
  { id: 'roles', label: c.roles.openRoles },
  { id: 'join', label: c.join.benefits },
  { id: 'hire', label: c.hire.howWeHire },
  { id: 'grow', label: c.grow.yourFirstYear },
  { id: 'faq', label: c.faq.questionsCandidatesAsk },
];

export function MobilePart0() {
  return (
    <>
      <main id="main" className="abm">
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
      <RoleDrawers />
      <AboutDock chapters={chapters} action={{ href: '#roles', label: c.top.seeOpenRoles }} />
    </>
  );
}

export const parts = [MobilePart0];
