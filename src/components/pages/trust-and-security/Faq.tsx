/* The questions of this page. How they look and open: components/shared/Faq.tsx. Words: src/content/pages/trust-and-security.ts. */
import { content, questions } from '@/content/pages/trust-and-security';
import Shared from '@/components/shared/Faq';

const f = content.sections.faq;

export default function Faq() {
  return <Shared eyebrow={f.questionsBuyersAsk} title={f.beforeYouShareYour} ask={{ label: f.stillHaveAQuestion, to: 'contact' }} items={questions} />;
}
