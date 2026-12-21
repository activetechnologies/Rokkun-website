/* put-ai-to-work · desktop · section "loop". Words live in src/content/pages/put-ai-to-work.ts. */
import { content } from '@/content/pages/put-ai-to-work';

const c = content.sections;

export default function Loop() {
  return (
    <section className="sec grey" id="loop">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="head">
          <div style={{ "maxWidth": "680px" }}>
            <p className="eb" data-rv="">{c.loop.goLive}
            </p>
            <h2 className="h2" data-rv="">{c.loop.aIEarnsMoreOf}
            </h2>
          </div>{" "}
          <p data-rv="">{c.loop.eachStepMovesForward}
          </p>
        </div>{" "}
        <div className="sx" id="sx">{" "}
          <div className="sx-st">{" "}
            <ol className="sx-l" aria-label={c.loop.stepsToLiveWork}>
              <span className="sx-rl" aria-hidden="true">
                <b id="sxf" />
              </span>
              <li className="sx-s on" data-k="0">
                <button type="button" className="sx-b" aria-label={c.loop.goToStep1}>
                  <small>{"01"}
                  </small>
                  <h3>{c.loop.testOnPastCases}
                  </h3>
                </button>{" "}
                <div className="sx-d">
                  <div>
                    <p className="sx-sh">
                      <span>{c.loop.aIHandles}
                      </span>
                      <b>{c.loop.noneOfTheReal}
                      </b>
                    </p>
                    <div className="sx-r">
                      <span>{c.loop.aIDoes}
                      </span>
                      <p>{c.loop.scoredAgainstHundredsOf}
                      </p>
                    </div>
                    <div className="sx-r">
                      <span>{c.loop.peopleDo}
                      </span>
                      <p>
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                          <circle cx="8" cy="5" r="2.6" />
                          <path d="M3 14c.6-2.8 2.6-4.3 5-4.3s4.4 1.5 5 4.3" />
                        </svg>{c.loop.yourExpertsReviewThe}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
              <li className="sx-s" data-k="1">
                <button type="button" className="sx-b" aria-label={c.loop.goToStep2}>
                  <small>{"02"}
                  </small>
                  <h3>{c.loop.shadow}
                  </h3>
                </button>{" "}
                <div className="sx-d">
                  <div>
                    <p className="sx-sh">
                      <span>{c.loop.aIHandles}
                      </span>
                      <b>{c.loop.noneItRunsIn}
                      </b>
                    </p>
                    <div className="sx-r">
                      <span>{c.loop.aIDoes}
                      </span>
                      <p>{c.loop.runsAlongsideYourTeam}
                      </p>
                    </div>
                    <div className="sx-r">
                      <span>{c.loop.peopleDo}
                      </span>
                      <p>
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                          <circle cx="8" cy="5" r="2.6" />
                          <path d="M3 14c.6-2.8 2.6-4.3 5-4.3s4.4 1.5 5 4.3" />
                        </svg>{c.loop.yourTeamDoesAll}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
              <li className="sx-s" data-k="2">
                <button type="button" className="sx-b" aria-label={c.loop.goToStep3}>
                  <small>{"03"}
                  </small>
                  <h3>{c.loop.assist}
                  </h3>
                </button>{" "}
                <div className="sx-d">
                  <div>
                    <p className="sx-sh">
                      <span>{c.loop.aIHandles}
                      </span>
                      <b>{c.loop.draftsForEveryCase}
                      </b>
                    </p>
                    <div className="sx-r">
                      <span>{c.loop.aIDoes}
                      </span>
                      <p>{c.loop.aSmallPilotGroup}
                      </p>
                    </div>
                    <div className="sx-r">
                      <span>{c.loop.peopleDo}
                      </span>
                      <p>
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                          <circle cx="8" cy="5" r="2.6" />
                          <path d="M3 14c.6-2.8 2.6-4.3 5-4.3s4.4 1.5 5 4.3" />
                        </svg>{c.loop.staffCheckAndApprove}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
              <li className="sx-s" data-k="3">
                <button type="button" className="sx-b" aria-label={c.loop.goToStep4}>
                  <small>{"04"}
                  </small>
                  <h3>{c.loop.actWithinLimits}
                  </h3>
                </button>{" "}
                <div className="sx-d">
                  <div>
                    <p className="sx-sh">
                      <span>{c.loop.aIHandles}
                      </span>
                      <b>{c.loop.routineCasesEndTo}
                      </b>
                    </p>
                    <div className="sx-r">
                      <span>{c.loop.aIDoes}
                      </span>
                      <p>{c.loop.routineCasesWithinYour}
                      </p>
                    </div>
                    <div className="sx-r">
                      <span>{c.loop.peopleDo}
                      </span>
                      <p>
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                          <circle cx="8" cy="5" r="2.6" />
                          <path d="M3 14c.6-2.8 2.6-4.3 5-4.3s4.4 1.5 5 4.3" />
                        </svg>{c.loop.staffApproveExceptionsAnd}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            </ol>{" "}
            <div className="sx-c" role="img" aria-label={c.loop.illustration40CasesAt}>{" "}
              <div className="sx-k">
                <span>{c.loop.s40CasesAt}{" "}
                  <b id="sxn">{c.loop.step1}
                  </b>
                </span>
                <em>{c.flow.illustration}
                </em>
              </div>{" "}
              <div className="sx-w" id="sxw">
                <i style={{ "--dl": "0ms" }} />
                <i style={{ "--dl": "24ms" }} />
                <i style={{ "--dl": "48ms" }} />
                <i style={{ "--dl": "72ms" }} />
                <i style={{ "--dl": "96ms" }} />
                <i style={{ "--dl": "120ms" }} />
                <i style={{ "--dl": "144ms" }} />
                <i style={{ "--dl": "168ms" }} />
                <i style={{ "--dl": "192ms" }} />
                <i style={{ "--dl": "216ms" }} />
                <i style={{ "--dl": "24ms" }} />
                <i style={{ "--dl": "48ms" }} />
                <i style={{ "--dl": "72ms" }} />
                <i style={{ "--dl": "96ms" }} />
                <i style={{ "--dl": "120ms" }} />
                <i style={{ "--dl": "144ms" }} />
                <i style={{ "--dl": "168ms" }} />
                <i style={{ "--dl": "192ms" }} />
                <i style={{ "--dl": "216ms" }} />
                <i style={{ "--dl": "240ms" }} />
                <i style={{ "--dl": "48ms" }} />
                <i style={{ "--dl": "72ms" }} />
                <i style={{ "--dl": "96ms" }} />
                <i style={{ "--dl": "120ms" }} />
                <i style={{ "--dl": "144ms" }} />
                <i style={{ "--dl": "168ms" }} />
                <i style={{ "--dl": "192ms" }} />
                <i style={{ "--dl": "216ms" }} />
                <i style={{ "--dl": "240ms" }} />
                <i style={{ "--dl": "264ms" }} />
                <i style={{ "--dl": "72ms" }} />
                <i style={{ "--dl": "96ms" }} />
                <i style={{ "--dl": "120ms" }} />
                <i style={{ "--dl": "144ms" }} />
                <i style={{ "--dl": "168ms" }} />
                <i style={{ "--dl": "192ms" }} />
                <i style={{ "--dl": "216ms" }} />
                <i style={{ "--dl": "240ms" }} />
                <i style={{ "--dl": "264ms" }} />
                <i style={{ "--dl": "288ms" }} />
              </div>{" "}
              <ul className="sx-lg" id="sxl" />{" "}
              <div className="sx-ds" aria-hidden="true">
                <i className="on" />
                <i />
                <i />
                <i />
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div className="ctls">
          <span>{c.loop.atEveryStep}
          </span>
          <p>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <rect x="3.5" y="7" width="9" height="7" rx="1.5" />
              <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
            </svg>{c.loop.aISeesOnlyWhat}
          </p>
          <p>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <rect x="1.8" y="4" width="12.4" height="8" rx="1.6" />
              <path d="M4.5 8h2M8.5 8h3" />
            </svg>{c.loop.sensitiveFieldsMasked}
          </p>
          <p>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M8 1.8l5 2v4.1c0 3-2.1 5.2-5 6.3-2.9-1.1-5-3.3-5-6.3V3.8z" />
              <path d="M5.8 8.2l1.6 1.6 3-3.2" />
            </svg>{c.loop.approvalAboveASet}
          </p>
          <p>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 2.5h10v11H3z" />
              <path d="M5.5 5.5h5M5.5 8h5M5.5 10.5h3" />
            </svg>{c.top.everyActionLogged}
          </p>
          <p>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M6 4L2.5 7.5 6 11" />
              <path d="M2.8 7.5h7a3.7 3.7 0 0 1 0 7.4H8" />
            </svg>{c.loop.manualFallbackAtAny}
          </p>
        </div>{" "}
        <p className="dl-note">{c.loop.aPilotRunsFrom}{" "}
          <a href="#contact" className="lk">
            <span>{c.loop.askAboutAPilot}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
        </p>{" "}
      </div>{" "}
    </section>
  );
}
