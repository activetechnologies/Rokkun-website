/* contact · section "after": the four steps from an enquiry to work starting, on one line that fills as it enters. */
import { content, steps } from '@/content/pages/contact';
import { href } from '@/lib/href';

const c = content.sections.after;

export default function After() {
  return (
    <section className="ab-band ab-paper" id="after">
      <div className="ab-w">
        <div className="ab-head" data-rv="">
          <div>
            <span className="ab-k">{c.eyebrow}</span>
            <h2 className="ab-h2">{c.title}</h2>
          </div>
          <p className="ab-intro">{c.lead}</p>
        </div>
        <ol className="ab-card ct-af" data-st="">
          {steps.map((s) => (
            <li key={s.title}>
              <p className="ct-fig">{s.figure}</p>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="ct-ft">
          <a className="ab-lk" href={href('how-we-work')}><span>{c.link}</span><b aria-hidden="true">→</b></a>
          <p className="ab-note">{c.note}</p>
        </div>
      </div>
    </section>
  );
}
