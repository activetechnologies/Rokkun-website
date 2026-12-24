/* homepage · single · section "contact". Words live in src/content/pages/homepage.ts. */
import { href } from '@/lib/href';
import { content } from '@/content/pages/homepage';

const c = content.sections;

export default function Contact() {
  return (
    <section className="nx" id="contact" aria-labelledby="ch">
      <canvas aria-hidden="true" />
      <div className="nxw">
        <div>
          <p className="k">{c.contact.yourNextStep}
          </p>
          <h2 id="ch">
            <span>{c.contact.bringUsTheProcess}
            </span>{" "}
            <span>{c.contact.orTheProductTo}
            </span>
          </h2>
        </div>
        <div className="nxr">
          <p className="st-lead">{c.contact.in30MinutesAn}
          </p>
          <a className="btn" href={href('contact')}>
            <span className="btn-lb">{c.hx.discussYourProject}
            </span>
            <i aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </i>
          </a>
        </div>
      </div>
    </section>
  );
}
