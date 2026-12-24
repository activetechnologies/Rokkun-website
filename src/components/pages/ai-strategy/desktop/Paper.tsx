/* ai-strategy · desktop · section "paper": the page's white paper. Words live in src/content/pages/white-papers.ts. */
import PaperFeature from '@/components/shared/PaperFeature';

export default function Paper() {
  return (
    <section className="sec" id="paper">
      <span className="sep" aria-hidden="true" />
      <div className="wrap" data-rv=""><PaperFeature page="ai-strategy" /></div>
    </section>
  );
}
