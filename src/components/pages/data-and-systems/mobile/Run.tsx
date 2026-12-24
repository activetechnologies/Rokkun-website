/* data-and-systems · mobile · section "run": the shared How we work section, with this page's two notes under it. */
import { content } from '@/content/pages/data-and-systems';
import { HowWeWorkMobile } from '@/components/shared/HowWeWork';
import { howWeWork } from '../howWeWork';

const c = content.sections;

export default function Run() {
  return (
    <HowWeWorkMobile {...howWeWork} intro={c.run.eachStepLeavesYou2}>
        <div className="xp rv">
          <button type="button" aria-expanded="false">{c.run.whatWeNeedFrom}
            <i className="pm" aria-hidden="true" />
          </button>
          <div className="cl">
            <div>
              <p className="xp-p">{c.run.accessToTheSystems2}{" "}
                <a className="rk-il" href="/ai-transformation/ai-strategy">{c.faq.aIStrategy}
                </a>{"."}
              </p>
            </div>
          </div>
        </div>{" "}
        <div className="xp rv">
          <button type="button" aria-expanded="false">{c.run.coveredInOtherStages}
            <i className="pm" aria-hidden="true" />
          </button>
          <div className="cl">
            <div>
              <p className="xp-p">{c.run.strategyAndGovernancePolicy2}{" "}
                <a className="rk-il" href="/ai-transformation/ai-strategy">{c.faq.aIStrategy}
                </a>{c.run.peopleTrainingAndAdoption}{" "}
                <a className="rk-il" href="/ai-transformation/run-and-scale">{c.run.runAndScale}
                </a>{"."}
              </p>
            </div>
          </div>
        </div>
    </HowWeWorkMobile>
  );
}
