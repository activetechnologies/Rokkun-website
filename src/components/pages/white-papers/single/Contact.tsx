import { content } from '@/content/pages/white-papers';
import { href } from '@/lib/href';
import Arrow from '@/components/pages/contact/single/Arrow';

const c = content.sections.contact;

export default function Contact() {
  return (
    <section className="close" id="contact">
      <canvas className="nx-sq" data-mosaic="" aria-hidden="true" />
      <div className="card nxc">
        <div><p className="eb">{c.eyebrow}</p><h2>{c.title}</h2></div>
        <div>
          <p className="nxc-t st-lead">{c.text}</p>
          <a href={href('contact')} className="btn"><span className="btn-lb">{c.button}</span><Arrow /></a>
        </div>
      </div>
    </section>
  );
}
