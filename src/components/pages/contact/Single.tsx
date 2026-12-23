/* contact: the single layout. Section order is the page order. */
import Hero from './single/Hero';
import Offices from './single/Offices';
import Others from './single/Others';

export function SinglePart0() {
  return (
    <main id="main">
      <Hero />
      <Offices />
      <Others />
    </main>
  );
}

export const parts = [SinglePart0];
