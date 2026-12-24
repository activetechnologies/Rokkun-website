/* how-we-work · mobile · section "contact": the closing card over the page's own pattern, a field of working days. Words live in src/content/pages/how-we-work.ts. */
import { routeById } from '@/config/routes';
import { content } from '@/content/pages/how-we-work';
import { href } from '@/lib/href';
import { Arrow, More } from './Kit';

const c = content.sections.contact;

export default function Contact() {
  return (
    <section className="ab-close hm-end" id="contact">
      <canvas id="hmE" aria-hidden="true" />
      <div className="ab-w" data-rv="">
        <div>
          <span className="ab-k eb">{c.yourNextStep}</span>
          <h2>{c.startWithAConversation}</h2>
        </div>
        <div>
          <p className="ab-intro st-lead">{c.tellUsWhatYou}</p>
          <a className="btn" href="/contact"><span className="btn-lb">{content.sections.top.discussYourProject}</span><Arrow /></a>
          <p className="ab-note">{c.a30MinuteConversation}</p>
        </div>
        <div className="ln">
          <p><span>{c.wantTheStoryBehind}</span><More href={href('our-story')}>{c.ourStory}</More></p>
          <p><span>{c.relatedLead}</span><More href={href('trust-and-security')}>{routeById('trust-and-security').title}</More></p>
        </div>
      </div>
    </section>
  );
}
