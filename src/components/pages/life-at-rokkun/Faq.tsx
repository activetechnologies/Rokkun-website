/* The questions of this page. How they look and open: components/shared/Faq.tsx. Words: src/content/pages/life-at-rokkun.ts. */
import { content, questions } from '@/content/pages/life-at-rokkun';
import Shared from '@/components/shared/Faq';

const f = content.sections.faq;

export default function Faq() {
  return <Shared eyebrow={f.questionsCandidatesAsk} title={f.beforeYouApply} ask={{ label: f.stillHaveAQuestion, to: 'careers' }} items={questions} />;
}
