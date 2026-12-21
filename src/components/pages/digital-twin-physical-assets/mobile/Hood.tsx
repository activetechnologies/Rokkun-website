/* digital-twin-physical-assets · mobile · section "hood". Words live in src/content/pages/digital-twin-physical-assets.ts. */
import { content } from '@/content/pages/digital-twin-physical-assets';

const c = content.sections;

export default function Hood() {
  return (
    <section className="s wh" id="hood" data-ch="Under the hood">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.hood.underTheHood}
          </span>
          <h2 className="h2 kt">{c.hood.safeForYourMachines}
          </h2>
          <p className="ld rv">{c.hood.whatYourPlantHead}
          </p>
        </div>{" "}
        <div className="uh rv" id="uh">{" "}
          <div className="uh-sb" role="tablist" aria-label={c.faq.questionsLeadersAsk}>
            <button type="button" className="uh-tb" role="tab" data-k="0" aria-selected="true" aria-label={c.hood.question1ItOnly}>
              <i>
                <b />
              </i>
              <span>{c.hood.safety}
              </span>
            </button>
            <button type="button" className="uh-tb" role="tab" data-k="1" aria-selected="false" aria-label={c.hood.question2ItWorks}>
              <i>
                <b />
              </i>
              <span>{c.hood.fit}
              </span>
            </button>
            <button type="button" className="uh-tb" role="tab" data-k="2" aria-selected="false" aria-label={c.hood.question3ItProves}>
              <i>
                <b />
              </i>
              <span>{c.hood.accuracy}
              </span>
            </button>
            <button type="button" className="uh-tb" role="tab" data-k="3" aria-selected="false" aria-label={c.hood.question4YouStay}>
              <i>
                <b />
              </i>
              <span>{c.hood.control}
              </span>
            </button>
          </div>{" "}
          <p className="uh-k">
            <span>{c.hood.question}{" "}
              <b id="uhn">{"1"}
              </b>{" "}{c.run.of4}
            </span>
            <em>{c.hood.illustration}
            </em>
          </p>{" "}
          <div className="uh-hs">
            <div className="uh-h" data-k="0">
              <h3>{c.hood.itOnlyReads}
              </h3>
              <p className="uh-q">{c.hood.willItInterfereWith}
              </p>
            </div>
            <div className="uh-h" data-k="1">
              <h3>{c.hood.itWorksWithWhat}
              </h3>
              <p className="uh-q">{c.hood.ourMachinesAreOld}
              </p>
            </div>
            <div className="uh-h" data-k="2">
              <h3>{c.hood.itProvesItselfFirst}
              </h3>
              <p className="uh-q">{c.hood.howDoWeKnow}
              </p>
            </div>
            <div className="uh-h" data-k="3">
              <h3>{c.hood.youStayInCharge}
              </h3>
              <p className="uh-q">{c.hood.whoControlsItAnd}
              </p>
            </div>
          </div>{" "}
          <div className="uh-dgs" id="uhwf" role="img" aria-label={c.hood.sampleForEachQuestion}>
            <div className="uh-dg" data-k="0">
              <div className="uh-sm">
                <p className="uh-sh">
                  <b>{c.hood.airCompressor3Live}
                  </b>
                  <em className="uh-ro">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M5 7V5a3 3 0 0 1 6 0v2" />
                      <rect x="3.5" y="7" width="9" height="7" rx="1.5" />
                    </svg>{c.hood.readOnly}
                  </em>
                </p>
                <div className="uh-v3">
                  <div>
                    <span>{c.top.motor}
                    </span>
                    <b>{c.twin.s182}
                      <i>{c.twin.a}
                      </i>
                    </b>
                  </div>
                  <div>
                    <span>{c.hood.vibration}
                    </span>
                    <b>{c.twin.s21}
                      <i>{c.twin.mmS}
                      </i>
                    </b>
                  </div>
                  <div>
                    <span>{c.hood.outlet}
                    </span>
                    <b>{c.twin.s41}
                      <i>{c.twin.c}
                      </i>
                    </b>
                  </div>
                </div>
              </div>
            </div>
            <div className="uh-dg" data-k="1">
              <div className="uh-sm">
                <p className="uh-sh">
                  <b>{c.hood.connectedToThisTwin}
                  </b>
                </p>
                <ul className="uh-ac">
                  <li>
                    <span className="uh-ok">
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </span>{c.hood.newerPressPLC}
                    <em className="g">{c.hood.live}
                    </em>
                  </li>
                  <li>
                    <span className="uh-ok">
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </span>{c.hood.olderLatheAddOn}
                    <em className="g">{c.hood.live}
                    </em>
                  </li>
                  <li>
                    <span className="uh-ok">
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </span>{c.hood.maintenanceSystem}
                    <em className="g">{c.hood.linked}
                    </em>
                  </li>
                </ul>
              </div>
            </div>
            <div className="uh-dg" data-k="2">
              <div className="uh-sm">
                <p className="uh-sh">
                  <b>{c.hood.replayPast6Months}
                  </b>
                </p>
                <div className="uh-tl">
                  <i className="uh-w" style={{ "--x": "22%" }} />
                  <i className="uh-f" style={{ "--x": "30%" }} />
                  <i className="uh-w" style={{ "--x": "63%" }} />
                  <i className="uh-f" style={{ "--x": "71%" }} />
                </div>
                <div className="uh-mo">
                  <span>{c.hood.jul}
                  </span>
                  <span>{c.hood.aug}
                  </span>
                  <span>{c.hood.sep}
                  </span>
                  <span>{c.hood.oct}
                  </span>
                  <span>{c.hood.nov}
                  </span>
                  <span>{c.hood.dec}
                  </span>
                </div>
                <p className="uh-lg2">
                  <span>
                    <i className="uh-w" />{c.hood.twinWarning}
                  </span>
                  <span>
                    <i className="uh-f" />{c.hood.realFailure}
                  </span>
                </p>
              </div>
            </div>
            <div className="uh-dg" data-k="3">
              <div className="uh-sm">
                <p className="uh-sh">
                  <b>{c.hood.actionLogToday}
                  </b>
                </p>
                <ul className="uh-ac">
                  <li>
                    <span className="uh-ok">
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </span>{c.hood.inspectionBooked}
                    <em className="g">{c.hood.done}
                    </em>
                  </li>
                  <li>
                    <span className="uh-wt" />{c.hood.replaceMotor}
                    <em className="a">{c.hood.toApprove}
                    </em>
                  </li>
                  <li>
                    <span className="uh-no2" />{c.hood.changeAPLCSetting}
                    <em className="n">{c.hood.blocked}
                    </em>
                  </li>
                </ul>
              </div>
            </div>
          </div>{" "}
          <div className="uh-ps">
            <div className="uh-p" data-k="0">
              <div className="uh-r">
                <span>{c.hood.howTheTwinHandles}
                </span>
                <p>{c.hood.noItReadsFrom}
                </p>
              </div>
              <div className="uh-r uh-ut">
                <span>{c.hood.whatYourEngineersGet}
                </span>
                <p>{c.hood.readOnlyOPCUA}
                </p>
              </div>
            </div>
            <div className="uh-p" data-k="1">
              <div className="uh-r">
                <span>{c.hood.howTheTwinHandles}
                </span>
                <p>{c.hood.thatIsNormalNewer}
                </p>
              </div>
              <div className="uh-r uh-ut">
                <span>{c.hood.whatYourEngineersGet}
                </span>
                <p>{c.hood.standardIndustrialProtocolsYour}
                </p>
              </div>
            </div>
            <div className="uh-p" data-k="2">
              <div className="uh-r">
                <span>{c.hood.howTheTwinHandles}
                </span>
                <p>{c.hood.beforeAnyoneReliesOn}
                </p>
              </div>
              <div className="uh-r uh-ut">
                <span>{c.hood.whatYourEngineersGet}
                </span>
                <p>{c.hood.physicsRulesAndMachine}
                </p>
              </div>
            </div>
            <div className="uh-p" data-k="3">
              <div className="uh-r">
                <span>{c.hood.howTheTwinHandles}
                </span>
                <p>{c.hood.yourDataStaysIn}
                </p>
              </div>
              <div className="uh-r uh-ut">
                <span>{c.hood.whatYourEngineersGet}
                </span>
                <p>{c.hood.hostingOnAPlant}
                </p>
              </div>
            </div>
          </div>{" "}
          <div className="ctl uh-ctl">
            <button className="cb" type="button" data-d="-1" aria-label={c.hood.previousQuestion}>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 8H3M7 4L3 8l4 4" />
              </svg>
            </button>
            <button className="cb" type="button" id="uhpz" aria-label={c.run.pause}>
              <svg viewBox="0 0 16 16" fill="currentColor">
                <rect x="4" y="3.5" width="2.6" height="9" rx=".6" />
                <rect x="9.4" y="3.5" width="2.6" height="9" rx=".6" />
              </svg>
            </button>
            <button className="cb" type="button" data-d="1" aria-label={c.hood.nextQuestion}>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </button>
            <span className="of" id="uhof">{c.twin.s1Of4}
            </span>
          </div>{" "}
        </div>{" "}
        <a className="tl" href="#contact">
          <span>{c.hood.askHowATwin}
          </span>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>{" "}
      </div>{" "}
    </section>
  );
}
