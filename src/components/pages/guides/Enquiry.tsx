/* The enquiry form at the end of a guide: one question, then what our AI understood and one question back, then a name and an email address.
   Not #contact: on phones the bar replaces that section and its links go to the contact page (assets/ds/st-fold.js).
   It uses the same server steps as the contact form (docs/CONTACT-FORM.md). Behaviour: assets/js/pages/guides/02-enquiry.js. */
import { enquiry as w } from '@/content/pages/guides';
import Arrow from '@/components/pages/contact/single/Arrow';
import { href } from '@/lib/href';

export default function Enquiry({ c, guide, need, service }: { c: { title: string; text: string; question: string; example: string }; guide: string; /** The topic, as the enquiry email calls it, when the AI finds none. */ need: string; service?: boolean }) {
  return (
    <section className="close" id="enquiry" data-nodock="">
      <canvas className="nx-sq" data-mosaic="" aria-hidden="true" />
      <div className="card nxc gd-enq" id="gdEnq" data-need={need} data-words={JSON.stringify({ ...w.script, from: (service ? w.fromPage : w.script.from).replace('{title}', guide), careers: href('careers') })}>
        <div className="gd-enq-h">
          <p className="eb">{w.eyebrow}</p>
          <h2 id="gdEnqT">{c.title}</h2>
          <p className="st-lead">{c.text}</p>
        </div>
        <div className="gd-enq-f">
          <form data-step="1" noValidate aria-labelledby="gdEnqT">
            <label htmlFor="gdMsg">{c.question}</label>
            <textarea id="gdMsg" name="message" rows={4} maxLength={3000} placeholder={c.example} aria-describedby="gdErr1" />
            <p className="gd-chip" data-numbers="" hidden><span /><button type="button" aria-label={w.removeNumbers} /></p>
            <p className="gd-err" id="gdErr1" role="alert" />
            <button type="submit" className="btn"><span className="btn-lb">{w.next}</span><Arrow /></button>
          </form>
          <form data-step="2" noValidate aria-labelledby="gdEnqT" hidden>
            <div className="gd-read">
              <p className="gd-l" data-ai={w.summary} data-own={w.yours}>{w.yours}</p>
              <p data-e="summary" />
              <button type="button" className="gd-back">{w.back}</button>
              <div data-e="ask" hidden>
                <label htmlFor="gdAns" />
                <div className="gd-ans" role="group" />
                <input id="gdAns" name="answer" maxLength={400} placeholder={w.answer} />
              </div>
            </div>
            <div className="gd-fs">
              <div><label htmlFor="gdName">{w.name}</label><input id="gdName" name="name" autoComplete="name" maxLength={100} aria-describedby="gdErr2" /></div>
              <div><label htmlFor="gdMail">{w.email}</label><input id="gdMail" name="email" type="email" inputMode="email" autoComplete="email" maxLength={200} aria-describedby="gdErr2" /></div>
              <div><label htmlFor="gdTel">{w.phone} <small>{w.optional}</small></label><input id="gdTel" name="phone" type="tel" autoComplete="tel" maxLength={40} /></div>
            </div>
            <input className="gd-hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <p className="gd-err" id="gdErr2" role="alert" />
            <button type="submit" className="btn"><span className="btn-lb">{w.send}</span><Arrow /></button>
            <p className="gd-n">{w.note} <a href={href('privacy')}>{w.privacy}</a></p>
          </form>
          <div data-step="3" role="status" tabIndex={-1} hidden />
        </div>
      </div>
    </section>
  );
}
