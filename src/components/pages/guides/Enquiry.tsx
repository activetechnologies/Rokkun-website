/* The enquiry form at the end of a guide, with the guide's own headline and question. On phones Get in touch beside Chapters takes its place (assets/ds/st-ask.js). The form itself: components/shared/AskForm.tsx.
   Not #contact: on phones the bar replaces that section and its links go to the contact page (assets/ds/st-fold.js). */
import AskForm, { askData, fromPage } from '@/components/shared/AskForm';
import { enquiry as w } from '@/content/pages/guides';

/** The same question for the drawer that takes the form's place on phones (AskDrawer.tsx). */
export const enquiryOf = (c: { question: string; example: string }, guide: string, need: string, service?: boolean) =>
  ({ question: c.question, example: c.example, need, from: service ? fromPage(guide) : w.script.from.replace('{title}', guide) });

export default function Enquiry({ c, guide, need, service }: { c: { title: string; text: string; question: string; example: string }; guide: string; /** The topic, as the enquiry email calls it, when the AI finds none. */ need: string; service?: boolean }) {
  return (
    <section className="close" id="enquiry" data-nodock="">
      <canvas className="nx-sq" data-mosaic="" aria-hidden="true" />
      <div className="card nxc gd-enq" {...askData(need, enquiryOf(c, guide, need, service).from)}>
        <div className="gd-enq-h">
          <p className="eb">{w.eyebrow}</p>
          <h2 id="gdEnqT">{c.title}</h2>
          <p className="st-lead">{c.text}</p>
        </div>
        <AskForm question={c.question} example={c.example} />
      </div>
    </section>
  );
}
