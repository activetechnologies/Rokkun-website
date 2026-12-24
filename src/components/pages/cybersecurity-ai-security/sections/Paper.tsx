/* cybersecurity-ai-security · the page's white paper. Words live in src/content/pages/white-papers.ts. */
import PaperFeature from '@/components/shared/PaperFeature';
import type { Layout } from '@/components/shared/StudioSection';

export default function Paper({ v }: { v: Layout }) {
  const paper = <PaperFeature page="cybersecurity-ai-security" />;
  if (v === 'm') return <section className="s wh" id="paper"><div className="w">{paper}</div></section>;
  return <section className="sec" id="paper"><span className="sep" aria-hidden="true" /><div className="wrap" data-rv="">{paper}</div></section>;
}
