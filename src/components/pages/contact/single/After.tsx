/* contact · section "after": what happens once a message is sent. */
import { content } from '@/content/pages/contact';

const c = content.sections.after;

export default function After() {
  return (
    <section className="ab-band" id="after">
      <div className="ab-w">
        <div data-rv="">
          <span className="ab-k">{c.eyebrow}</span>
          <h2 className="ab-h2">{c.title}</h2>
        </div>
        <ol className="ct-af" data-st="">
          <li><h3>{c.one}</h3><p>{c.oneText}</p></li>
          <li><h3>{c.two}</h3><p>{c.twoText}</p></li>
          <li><h3>{c.three}</h3><p>{c.threeText}</p></li>
        </ol>
      </div>
    </section>
  );
}
