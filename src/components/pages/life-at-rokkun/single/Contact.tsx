/* life-at-rokkun · single · section "contact". Words live in src/content/pages/life-at-rokkun.ts. */
import { content } from '@/content/pages/life-at-rokkun';

const c = content.sections;

export default function Contact() {
  return (
    <section className="ab-close" id="contact">{" "}
      <canvas id="laC" aria-hidden="true" />{" "}
      <div className="ab-w" data-rv="">{" "}
        <div>
        <span className="ab-k eb">{c.contact.yourNextStep}
        </span>{" "}
        <h2>{c.contact.likeWhatYouSee}
        </h2>
        </div>
        <div>
        <p className="ab-intro st-lead">{c.contact.seeTheRolesOpen}
        </p>{" "}
        <a href="/careers" className="btn">
          <span className="btn-lb">{c.top.seeOpenRoles}
          </span>
          <i aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </i>
        </a>{" "}
        <p className="ab-note">{c.contact.rolesAreBasedIn}
        </p>{" "}
        <div className="ab-lks">
          <p>
            <span>{c.contact.wantTheLongerStory}
            </span>{" "}
            <a href="/about/our-story" className="ab-lk">
              <span>{c.contact.ourStory}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
          </p>
          <p>
            <span>{c.contact.wantToJoin}
            </span>{" "}
            <a href="/careers" className="ab-lk">
              <span>{c.contact.seeOpenRoles}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
          </p>
        </div>
        </div>
      </div>{" "}
    </section>
  );
}
