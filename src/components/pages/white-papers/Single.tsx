/* white-papers: the single layout. Section order is the page order. */
import Stand from './single/Stand';
import Papers from './single/Papers';
import Contact from './single/Contact';

export const parts = [() => <main id="main"><Stand /><Contact /><Papers /></main>];
