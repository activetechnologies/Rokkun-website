/* contact: the single layout. Section order is the page order. */
import Hero from './single/Hero';
import Offices from './single/Offices';

export function SinglePart0() {
  return (
    <main id="main">
      <Hero />
      <Offices />
    </main>
  );
}

export const parts = [SinglePart0];
