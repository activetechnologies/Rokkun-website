/* homepage: the single layout. Section order is the page order. */
import Hx from './single/Hx';
import Clients from './single/Clients';
import Who from './single/Who';
import Enterprise from './single/Enterprise';
import Startups from './single/Startups';
import Why from './single/Why';
import Work from './single/Work';
import Insights from './single/Insights';
import Contact from './single/Contact';

export function SinglePart0() {
  return (
    <>
      <main id="main" className="B">
      <Hx />
      <Clients />
      <Who />
      <Enterprise />
      <Startups />
      <Why />
      <Work />
      <Insights />
      <Contact />
    </main>
    </>
  );
}

export const parts = [SinglePart0];
