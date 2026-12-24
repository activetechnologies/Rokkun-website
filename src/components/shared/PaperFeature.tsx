/**
 * Studio theme: the white paper that belongs to a page, as its own section before Why Rokkun (docs/STYLE.md, "White paper"). One wide panel,
 * the whole of it a link: words left, the homepage's Insights picture right. A paper names its pages in src/content/pages/white-papers.ts.
 * Styles: assets/ds/st-paper.css.
 */
import PaperArt from './PaperArt';
import { content, issuedText, papers } from '@/content/pages/white-papers';
import { href } from '@/lib/href';

const c = content.sections.stand;

/* the homepage's picture for this paper: each bar lower than the last, the outcome in yellow */
const BARS = [44, 76, 110, 144, 178, 214];
function Bars() {
  return (
    <svg viewBox="0 0 360 280" preserveAspectRatio="none">
      <defs>
        <linearGradient id="stp-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1D4CD0" /><stop offset="1" stopColor="#7FA9FF" /></linearGradient>
      </defs>
      {BARS.map((y, i) => (
        <rect key={y} style={{ '--i': i } as React.CSSProperties} x={i * 60} y={y} width="60.5" height={280 - y} fill={i === 5 ? '#FFD27A' : 'url(#stp-g)'} opacity={i === 5 ? 1 : 1 - i * 0.13} />
      ))}
    </svg>
  );
}

export default function PaperFeature({ page }: { page: string }) {
  const p = papers.find((x) => x.pages.includes(page));
  if (!p) throw new Error(`No white paper names the page ${page} in its "pages"`);
  return (
    <a className="stp" href={href('white-papers', p.id)}>
      <span className="stp-t">
        <span className="stp-k">{c.kind}</span>
        <b>{p.title}</b>
        <span className="stp-s">{p.summary}</span>
        <small>{p.readers} · {issuedText(p)}</small>
        <span className="stp-l"><span>{c.openLatest}</span> <i aria-hidden="true">→</i></span>
      </span>
      <span className="stp-a" aria-hidden="true">{p.id === 'cost-per-outcome' ? <Bars /> : <PaperArt id={p.id} />}</span>
    </a>
  );
}
