/* contact · section "call": the phone number, over the page's own closing pattern (a voice moving through level lines). */
import { content } from '@/content/pages/contact';
import { company } from '@/content/site/company';
import Arrow from './Arrow';

const c = content.sections.call;

export default function Call() {
  return (
    <section className="ab-close" id="call">
      <canvas id="ctVoice" aria-hidden="true" />
      <div className="ab-w" data-rv="">
        <span className="ab-k">{c.eyebrow}</span>
        <h2>{c.title}</h2>
        <p className="ab-intro">{c.text}</p>
        <a className="btn" href={`tel:${company.contactPhone}`}><span className="btn-lb">{c.button} {company.contactPhoneDisplay}</span><Arrow /></a>
      </div>
    </section>
  );
}
