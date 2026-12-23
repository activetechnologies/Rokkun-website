/* The front cover of a paper, drawn in HTML so it is sharp at every size. It follows the PDF: logo, white paper label, title, one picture. */
import RokkunLogoMark from '@/components/graphics/RokkunLogoMark';
import PaperArt from '@/components/shared/PaperArt';
import { content, issuedText, type Paper } from '@/content/pages/white-papers';

export default function Cover({ paper }: { paper: Paper }) {
  return (
    <span className={`wp-cv ${paper.tone}`}>
      <span className="wp-cv-t"><RokkunLogoMark /><small><span>{content.sections.stand.kind} · </span>{issuedText(paper)}</small></span>
      <b>{paper.title}</b>
      <span className="wp-cv-l">{paper.line}</span>
      <span className="wp-cv-a" aria-hidden="true"><PaperArt id={paper.id} /></span>
    </span>
  );
}
