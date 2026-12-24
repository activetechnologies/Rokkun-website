/* homepage · single · section "who". Words live in src/content/pages/homepage.ts. */
import { Fragment } from 'react';
import { content } from '@/content/pages/homepage';

const c = content.sections;

/** Each word is its own element, because the page fills the words in as it scrolls. */
const split = (t: string) => t.split(' ').map((w, i) => <Fragment key={i}><i>{w}</i>{' '}</Fragment>);

export default function Who() {
  return (
    <section className="say v1 lite" id="who" aria-label={c.who.whoWeAre}>
      <div className="sb">
        <div className="cf" aria-hidden="true">
          <div className="fld" data-field="sunrise" data-flow="" data-shape="rings" data-rest="" data-t="5" />
        </div>
        <div className="gr">
          <div className="a">
            <p className="k">{c.who.whoWeAre}
            </p>
            <p className="s1">
              <span className="vh">{c.who.weAreAnOutcome}
              </span>
              <span aria-hidden="true">
                <span className="ln">{split(c.who.weAreAnOutcome)}</span>
              </span>
            </p>
            <p className="s1 s3">
              <span className="vh">{c.who.enterprisesAndStartupsCome}
              </span>
              <span aria-hidden="true">
                <span className="ln">{split(c.who.enterprisesAndStartupsCome)}</span>
              </span>
            </p>
          </div>
          <ul>
            <li>
              <span className="vh">{c.who.s19YearsOfExperience}
              </span>
              <span className="fc" aria-hidden="true">
                <b>{c.who.s19}
                  <small>{"+"}
                  </small>
                </b>
                <em>{c.who.yearsOfExperience}
                </em>
              </span>
            </li>
            <li>
              <span className="vh">{c.who.s9210CSAT}
              </span>
              <span className="fc" aria-hidden="true">
                <b>{c.who.s92}
                  <small className="t">{c.who.s10}
                  </small>
                </b>
                <em>{c.who.cSATScore}
                </em>
              </span>
            </li>
            <li>
              <span className="vh">{c.who.s100Engineers}
              </span>
              <span className="fc" aria-hidden="true">
                <b>{c.who.s100}
                  <small>{"+"}
                  </small>
                </b>
                <em>{c.who.engineers}
                </em>
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
