/* The questions of this page. How they look and open: components/shared/Faq.tsx. Words: src/content/pages/careers.ts. */
import { content, questions } from '@/content/pages/careers';
import Shared from '@/components/shared/Faq';

const f = content.sections.faq;

export default function Faq() {
  return <Shared eyebrow={f.questionsCandidatesAsk} title={f.beforeYouApply} ask={{ label: f.stillHaveAQuestion, to: 'contact' }} items={questions} />;
}
