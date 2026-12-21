/* modernise-existing-systems · single · section "contact". Words live in src/content/pages/modernise-existing-systems.ts. */
import { content } from '@/content/pages/modernise-existing-systems';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close mos" id="contact" data-in="">{" "}
      <svg className="cubes" id="cubes" aria-hidden="true" preserveAspectRatio="none" />{" "}
      <div className="wrap card nxc" data-rv="">{" "}
        <div className="nxc-l">
          <p className="eb">{c.contact.yourNextStep}
          </p>
          <h2>{c.contact.bringUsTheSystem}
          </h2>
        </div>{" "}
        <div className="nxc-r">{" "}
          <p className="nxc-t">{c.contact.wellTellYouWhat}
          </p>{" "}
          <div className="nxc-a">
            <a href="mailto:hello@rokkun.io" className="btn">
              <span className="btn-lb">{c.top.discussYourSystem}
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
            <span>{c.contact.buildingSomethingNew}
            </span>
            <a href="#top" className="lk">
              <span>{c.offer.buildAIFirstSoftware}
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
