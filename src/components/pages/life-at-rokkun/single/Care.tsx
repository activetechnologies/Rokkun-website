/* life-at-rokkun · single · section "care". Words live in src/content/pages/life-at-rokkun.ts. */
import { content } from '@/content/pages/life-at-rokkun';

const c = content.sections;

export default function Care() {
  return (
    <section className="ab-band ab-paper soft" id="care">{" "}
      <div className="ab-w">{" "}
        <div className="ab-head">
          <div>
            <span className="ab-k">{c.care.whatWeLookAfter}
            </span>
            <h2 className="ab-h2">{c.care.theBasicsLookedAfter}
            </h2>
          </div>
          <p className="ab-intro">{c.care.soYourEnergyGoes}
          </p>
        </div>{" "}
        <ul className="la-perks" data-st="">
          <li>
            <span className="la-ic">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
              </svg>
            </span>
            <h3>{c.care.healthInsurance}
            </h3>
            <p>{c.care.medicalCoverThroughThe}
            </p>
          </li>
          <li>
            <span className="la-ic">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4" />
              </svg>
            </span>
            <h3>{c.care.paidTimeOff}
            </h3>
            <p>{c.care.leaveYouAreEncouraged}
            </p>
          </li>
          <li>
            <span className="la-ic">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="8" />
                <path d="M12 8v4l3 2" />
              </svg>
            </span>
            <h3>{c.care.flexibleHours}
            </h3>
            <p>{c.care.startAndFinishAround}
            </p>
          </li>
          <li>
            <span className="la-ic">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 11l8-6 8 6v8a1 1 0 0 1-1 1h-5v-5h-4v5H5a1 1 0 0 1-1-1z" />
              </svg>
            </span>
            <h3>{c.care.workFromHome}
            </h3>
            <p>{c.care.onTheDaysYour}
            </p>
          </li>
          <li>
            <span className="la-ic">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="6" cy="18" r="2" />
                <circle cx="18" cy="6" r="2" />
                <path d="M8 18h5a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h5" />
              </svg>
            </span>
            <h3>{c.care.mentorship}
            </h3>
            <p>{c.care.aSeniorMentorAnd}
            </p>
          </li>
          <li>
            <span className="la-ic">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 4l-4 3 2 3 2-1v11h8V9l2 1 2-3-4-3a4 4 0 0 1-8 0z" />
              </svg>
            </span>
            <h3>{c.care.rokkunKit}
            </h3>
            <p>{c.care.brandedMerchandiseForEveryone}
            </p>
          </li>
        </ul>{" "}
        <p className="la-ca-f">{c.care.readyToApply}{" "}
          <a href="/careers" className="ab-lk">
            <span>{c.top.seeOpenRoles}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
        </p>{" "}
      </div>{" "}
    </section>
  );
}
