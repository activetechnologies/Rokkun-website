/* build-ai-first-software · desktop · section "signs". Words live in src/content/pages/build-ai-first-software.ts. */
import { content } from '@/content/pages/build-ai-first-software';

const c = content.sections;

export default function Signs() {
  return (
    <section className="sec grey" id="signs">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.signs.whyCustomSoftwareWhy}
            </p>
            <h2 className="h2" data-rv="">{c.signs.theSoftwareYouCouldnt}
            </h2>
          </div>{" "}
          <p data-rv="">{c.signs.aCustomToolFor}
          </p>
        </div>{" "}
        <div className="mg4 mg3" data-stagger="">{" "}
          <div className="qc">
            <span className="qi" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <circle cx="22" cy="23" r="14" className="f" />
                <circle cx="22" cy="23" r="10" className="k" />
                <path d="M22 16v7l5 3M19 6h6M22 6v3" />
              </svg>
            </span>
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
            <span className="qi" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <rect x="7" y="9" width="30" height="26" rx="4" className="f" />
                <path d="M7 17h30" />
                <rect x="12" y="22" width="9" height="8" rx="2" className="k" />
                <path d="M25 23h7M25 28h5" />
              </svg>
            </span>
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
            <span className="qi" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <circle cx="15" cy="22" r="8" className="k" />
                <circle cx="15" cy="22" r="3" className="f" />
                <path d="M23 22h15M33 22v5M29 22v4" />
              </svg>
            </span>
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
