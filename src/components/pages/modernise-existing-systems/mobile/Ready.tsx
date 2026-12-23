/* modernise-existing-systems · mobile · section "ready". Words live in src/content/pages/modernise-existing-systems.ts. */
import { content } from '@/content/pages/modernise-existing-systems';

const c = content.sections;

export default function Ready() {
  return (
    <section className="s wh" id="ready" data-ch="Four options">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.ready.fourOptions}
          </span>
          <h2 className="h2 kt">{c.ready.notEveryOldSystem}
          </h2>
          <p className="ld rv">{c.ready.weLookAtEach}
          </p>
        </div>{" "}
        <p className="bn6-hint rv">{c.ready.tapAnOptionTo}
        </p>{" "}
        <div className="bn6" id="bn6" data-unique="">
          <button type="button" className="bn6-t bn6-keep" data-k="0" style={{ "--i": "0" }} aria-haspopup="dialog">
            <span className="bn6-v" aria-hidden="true">
              <span className="bn6-g">
                <i style={{ "--i": "0" }} />
                <i style={{ "--i": "1" }} />
                <i style={{ "--i": "2" }} />
                <i style={{ "--i": "3" }} />
                <i style={{ "--i": "4" }} />
                <i style={{ "--i": "5" }} />
              </span>
              <span className="bn6-ring" />
              <span className="bn6-ln" />
              <span className="bn6-ai">
                <i />{c.top.aI}
              </span>
              <span className="bn6-ct">{c.ready.wrappedNotChanged}
              </span>
            </span>{" "}
            <span className="bn6-tx">
              <small>{c.ready.s01Retain}
              </small>
              <b>{c.signs.keepAndConnect}
              </b>
              <em>{c.ready.theSystemStaysAn}
              </em>
            </span>
            <span className="bn6-pm" aria-hidden="true" />
          </button>
          <button type="button" className="bn6-t bn6-stage" data-k="1" style={{ "--i": "1" }} aria-haspopup="dialog">
            <span className="bn6-v" aria-hidden="true">
              <span className="bn6-g">
                <i style={{ "--i": "0" }} />
                <i style={{ "--i": "1" }} />
                <i style={{ "--i": "2" }} />
                <i style={{ "--i": "3" }} />
                <i style={{ "--i": "4" }} />
                <i style={{ "--i": "5" }} />
              </span>
              <span className="bn6-ct">{c.ready.onePartAtA}
              </span>
            </span>{" "}
            <span className="bn6-tx">
              <small>{c.ready.s02Refactor}
              </small>
              <b>{c.signs.moderniseInStages}
              </b>
              <em>{c.ready.partsMoveToThe}
              </em>
            </span>
            <span className="bn6-pm" aria-hidden="true" />
          </button>
          <button type="button" className="bn6-t bn6-repl" data-k="2" style={{ "--i": "2" }} aria-haspopup="dialog">
            <span className="bn6-v" aria-hidden="true">
              <span className="bn6-g">
                <i style={{ "--i": "0" }} />
                <i style={{ "--i": "1" }} />
                <i style={{ "--i": "2" }} />
                <i style={{ "--i": "3" }} />
                <i style={{ "--i": "4" }} />
                <i style={{ "--i": "5" }} />
              </span>
              <span className="bn6-ct">{c.ready.allAtOnce}
              </span>
            </span>{" "}
            <span className="bn6-tx">
              <small>{c.ready.s03Rebuild}
              </small>
              <b>{c.ready.replace}
              </b>
              <em>{c.ready.rebuiltAsYourOwn}
              </em>
            </span>
            <span className="bn6-pm" aria-hidden="true" />
          </button>
          <button type="button" className="bn6-t bn6-ret" data-k="3" style={{ "--i": "3" }} aria-haspopup="dialog">
            <span className="bn6-v" aria-hidden="true">
              <span className="bn6-g">
                <i style={{ "--i": "0" }} />
                <i style={{ "--i": "1" }} />
                <i style={{ "--i": "2" }} />
                <i style={{ "--i": "3" }} />
                <i style={{ "--i": "4" }} />
                <i style={{ "--i": "5" }} />
              </span>
              <span className="bn6-arc">
                <i />
              </span>
              <span className="bn6-ct">{c.ready.archivedThenOff}
              </span>
            </span>{" "}
            <span className="bn6-tx">
              <small>{c.ready.s04Retire}
              </small>
              <b>{c.ready.retire}
              </b>
              <em>{c.ready.switchedOffTheData}
              </em>
            </span>
            <span className="bn6-pm" aria-hidden="true" />
          </button>
        </div>{" "}
        <template id="bn6s0">
          <div className="bn6-sh">
            <p className="bn6-st">
              <span>{c.ready.retain}
              </span>{c.ready.option01Of04}
            </p>
            <p className="bn6-sd">{c.ready.leaveTheSystemAs}
            </p>{" "}
            <div className="op9 bn6-sk" data-m="keep" aria-hidden="true">
              <div className="op9-cv">
                <p className="op9-h">
                  <span>{c.ready.orderSystemIllustration}
                  </span>
                  <b className="op9-st">{c.ready.theSystemStaysAn}
                  </b>
                </p>{" "}
                <div className="op9-sy">
                  <span className="op9-ring">{c.ready.aPILayer}
                  </span>
                  <div className="op9-g">
                    <span className="op9-t" style={{ "--i": "0" }}>{c.offer.orders}
                    </span>
                    <span className="op9-t" style={{ "--i": "1" }}>{c.offer.billing}
                    </span>
                    <span className="op9-t" style={{ "--i": "2" }}>{c.top.reports}
                    </span>
                    <span className="op9-t" style={{ "--i": "3" }}>{c.offer.customers}
                    </span>
                    <span className="op9-t" style={{ "--i": "4" }}>{c.ready.stock}
                    </span>
                    <span className="op9-t" style={{ "--i": "5" }}>{c.ready.users}
                    </span>
                  </div>
                  <span className="op9-arc">{c.ready.archive}
                  </span>
                </div>{" "}
                <p className="op9-ft">
                  <span className="op9-ai">
                    <i />{c.ready.aIAgentConnected}
                  </span>
                  <span className="op9-cnt">
                    <b>{"0"}
                    </b>{" "}{c.ready.of6OnNew}
                  </span>
                </p>
              </div>
            </div>{" "}
            <p className="bn6-sf">
              <span>{c.ready.usuallyAnswers}
              </span>
              <em>{c.signs.aICantConnect}
              </em>
            </p>{" "}
            <a className="tl" href="#contact">
              <span>{c.ready.askWhichOptionFits}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </template>
        <template id="bn6s1">
          <div className="bn6-sh">
            <p className="bn6-st">
              <span>{c.ready.refactor}
              </span>{c.ready.option02Of04}
            </p>
            <p className="bn6-sd">{c.ready.rebuildItOnePiece}
            </p>{" "}
            <div className="op9 bn6-sk" data-m="stage" aria-hidden="true">
              <div className="op9-cv">
                <p className="op9-h">
                  <span>{c.ready.orderSystemIllustration}
                  </span>
                  <b className="op9-st">{c.ready.partsMoveToThe}
                  </b>
                </p>{" "}
                <div className="op9-sy">
                  <span className="op9-ring">{c.ready.aPILayer}
                  </span>
                  <div className="op9-g">
                    <span className="op9-t" style={{ "--i": "0" }}>{c.offer.orders}
                    </span>
                    <span className="op9-t" style={{ "--i": "1" }}>{c.offer.billing}
                    </span>
                    <span className="op9-t" style={{ "--i": "2" }}>{c.top.reports}
                    </span>
                    <span className="op9-t" style={{ "--i": "3" }}>{c.offer.customers}
                    </span>
                    <span className="op9-t" style={{ "--i": "4" }}>{c.ready.stock}
                    </span>
                    <span className="op9-t" style={{ "--i": "5" }}>{c.ready.users}
                    </span>
                  </div>
                  <span className="op9-arc">{c.ready.archive}
                  </span>
                </div>{" "}
                <p className="op9-ft">
                  <span className="op9-ai">
                    <i />{c.ready.aIAgentConnected}
                  </span>
                  <span className="op9-cnt">
                    <b>{"0"}
                    </b>{" "}{c.ready.of6OnNew}
                  </span>
                </p>
              </div>
            </div>{" "}
            <p className="bn6-sf">
              <span>{c.ready.usuallyAnswers}
              </span>
              <em>{c.signs.everyChangeIsSlow}
              </em>
              <em>{c.signs.outOfSupport}
              </em>
            </p>{" "}
            <a className="tl" href="#contact">
              <span>{c.ready.askWhichOptionFits}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </template>
        <template id="bn6s2">
          <div className="bn6-sh">
            <p className="bn6-st">
              <span>{c.offer.rebuild}
              </span>{c.ready.option03Of04}
            </p>
            <p className="bn6-sd">{c.ready.rebuildItAsYour}
            </p>{" "}
            <div className="op9 bn6-sk" data-m="repl" aria-hidden="true">
              <div className="op9-cv">
                <p className="op9-h">
                  <span>{c.ready.orderSystemIllustration}
                  </span>
                  <b className="op9-st">{c.ready.rebuiltAsYourOwn}
                  </b>
                </p>{" "}
                <div className="op9-sy">
                  <span className="op9-ring">{c.ready.aPILayer}
                  </span>
                  <div className="op9-g">
                    <span className="op9-t" style={{ "--i": "0" }}>{c.offer.orders}
                    </span>
                    <span className="op9-t" style={{ "--i": "1" }}>{c.offer.billing}
                    </span>
                    <span className="op9-t" style={{ "--i": "2" }}>{c.top.reports}
                    </span>
                    <span className="op9-t" style={{ "--i": "3" }}>{c.offer.customers}
                    </span>
                    <span className="op9-t" style={{ "--i": "4" }}>{c.ready.stock}
                    </span>
                    <span className="op9-t" style={{ "--i": "5" }}>{c.ready.users}
                    </span>
                  </div>
                  <span className="op9-arc">{c.ready.archive}
                  </span>
                </div>{" "}
                <p className="op9-ft">
                  <span className="op9-ai">
                    <i />{c.ready.aIAgentConnected}
                  </span>
                  <span className="op9-cnt">
                    <b>{"0"}
                    </b>{" "}{c.ready.of6OnNew}
                  </span>
                </p>
              </div>
            </div>{" "}
            <p className="bn6-sf">
              <span>{c.ready.usuallyAnswers}
              </span>
              <em>{c.signs.outOfSupport}
              </em>
              <em>{c.signs.payingForAPoor}
              </em>
            </p>{" "}
            <a className="tl" href="#contact">
              <span>{c.ready.askWhichOptionFits}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </template>
        <template id="bn6s3">
          <div className="bn6-sh">
            <p className="bn6-st">
              <span>{c.ready.retire}
              </span>{c.ready.option04Of04}
            </p>
            <p className="bn6-sd">{c.ready.switchItOffAnd}
            </p>{" "}
            <div className="op9 bn6-sk" data-m="ret" aria-hidden="true">
              <div className="op9-cv">
                <p className="op9-h">
                  <span>{c.ready.orderSystemIllustration}
                  </span>
                  <b className="op9-st">{c.ready.switchedOffTheData}
                  </b>
                </p>{" "}
                <div className="op9-sy">
                  <span className="op9-ring">{c.ready.aPILayer}
                  </span>
                  <div className="op9-g">
                    <span className="op9-t" style={{ "--i": "0" }}>{c.offer.orders}
                    </span>
                    <span className="op9-t" style={{ "--i": "1" }}>{c.offer.billing}
                    </span>
                    <span className="op9-t" style={{ "--i": "2" }}>{c.top.reports}
                    </span>
                    <span className="op9-t" style={{ "--i": "3" }}>{c.offer.customers}
                    </span>
                    <span className="op9-t" style={{ "--i": "4" }}>{c.ready.stock}
                    </span>
                    <span className="op9-t" style={{ "--i": "5" }}>{c.ready.users}
                    </span>
                  </div>
                  <span className="op9-arc">{c.ready.archive}
                  </span>
                </div>{" "}
                <p className="op9-ft">
                  <span className="op9-ai">
                    <i />{c.ready.aIAgentConnected}
                  </span>
                  <span className="op9-cnt">
                    <b>{"0"}
                    </b>{" "}{c.ready.of6OnNew}
                  </span>
                </p>
              </div>
            </div>{" "}
            <p className="bn6-sf">
              <span>{c.ready.usuallyAnswers}
              </span>
              <em>{c.signs.payingForAPoor}
              </em>
            </p>{" "}
            <a className="tl" href="#contact">
              <span>{c.ready.askWhichOptionFits}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </template>{" "}
        <p className="op8-n rv">{c.ready.youllKnowWhichOption2}{" "}
          <a className="rk-il" href="https://learn.microsoft.com/en-us/azure/app-modernization-guidance/plan/the-6-rs-of-application-modernization" target="_blank" rel="noopener">{c.ready.microsofts6RsOf}{" "}
            <span className="nwr8">{c.ready.modernisation}
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 2.5h5.5V8M9.5 2.5 3 9" />
              </svg>
            </span>
          </a>{"."}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
