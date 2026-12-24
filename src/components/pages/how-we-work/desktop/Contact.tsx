/* how-we-work · desktop · section "contact". Words live in src/content/pages/how-we-work.ts. */
import { content } from '@/content/pages/how-we-work';
import { href } from '@/lib/href';
import { routeById } from '@/config/routes';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close mos aec hwc" id="contact" data-in="">{" "}
      <canvas className="aec-c" id="hwC" aria-hidden="true" />{" "}
      <div className="wrap card nxc" data-rv="">{" "}
        <div className="nxc-l">
          <p className="eb">{c.contact.yourNextStep}
          </p>
          <h2>{c.contact.startWithAConversation}
          </h2>
        </div>{" "}
        <div className="nxc-r">{" "}
          <p className="nxc-t st-lead">{c.contact.tellUsWhatYou}
          </p>{" "}
          <div className="nxc-a">
            <a href="/contact" className="btn">
              <span className="btn-lb">{c.top.discussYourProject}
              </span>
              <i aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </i>
            </a>
          </div>{" "}
          <p className="nxc-n">{c.contact.a30MinuteConversation}
          </p>{" "}
          <p className="nxc-k">
            <span>{c.contact.wantTheStoryBehind}
            </span>
            <a href="/about/our-story" className="lk">
              <span>{c.contact.ourStory}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
            <span>{c.contact.relatedLead}
            </span>{" "}
            <a href={href('trust-and-security')} className="lk">
              <span>{routeById('trust-and-security').title}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
          </p>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
