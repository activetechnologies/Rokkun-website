/* The questions of this page. How they look and open: components/shared/Faq.tsx. Words: src/content/pages/our-story.ts. */
import { content, questions } from '@/content/pages/our-story';
import Shared from '@/components/shared/Faq';

const f = content.sections.faq;

export default function Faq() {
  return <Shared eyebrow={f.questionsAboutRokkun} title={f.beforeWeMeet} ask={{ label: f.stillHaveAQuestion, to: 'contact' }} items={questions} />;
}
