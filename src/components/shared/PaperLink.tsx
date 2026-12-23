/* The white paper that belongs to a page: one row at the end of its questions, on every layout. A paper names its pages in src/content/pages/white-papers.ts. Styles: assets/ds/rk-std.css, "related white paper". */
import PaperArt from './PaperArt';
import { content, issuedText, papers } from '@/content/pages/white-papers';
import { href } from '@/lib/href';

const c = content.sections.stand;

export default function PaperLink({ page }: { page: string }) {
  const p = papers.find((x) => x.pages.includes(page));
  if (!p) throw new Error(`No white paper names the page ${page} in its "pages"`);
  return (
    <a className="rk-pl rk-hv" href={href('white-papers', p.id)}>
      <span className={`rk-pl-a ${p.tone}`} aria-hidden="true"><PaperArt id={p.id} /></span>
      <span className="rk-pl-t">
        <small>{c.kind} · {issuedText(p)}</small>
        <b>{p.title}</b>
        <span>{p.line}</span>
      </span>
      <span className="rk-pl-go"><span>{c.openLatest}</span> <i aria-hidden="true">→</i></span>
    </a>
  );
}
