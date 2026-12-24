/* contact · section "others": careers, partners and investors, as a short list beside its heading. Careers opens its page; the other two open
   the form above on their own question (assets/js/pages/contact/03-form.js). */
import { content, others } from '@/content/pages/contact';
import { href } from '@/lib/href';

const c = content.sections.others;

export default function Others() {
  return (
    <section className="ab-band ab-paper ct-ot st-quiet" id="others">
      <div className="ab-w">
        <div>
          <span className="ab-k eb">{c.eyebrow}</span>
          <h2 className="ab-h2 h2">{c.title}</h2>
        </div>
        <ul>
          {others.map(({ id, title, text, need }) => (
            <li key={id}>
              <a href={need ? '#contact' : href('careers', 'roles')} data-need={need}>
                <span><b>{title}</b><span>{text}</span></span>
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
