/* white-papers: the single layout. Section order is the page order. */
import Stand from './single/Stand';
import Papers from './single/Papers';
import { form } from '@/content/pages/contact';
import Contact from './single/Contact';

export const parts = [() => <main id="main" data-personal={form.details.personal}><Stand /><Contact /><Papers /></main>];
