/* The front cover of a paper, drawn in HTML so it is sharp at every size. It follows the PDF: logo, white paper label, title, one picture. */
import type { ReactNode } from 'react';
import RokkunLogoMark from '@/components/graphics/RokkunLogoMark';
import { content, type Paper } from '@/content/pages/white-papers';

const steps = [0, 1, 2, 3, 4];
/** One picture per paper, 240 x 140. Classes: w white face, b blue key element, d dashed line. */
const art: Record<string, ReactNode> = {
  // steps that climb from the old system to the new one
  'pre-ai-to-ai-first': steps.map((i) => <rect key={i} className={i === 4 ? 'b' : 'w'} x={12 + i * 44} y={104 - i * 22} width="40" height={36 + i * 22} />),
  // one window built inside another
  'built-with-ai': (
    <>
      <rect className="w" x="20" y="14" width="150" height="96" rx="4" /><path d="M20 32h150" />
      <rect className="w" x="70" y="40" width="150" height="100" rx="4" /><path d="M70 58h150M86 78h52M86 94h84M86 110h36" />
      <rect className="b" x="130" y="103" width="8" height="14" />
    </>
  ),
  // many ideas arrive, one gets through the gate
  'pilots-to-production': (
    <>
      {[0, 1, 2, 3].flatMap((c) => [0, 1, 2, 3, 4].map((r) => <circle key={`${c}${r}`} className="w" cx={22 + c * 28} cy={18 + r * 26} r="8" />))}
      <path d="M146 6v50M146 84v50" /><path className="d" d="M118 70h72" /><circle className="b" cx="206" cy="70" r="14" />
    </>
  ),
  // the cost of one result falls below the line that was set
  'cost-per-outcome': (
    <>
      {[104, 88, 70, 52, 34].map((h, i) => <rect key={h} className={i === 4 ? 'b' : 'w'} x={16 + i * 44} y={140 - h} width="32" height={h} />)}
      <path className="d" d="M4 92h232" />
    </>
  ),
  // four levels of freedom around the agent
  'governing-ai-agents': (
    <>
      {[116, 88, 60].map((r) => <path key={r} className="w" d={`M${120 - r} 140a${r} ${r} 0 0 1 ${2 * r} 0z`} />)}
      <path className="b" d="M88 140a32 32 0 0 1 64 0z" />
    </>
  ),
  // the few records the first use case needs
  'data-ready-for-ai': [0, 1, 2, 3, 4].flatMap((r) =>
    [0, 1, 2, 3, 4, 5, 6, 7].map((c) => <rect key={`${r}${c}`} className={r > 0 && r < 4 && c > 2 && c < 6 ? 'b' : 'w'} x={9 + c * 28} y={2 + r * 28} width="24" height="24" />),
  ),
};

export default function Cover({ paper }: { paper: Paper }) {
  return (
    <span className={`wp-cv ${paper.tone}`}>
      <span className="wp-cv-t"><RokkunLogoMark /><small>{content.sections.stand.kind}</small></span>
      <b>{paper.title}</b>
      <span className="wp-cv-l">{paper.line}</span>
      <span className="wp-cv-a" aria-hidden="true"><svg viewBox="0 0 240 142" preserveAspectRatio="xMidYMax meet">{art[paper.id]}</svg></span>
    </span>
  );
}
