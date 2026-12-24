/* put-ai-to-work · What we do: the techniques of one offering. One is open at a time, all share one height
   (assets/js/pages/put-ai-to-work/studio.js), so nothing moves when another is chosen. */
import { content } from '@/content/pages/put-ai-to-work';

const c = content.sections.build;

export type Technique = readonly [name: string, text: string, example: string];

export default function Techniques({ id, label, items }: { id: string; label: string; items: readonly Technique[] }) {
  return (
    <div className="tq">
      <p className="tq-h">{label}</p>
      <ol>
        {items.map(([name, text, example], i) => (
          <li key={name} className={i === 0 ? 'on' : undefined}>
            <button type="button" aria-expanded={i === 0} aria-controls={`${id}-${i}`}>
              <small>{`0${i + 1}`}</small>
              <span>{name}</span>
              <i aria-hidden="true" />
            </button>
            <div className="tq-b" id={`${id}-${i}`}>
              <div>
                <p>{text}</p>
                <p className="tq-e"><b>{c.forExample}</b> {example}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
