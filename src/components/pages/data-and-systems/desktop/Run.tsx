/* data-and-systems · desktop · section "run": the shared How we work section, with this page's two notes under it. */
import { content } from '@/content/pages/data-and-systems';
import { HowWeWorkDesktop } from '@/components/shared/HowWeWork';
import { howWeWork } from '../howWeWork';

const c = content.sections;

export default function Run() {
  return (
    <HowWeWorkDesktop {...howWeWork} under>
        <div className="notes" data-rv="">{" "}
          <div>
            <h4>{c.run.whatWeNeedFrom}
            </h4>
            <p>{c.run.accessToTheSystems}
            </p>
          </div>{" "}
          <div>
            <h4>{c.run.coveredInOtherStages}
            </h4>
            <p>{c.run.strategyAndGovernancePolicy}
            </p>
          </div>{" "}
        </div>
    </HowWeWorkDesktop>
  );
}
