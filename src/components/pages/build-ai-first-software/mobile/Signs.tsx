/* build-ai-first-software · mobile · section "signs". Words live in src/content/pages/build-ai-first-software.ts. */
import { content } from '@/content/pages/build-ai-first-software';

const c = content.sections;

export default function Signs() {
  return (
    <section className="s gy" id="signs" data-ch="Why now">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.signs.whyCustomSoftwareWhy}
          </span>
          <h2 className="h2 kt">{c.signs.softwareYouCouldntJustify}
          </h2>
          <p className="ld rv st-lead">{c.signs.customToolsUsedTo}
          </p>
        </div>{" "}
        <ol className="tn5" id="tn5" data-unique="">
          <li style={{ "--i": "0" }}>
            <small>{"01"}
            </small>
            <b>{c.signs.timeToAWorking}
            </b>
            <p>{c.signs.aFocusedToolUsed}
            </p>
            <div className="tn5-v">
              <span className="tn5-o">
                <i>{c.signs.then}
                </i>
                <s>{c.signs.monthsToBuild}
                </s>
              </span>
              <span className="tn5-n">
                <i>{c.signs.now}
                </i>{c.signs.weeksNotMonths}
              </span>
            </div>
          </li>
          <li style={{ "--i": "1" }}>
            <small>{"02"}
            </small>
            <b>{c.signs.howWellItFits}
            </b>
            <p>{c.signs.aBoughtProductFollows}
            </p>
            <div className="tn5-v">
              <span className="tn5-o">
                <i>{c.signs.then}
                </i>
                <s>{c.signs.theVendorsRoadmap}
                </s>
              </span>
              <span className="tn5-n">
                <i>{c.signs.now}
                </i>{c.signs.builtAroundHowYou}
              </span>
            </div>
          </li>
          <li style={{ "--i": "2" }}>
            <small>{"03"}
            </small>
            <b>{c.signs.whatYouPayOver}
            </b>
            <p>{c.signs.aLicenceIsCharged}
            </p>
            <div className="tn5-v">
              <span className="tn5-o">
                <i>{c.signs.then}
                </i>
                <s>{c.signs.perSeatEveryYear}
                </s>
              </span>
              <span className="tn5-n">
                <i>{c.signs.now}
                </i>{c.signs.youOwnTheSoftware}
              </span>
            </div>
          </li>
        </ol>{" "}
        <div className="st5 rv">
          <b>
            <span data-od="">{c.signs.s91}
            </span>
            <em>{"%"}
            </em>
          </b>
          <p>{c.signs.ofITLeadersExpect}{" "}
            <a className="rk-il" href="https://www.gartner.com/en/articles/enterprise-applications-ai">{c.signs.gartner2}{" "}
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 2.5h5.5V8M9.5 2.5 3 9" />
              </svg>
            </a>
          </p>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
