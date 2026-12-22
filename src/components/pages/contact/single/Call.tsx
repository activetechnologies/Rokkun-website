/* contact · section "call": the phone number, over the page's own closing pattern (a voice moving through lines). */
import { content } from '@/content/pages/contact';
import { company } from '@/content/site/company';

const c = content.sections.call;

export default function Call() {
  return (
    <section className="ab-close ct-call" id="call">
      <canvas id="ctVoice" aria-hidden="true" />
      <div className="ab-w" data-rv="">
        <span className="ab-k">{c.eyebrow}</span>
        <h2 className="vh">{c.title}</h2>
        <a className="ct-num" href={`tel:${company.contactPhone}`}><span>{company.contactPhoneDisplay}</span></a>
        <p><button type="button" className="ab-lk" id="ctCopy" data-n={company.contactPhoneDisplay} data-ok={c.copied}><span>{c.copy}</span></button></p>
      </div>
    </section>
  );
}
