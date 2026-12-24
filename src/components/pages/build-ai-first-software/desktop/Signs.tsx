/* build-ai-first-software · desktop · section "signs". Words live in src/content/pages/build-ai-first-software.ts. */
import { content } from '@/content/pages/build-ai-first-software';

const c = content.sections;

export default function Signs() {
  return (
    <section className="sec" id="signs">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead st-head">
          <div>
            <p className="eb" data-rv="">{c.signs.whyCustomSoftwareWhy}
            </p>
            <h2 className="h2" data-rv="">{c.signs.softwareYouCouldntJustify}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.signs.customToolsUsedTo}
          </p>
        </div>{" "}
        <div className="mg4 mg3" data-stagger="">{" "}
          <div className="qc">
            <small>{"01"}
            </small>
            <h3>{c.signs.timeToAWorking}
            </h3>
            <p className="mt">{c.signs.aFocusedToolUsed}
            </p>
            <div className="mfit">
              <span>{c.signs.now}
              </span>
              <b>{c.signs.weeksNotMonths}
              </b>
            </div>
          </div>{" "}
          <div className="qc">
            <small>{"02"}
            </small>
            <h3>{c.signs.howWellItFits}
            </h3>
            <p className="mt">{c.signs.aBoughtProductFollows}
            </p>
            <div className="mfit">
              <span>{c.signs.now}
              </span>
              <b>{c.signs.builtAroundHowYou}
              </b>
            </div>
          </div>{" "}
          <div className="qc">
            <small>{"03"}
            </small>
            <h3>{c.signs.whatYouPayOver}
            </h3>
            <p className="mt">{c.signs.aLicenceIsCharged}
            </p>
            <div className="mfit">
              <span>{c.signs.now}
              </span>
              <b>{c.signs.youOwnTheSoftware}
              </b>
            </div>
          </div>{" "}
        </div>{" "}
        <div className="qproof" data-rv="">{" "}
          <div className="qproof-s">
            <b>
              <span data-count="91">{c.signs.s91}
              </span>{"%"}
            </b>
            <p>{c.signs.ofITLeadersExpect}{" "}
              <a className="ul" href="https://www.gartner.com/en/articles/enterprise-applications-ai">{c.signs.gartner}
              </a>
            </p>
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
