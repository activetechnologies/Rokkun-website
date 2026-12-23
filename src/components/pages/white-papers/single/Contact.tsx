import { content } from '@/content/pages/white-papers';
import { href } from '@/lib/href';
import Arrow from '@/components/pages/contact/single/Arrow';

const c = content.sections.contact;

export default function Contact() {
  return (
    <section className="ab-close" id="contact">
      <canvas id="wpC" aria-hidden="true" />
      <div className="ab-w">
        <div><span className="ab-k">{c.eyebrow}</span><h2>{c.title}</h2></div>
        <div>
          <p className="ab-intro">{c.text}</p>
          <a href={href('contact')} className="btn"><span className="btn-lb">{c.button}</span><Arrow /></a>
        </div>
      </div>
    </section>
  );
}
