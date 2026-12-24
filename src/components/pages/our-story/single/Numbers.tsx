/* our-story · single · section "numbers". Words live in src/content/pages/our-story.ts. */
import { content } from '@/content/pages/our-story';

const c = content.sections;

export default function Numbers() {
  return (
    <section className="ab-band os-band" id="numbers">{" "}
      <div className="ab-w">{" "}
        <div className="ab-head st-head" data-rv="">
          <div>
            <span className="ab-k eb">{c.numbers.inNumbers}
            </span>
            <h2 className="ab-h2 h2">{c.numbers.aRecordBuiltOne}
            </h2>
          </div>
          <p className="ab-intro st-lead">{c.numbers.steadyGrowthLongRelationships}
          </p>
        </div>{" "}
        <div className="os-rec">{" "}
          <div className="rc-y" data-rv="">{" "}
            <p className="rc-top">
              <span>{c.numbers.since2008}
              </span>
              <span>{c.numbers.bengaluruIndia}
              </span>
            </p>{" "}
            <p className="rc-big">
              <span data-to="19">{c.numbers.s19}
              </span>
              <em>{c.numbers.yearsOf}
                <br />{c.numbers.engineering}
              </em>
            </p>{" "}
            <p className="rc-yl">{c.numbers.softwareProductAndData}
            </p>{" "}
            <div className="rc-ru" aria-hidden="true">
              <div className="rc-tk">
                <i style={{ "--k": "0" }} />
                <i style={{ "--k": "1" }} />
                <i style={{ "--k": "2" }} />
                <i style={{ "--k": "3" }} />
                <i style={{ "--k": "4" }} />
                <i style={{ "--k": "5" }} />
                <i style={{ "--k": "6" }} />
                <i style={{ "--k": "7" }} />
                <i style={{ "--k": "8" }} />
                <i style={{ "--k": "9" }} />
                <i style={{ "--k": "10" }} />
                <i style={{ "--k": "11" }} />
                <i style={{ "--k": "12" }} />
                <i style={{ "--k": "13" }} />
                <i style={{ "--k": "14" }} />
                <i style={{ "--k": "15" }} />
                <i style={{ "--k": "16" }} />
                <i style={{ "--k": "17" }} />
                <i style={{ "--k": "18" }} />
                <i style={{ "--k": "19" }} />
                <b className="rc-dot" />
              </div>{" "}
              <div className="rc-ends">
                <span>
                  <b>{c.numbers.s2008}
                  </b>{c.numbers.firstClientProject}
                </span>
                <span>
                  <b>{c.numbers.today}
                  </b>{c.numbers.appliedAIInProduction}
                </span>
              </div>
            </div>{" "}
          </div>{" "}
          <ul className="rc-l" data-st="">
            <li>
              <b>
                <span data-to="100">{c.numbers.s100}
                </span>
                <em>{"+"}
                </em>
              </b>
              <span className="rc-t">{c.numbers.engineersAndPMs}
              </span>
              <span className="rc-d">{c.numbers.s40OfThemIn}
              </span>
            </li>
            <li>
              <b>
                <span data-to="120">{c.numbers.s120}
                </span>
                <em>{"+"}
                </em>
              </b>
              <span className="rc-t">{c.numbers.companiesServed}
              </span>
              <span className="rc-d">{c.numbers.fromBootstrappedStartupsTo}
              </span>
            </li>
            <li>
              <b>
                <span data-to="8">{"8"}
                </span>
                <em>{"+"}
                </em>
              </b>
              <span className="rc-t">{c.numbers.countries}
              </span>
              <span className="rc-d">{c.numbers.clientsAcrossTheUS}
              </span>
            </li>
            <li>
              <b>
                <span data-to="37">{c.numbers.s37}
                </span>
                <em>{" "}{c.numbers.mo}
                </em>
              </b>
              <span className="rc-t">{c.numbers.averageClientRelationship}
              </span>
              <span className="rc-d">{c.numbers.howLongClientsStay}
              </span>
            </li>
            <li>
              <b>
                <span>{c.numbers.s92}
                </span>
                <em>{c.numbers.s10}
                </em>
              </b>
              <span className="rc-t">{c.numbers.clientRating}
              </span>
              <span className="rc-d">{c.numbers.fromOurLatestClient}
              </span>
            </li>
          </ul>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
