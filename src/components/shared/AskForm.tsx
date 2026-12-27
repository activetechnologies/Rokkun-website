/* The enquiry form with our AI (docs/STYLE.md, "Enquiry form"): one question, then what our AI understood and one question back, then a name and an email address.
   One per page: at the end of a guide (guides/Enquiry.tsx), in the next step of a service page (NextStep.tsx), or in the drawer on phones (AskDrawer.tsx).
   It uses the same server steps as the contact form (docs/CONTACT-FORM.md). Behaviour: assets/ds/st-ask.js. Styles: assets/ds/st-ask.css. */
import { enquiry as w } from '@/content/pages/guides';
import Arrow from '@/components/pages/contact/single/Arrow';
import { papers } from '@/content/pages/white-papers';
import { href } from '@/lib/href';
import { CountryList, PhoneCode } from './Phone';

/** For the element with the id gdEnq that holds the form: the words of the script, with the page's name for the last line of the email. */
export const askData = (need: string, from: string, page = '') => {
  const paper = papers.find((p) => p.pages.includes(page)); // one page to read after sending: the white paper of this page
  return { id: 'gdEnq', 'data-need': need, 'data-words': JSON.stringify({ ...w.script, from, careers: href('careers'), read: paper && { lead: w.read, name: paper.title, href: href('white-papers', paper.id) } }) };
};
export const fromPage = (title: string) => w.fromPage.replace('{title}', title);

export default function AskForm({ question, example }: { question: string; example: string }) {
  return (
    <div className="gd-enq-f">
      <form data-step="1" noValidate aria-labelledby="gdEnqT">
        <label htmlFor="gdMsg">{question}</label>
        <textarea id="gdMsg" name="message" rows={4} maxLength={3000} placeholder={example} aria-describedby="gdErr1" />
        <p className="gd-chip" data-numbers="" hidden><span /><button type="button" aria-label={w.removeNumbers} /></p>
        <p className="gd-err" id="gdErr1" role="alert" />
        <div className="gd-go" data-go=""><button type="submit" className="btn"><span className="btn-lb">{w.next}</span><Arrow /></button></div>
      </form>
      <form data-step="2" tabIndex={-1} noValidate aria-labelledby="gdEnqT" hidden>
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
          <div><label htmlFor="gdTel">{w.phone} <small>{w.optional}</small></label><div className="ct-tel"><PhoneCode id="gd" /><input id="gdTel" name="phone" type="tel" autoComplete="tel" maxLength={40} aria-describedby="gdErr2" /></div></div>
        </div>
        <input className="gd-hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <p className="gd-err" id="gdErr2" role="alert" />
        <div className="gd-go" data-go=""><button type="submit" className="btn"><span className="btn-lb">{w.send}</span><Arrow /></button></div>
        <p className="gd-n">{w.note} <a href={href('privacy')}>{w.privacy}</a></p>
      </form>
      <div data-step="3" role="status" tabIndex={-1} hidden />
      <CountryList />
    </div>
  );
}
