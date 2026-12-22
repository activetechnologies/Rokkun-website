/* contact: the single layout. Section order is the page order. */
import Hero from './single/Hero';
import After from './single/After';
import Offices from './single/Offices';
import Call from './single/Call';

export function SinglePart0() {
  return (
    <main id="main">
      <Hero />
      <After />
      <Offices />
      <Call />
    </main>
  );
}

export const parts = [SinglePart0];
