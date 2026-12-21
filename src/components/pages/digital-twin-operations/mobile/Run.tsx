/* digital-twin-operations · mobile · section "run". Words live in src/content/pages/digital-twin-operations.ts. */
import { content } from '@/content/pages/digital-twin-operations';

const c = content.sections;

export default function Run() {
  return (
    <section className="s gy" id="run" data-ch="How we work">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.run.howWeWork}
          </span>
          <h2 className="h2 kt">{c.run.fromFirstRecordsTo}
          </h2>
          <p className="ld rv">{c.run.oneWorkflowOneDecision}
          </p>
        </div>{" "}
        <div className="mpl rv" id="mpl">
          <p className="mpl-h">
            <span>{c.run.indicativePlanOneWorkflow}
            </span>
          </p>
          <ol>
            <li className="mpl-s">
              <button type="button" aria-expanded="true" aria-controls="mpl0">
                <span className="mpl-t">
                  <small>{"01"}
                  </small>
                  <b>{c.run.scope}
                  </b>
                </span>
                <i className="pm" aria-hidden="true" />
              </button>{" "}
              <div className="mfo-x" id="mpl0" role="region">
                <div>
                  <div className="mpl-x">
                    <p>{c.run.weAgreeTheWorkflow}
                    </p>
                    <p className="mpl-o">
                      <span>{c.run.aISpeedsUp}
                      </span>{c.run.pullsAFirstSample}
                    </p>
                    <p className="mpl-o">
                      <span>{c.run.youOwn}
                      </span>{c.run.aOnePageScope}
                    </p>
                    <p className="mpl-w">
                      <span>{c.run.yourProcessOwner}
                      </span>{c.run.agreesTheDecisionTo}
                    </p>
                  </div>
                </div>
              </div>
            </li>
            <li className="mpl-s">
              <button type="button" aria-expanded="false" aria-controls="mpl1">
                <span className="mpl-t">
                  <small>{"02"}
                  </small>
                  <b>{c.run.map}
                  </b>
                </span>
                <i className="pm" aria-hidden="true" />
              </button>{" "}
              <div className="mfo-x" id="mpl1" role="region">
                <div>
                  <div className="mpl-x">
                    <p>{c.run.weConnectReadOnly}
                    </p>
                    <p className="mpl-o">
                      <span>{c.run.aISpeedsUp}
                      </span>{c.run.matchesRecordsAcrossSystems}
                    </p>
                    <p className="mpl-o">
                      <span>{c.run.youOwn}
                      </span>{c.run.theEventLogAnd}
                    </p>
                    <p className="mpl-w">
                      <span>{c.run.yourProcessOwner}
                      </span>{c.run.checksTheRoutesAnd}
                    </p>
                  </div>
                </div>
              </div>
            </li>
            <li className="mpl-s">
              <button type="button" aria-expanded="false" aria-controls="mpl2">
                <span className="mpl-t">
                  <small>{"03"}
                  </small>
                  <b>{c.run.modelAndTest}
                  </b>
                </span>
                <i className="pm" aria-hidden="true" />
              </button>{" "}
              <div className="mfo-x" id="mpl2" role="region">
                <div>
                  <div className="mpl-x">
                    <p>{c.run.weBuildTheModel}
                    </p>
                    <p className="mpl-o">
                      <span>{c.run.aISpeedsUp}
                      </span>{c.run.replaysLastQuarterHundreds}
                    </p>
                    <p className="mpl-o">
                      <span>{c.run.youOwn}
                      </span>{c.run.theModelTheReplay}
                    </p>
                    <p className="mpl-w">
                      <span>{c.run.yourProcessOwner}
                      </span>{c.run.confirmsTheAssumptionBehind}
                    </p>
                  </div>
                </div>
              </div>
            </li>
            <li className="mpl-s">
              <button type="button" aria-expanded="false" aria-controls="mpl3">
                <span className="mpl-t">
                  <small>{"04"}
                  </small>
                  <b>{c.run.decideAndTrack}
                  </b>
                </span>
                <i className="pm" aria-hidden="true" />
              </button>{" "}
              <div className="mfo-x" id="mpl3" role="region">
                <div>
                  <div className="mpl-x">
                    <p>{c.run.yourOwnerDecidesAnd}
                    </p>
                    <p className="mpl-o">
                      <span>{c.run.aISpeedsUp}
                      </span>{c.run.flagsAnyWeekThat}
                    </p>
                    <p className="mpl-o">
                      <span>{c.run.youOwn}
                      </span>{c.run.aDecisionNoteAnd}
                    </p>
                    <p className="mpl-w">
                      <span>{c.run.yourProcessOwner}
                      </span>{c.run.makesTheCallThen}
                    </p>
                  </div>
                </div>
              </div>
            </li>
          </ol>
        </div>{" "}
        <p className="mpl-n rv">{c.run.indicativePlanForOne}
        </p>{" "}
        <a className="tl" href="#contact">
          <span>{c.run.askAboutScopingA}
          </span>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>{" "}
      </div>{" "}
    </section>
  );
}
