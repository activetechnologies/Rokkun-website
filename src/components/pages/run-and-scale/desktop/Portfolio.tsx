/* run-and-scale · desktop · section "portfolio". Words live in src/content/pages/run-and-scale.ts. */
import { content } from '@/content/pages/run-and-scale';

const c = content.sections;

export default function Portfolio() {
  return (
    <section className="sec grey" id="portfolio">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="head">
          <div style={{ "maxWidth": "700px" }}>
            <p className="eb" data-rv="">{c.portfolio.prove}
            </p>
            <h2 className="h2" data-rv="">{c.portfolio.isTheReturnGrowing}
            </h2>
          </div>{" "}
          <p data-rv="">{c.portfolio.everySystemOnThe}
          </p>
        </div>{" "}
        <div className="th" data-rv="">
          <span>
            <small>{"01"}
            </small>{c.portfolio.baselineSet}
            <em>{c.portfolio.aIStrategy}
            </em>
          </span>
          <i aria-hidden="true" />
          <span>
            <small>{"03"}
            </small>{c.portfolio.returnProved}
            <em>{c.layer.putAIToWork}
            </em>
          </span>
          <i aria-hidden="true" />
          <span className="on">
            <small>{"04"}
            </small>{c.portfolio.returnTrackedAndGrown}
            <em>{c.top.runAndScale}
            </em>
          </span>
        </div>{" "}
        <div className="po card" id="po" aria-label={c.portfolio.illustrationAPortfolioOf}>{" "}
          <div className="po-top">
            <p className="sc-h" style={{ "margin": "0" }}>
              <span>
                <b>{c.portfolio.portfolioScorecard}
                </b>{" "}{c.portfolio.examplePortfolio}
              </span>
            </p>{" "}
            <div className="po-rv" role="tablist" aria-label={c.portfolio.review}>
              <button role="tab" aria-selected="false" data-r="0">{c.portfolio.review1}
              </button>
              <button role="tab" aria-selected="false" data-r="1">{"2"}
              </button>
              <button role="tab" aria-selected="false" data-r="2">{"3"}
              </button>
              <button role="tab" aria-selected="false" data-r="3">{"4"}
              </button>
              <button role="tab" aria-selected="false" data-r="4">{"5"}
              </button>
              <button role="tab" aria-selected="true" data-r="5">{"6"}
              </button>
            </div>
            <em className="po-il">{c.gap.illustration}
            </em>
          </div>{" "}
          <div className="po-hd" aria-hidden="true">
            <span>{c.portfolio.useCase}
            </span>
            <span>{c.portfolio.costPerCorrectOutcome}
            </span>
            <span>{c.portfolio.accuracy}
            </span>
            <span>{c.portfolio.autonomy}
            </span>
            <span>{c.portfolio.next}
            </span>
          </div>{" "}
          <ol className="po-l">
            <li data-c="[100, 94, 87, 81, 76, 72]" data-t="[1, 1, 2, 2, 2, 2]" style={{ "--i": "0" }}>
              <div className="po-u">
                <b>{c.top.customerOnboarding}
                </b>
                <small>{c.portfolio.fintechOperations}
                </small>
              </div>
              <div className="po-sp">
                <span className="po-sv">
                  <svg viewBox="0 0 200 44" preserveAspectRatio="none">
                    <line className="bl" x1="0" y1="8" x2="200" y2="8" />
                    <path className="ar" d="" />
                    <path className="ln" d="" />
                  </svg>
                  <i className="po-dt" />
                </span>
                <span className="po-v">{c.portfolio.baseline}
                </span>
              </div>
              <div className="po-a">
                <span className="ac-up">{"↑"}
                </span>{c.portfolio.up}
              </div>
              <div className="po-t">
                <span className="mt">
                  <i />
                  <i />
                  <i />
                </span>
                <small>{c.top.actsWithinLimits}
                </small>
              </div>
              <div className="po-n">{c.portfolio.extendToASecond}
              </div>
            </li>
            <li data-c="[100, 97, 91, 86, 83, 79]" data-t="[1, 1, 1, 1, 1, 1]" style={{ "--i": "1" }}>
              <div className="po-u">
                <b>{c.top.qualityInspection}
                </b>
                <small>{c.top.manufacturing}
                </small>
              </div>
              <div className="po-sp">
                <span className="po-sv">
                  <svg viewBox="0 0 200 44" preserveAspectRatio="none">
                    <line className="bl" x1="0" y1="8" x2="200" y2="8" />
                    <path className="ar" d="" />
                    <path className="ln" d="" />
                  </svg>
                  <i className="po-dt" />
                </span>
                <span className="po-v">{c.portfolio.baseline}
                </span>
              </div>
              <div className="po-a">
                <span className="ac-up">{"↑"}
                </span>{c.portfolio.up}
              </div>
              <div className="po-t">
                <span className="mt">
                  <i />
                  <i />
                  <i />
                </span>
                <small>{c.top.actsWithApproval}
                </small>
              </div>
              <div className="po-n">{c.portfolio.addPlant3}
              </div>
            </li>
            <li data-c="[100, 95, 92, 98, 91, 87]" data-t="[1, 1, 1, 0, 0, 1]" style={{ "--i": "2" }}>
              <div className="po-u">
                <b>{c.top.referralIntake}
                </b>
                <small>{c.portfolio.healthcare}
                </small>
              </div>
              <div className="po-sp">
                <span className="po-sv">
                  <svg viewBox="0 0 200 44" preserveAspectRatio="none">
                    <line className="bl" x1="0" y1="8" x2="200" y2="8" />
                    <path className="ar" d="" />
                    <path className="ln" d="" />
                  </svg>
                  <i className="po-dt" />
                </span>
                <span className="po-v">{c.portfolio.baseline}
                </span>
              </div>
              <div className="po-a">
                <span className="ac-steady">{"→"}
                </span>{c.portfolio.steady}
              </div>
              <div className="po-t">
                <span className="mt">
                  <i />
                  <i />
                  <i />
                </span>
                <small>{c.top.actsWithApproval}
                </small>
              </div>
              <div className="po-n">{c.portfolio.retestThenWidenLimits}
              </div>
            </li>
            <li data-c="[100, 98, 95, 96, 92, 90]" data-t="[0, 1, 1, 1, 1, 1]" style={{ "--i": "3" }}>
              <div className="po-u">
                <b>{c.top.leaseEnquiries}
                </b>
                <small>{c.portfolio.realEstate}
                </small>
              </div>
              <div className="po-sp">
                <span className="po-sv">
                  <svg viewBox="0 0 200 44" preserveAspectRatio="none">
                    <line className="bl" x1="0" y1="8" x2="200" y2="8" />
                    <path className="ar" d="" />
                    <path className="ln" d="" />
                  </svg>
                  <i className="po-dt" />
                </span>
                <span className="po-v">{c.portfolio.baseline}
                </span>
              </div>
              <div className="po-a">
                <span className="ac-up">{"↑"}
                </span>{c.portfolio.up}
              </div>
              <div className="po-t">
                <span className="mt">
                  <i />
                  <i />
                  <i />
                </span>
                <small>{c.top.actsWithApproval}
                </small>
              </div>
              <div className="po-n">{c.portfolio.reviewRoutingCost}
              </div>
            </li>
          </ol>{" "}
          <p className="po-f" id="poF">{c.portfolio.referralIntakeSteppedBack}
          </p>{" "}
        </div>{" "}
        <div className="po-b">{" "}
          <div className="tiers" data-stagger="">
            <p className="tiers-h">{c.portfolio.howAutonomyIsEarned}
            </p>
            <div>
              <span className="mt s0">
                <i />
                <i />
                <i />
              </span>
              <b>{c.top.suggests}
              </b>
              <small>{c.portfolio.aIDraftsAPerson}
              </small>
            </div>
            <div>
              <span className="mt s1">
                <i />
                <i />
                <i />
              </span>
              <b>{c.top.actsWithApproval}
              </b>
              <small>{c.portfolio.aIActsOnceA}
              </small>
            </div>
            <div>
              <span className="mt s2">
                <i />
                <i />
                <i />
              </span>
              <b>{c.top.actsWithinLimits}
              </b>
              <small>{c.portfolio.routineCasesGoThrough}
              </small>
            </div>
            <p className="tiers-n">{c.portfolio.aSystemMovesUp}
            </p>
          </div>{" "}
          <div className="rvw">
            <p className="tiers-h">{c.portfolio.whatWeReviewWith}
            </p>
            <ul>
              <li>
                <span className="okc">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.top.costPerCorrectOutcome}
              </li>
              <li>
                <span className="okc">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.portfolio.accuracyAndCorrections}
              </li>
              <li>
                <span className="okc">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.portfolio.adoptionByEachTeam}
              </li>
              <li>
                <span className="okc">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.portfolio.incidentsAndSLAPerformance}
              </li>
              <li>
                <span className="okc">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.portfolio.nextCandidateUseCases}
              </li>
            </ul>
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
