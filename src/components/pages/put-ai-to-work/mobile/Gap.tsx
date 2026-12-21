/* put-ai-to-work · mobile · section "gap". Words live in src/content/pages/put-ai-to-work.ts. */
import { content } from '@/content/pages/put-ai-to-work';

const c = content.sections;

export default function Gap() {
  return (
    <section className="s gy" id="gap" data-ch="Why pilots stall">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.gap.whyPilotsStall}
          </span>
          <h2 className="h2 kt">{c.gap.mostAIThatWorks}
          </h2>
          <p className="ld rv">{c.gap.inDayToDay}
          </p>
        </div>{" "}
        <div className="dl2 rv" id="dl2" data-m="demo">{" "}
          <div className="sg2" role="group" aria-label={c.gap.show}>
            <button type="button" aria-pressed="true" data-v="demo">{c.gap.inTheDemo}
            </button>
            <button type="button" aria-pressed="false" data-v="live">{c.gap.onLiveWork}
            </button>
            <i aria-hidden="true" />
          </div>{" "}
          <p className="dl2-m">
            <span className="d">{c.gap.s12SampleCases}
            </span>
            <span className="l">{c.gap.everyDayEveryCase}
            </span>
          </p>{" "}
          <ol className="dl2-r">{" "}
            <li style={{ "--k": "0" }}>
              <span className="dmk">{c.gap.case1001}
              </span>
              <span className="dmv">{c.gap.correct}
              </span>
              <span className="lk2">{c.gap.inputs}
              </span>
              <span className="lv">{c.gap.aBlurryScanWith}
              </span>
            </li>{" "}
            <li style={{ "--k": "1" }}>
              <span className="dmk">{c.gap.case1002}
              </span>
              <span className="dmv">{c.gap.correct}
              </span>
              <span className="lk2">{c.gap.cases}
              </span>
              <span className="lv">{c.gap.aCustomerNobodyPlanned}
              </span>
            </li>{" "}
            <li style={{ "--k": "2" }}>
              <span className="dmk">{c.gap.case1003}
              </span>
              <span className="dmv">{c.gap.correct}
              </span>
              <span className="lk2">{c.gap.actions}
              </span>
              <span className="lv">{c.gap.overTheLimitWho}
              </span>
            </li>{" "}
            <li style={{ "--k": "3" }}>
              <span className="dmk">{c.gap.case1004}
              </span>
              <span className="dmv">{c.gap.correct}
              </span>
              <span className="lk2">{c.gap.cost}
              </span>
              <span className="lv">{c.gap.s312CasesADay}
              </span>
            </li>{" "}
            <li style={{ "--k": "4" }}>
              <span className="dmk">{c.gap.case1005}
              </span>
              <span className="dmv">{c.gap.correct}
              </span>
              <span className="lk2">{c.gap.owner}
              </span>
              <span className="lv">{c.gap.aWrongAnswerWhose}
              </span>
            </li>{" "}
          </ol>{" "}
          <p className="dl2-f">
            <span className="d">
              <b>{c.gap.s12Of12}
              </b>{" "}{c.gap.rightNobodyActedOn}
            </span>
            <span className="l">{c.gap.fiveQuestionsADemo}
            </span>
          </p>{" "}
        </div>{" "}
        <div className="st rv">
          <div>
            <b>{c.gap.s462}
            </b>
            <span>{c.gap.ofAIProofsOf2}
            </span>
          </div>
          <div>
            <b>{c.gap.s402}
            </b>
            <span>{c.gap.ofAgenticAIProjects2}
            </span>
          </div>
        </div>{" "}
        <p className="src rv">{c.gap.sources}{" "}
          <a href="https://www.spglobal.com/market-intelligence/en/news-insights/research/2025/10/generative-ai-shows-rapid-growth-but-yields-mixed-results">{c.gap.sPGlobal20252}
          </a>{" "}{"·"}{" "}
          <a href="https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027">{c.gap.gartner20252}
          </a>
        </p>{" "}
      </div>{" "}
    </section>
  );
}
