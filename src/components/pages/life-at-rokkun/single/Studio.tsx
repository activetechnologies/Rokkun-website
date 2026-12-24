/* life-at-rokkun · single · section "studio". Words live in src/content/pages/life-at-rokkun.ts. */
import { content } from '@/content/pages/life-at-rokkun';

const c = content.sections;

export default function Studio() {
  return (
    <section className="ab-band" id="studio">{" "}
      <div className="ab-w">{" "}
        <div className="ab-head st-head">
          <div>
            <span className="ab-k eb">{c.studio.theStudio}
            </span>
            <h2 className="ab-h2 h2">{c.studio.everyDisciplineInThe}
            </h2>
          </div>
          <p className="ab-intro st-lead">{c.studio.ourEngineeringOfficeIn}
          </p>
        </div>{" "}
        <p className="la-say" id="laSay">
          <span className="la-wd">{c.studio.aI}
          </span>{" "}
          <span className="la-wd">{c.studio.product}
          </span>{" "}
          <span className="la-wd">{c.studio.data}
          </span>{" "}
          <span className="la-wd">{c.studio.and}
          </span>{" "}
          <span className="la-wd">{c.studio.qA}
          </span>{" "}
          <span className="la-wd">{c.studio.engineers}
          </span>{" "}
          <span className="la-wd">{c.studio.next}
          </span>{" "}
          <span className="la-wd">{c.studio.to}
          </span>{" "}
          <span className="la-wd">{c.studio.the}
          </span>{" "}
          <span className="la-wd">{c.studio.product2}
          </span>{" "}
          <span className="la-wd">{c.studio.managers}
          </span>{" "}
          <span className="la-wd">{c.studio.and}
          </span>{" "}
          <span className="la-wd">{c.studio.designers}
          </span>{" "}
          <span className="la-wd">{c.studio.they}
          </span>{" "}
          <span className="la-wd">{c.studio.ship}
          </span>{" "}
          <span className="la-wd">{c.studio.with}
          </span>{" "}
          <span className="la-wd">{c.studio.every}
          </span>{" "}
          <span className="la-wd">{c.studio.day}
          </span>{" "}
          <span className="la-wd">{c.studio.in}
          </span>{" "}
          <span className="la-wd">{c.studio.our}
          </span>{" "}
          <span className="la-wd">{c.studio.bengaluru}
          </span>{" "}
          <span className="la-wd">{c.studio.studio}
          </span>{" "}
        </p>{" "}
        <div className="la-spec" data-st="">
          <div>
            <small>{c.studio.where}
            </small>
            <p>{c.studio.bengaluruIndiaInAn}
            </p>
          </div>
          <div>
            <small>{c.studio.since}
            </small>
            <p>{c.studio.s2008ThroughEveryWave}
            </p>
          </div>
          <div>
            <small>{c.studio.hours}
            </small>
            <p>{c.studio.flexiblePlannedAroundEach}
            </p>
          </div>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
