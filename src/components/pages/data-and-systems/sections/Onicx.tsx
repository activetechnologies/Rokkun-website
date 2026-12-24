/* data-and-systems · the Rokkun ONICX stack: the three layers built in this stage, and the ones that come later. One request runs through the
   built layers while it is in view (assets/js/pages/data-and-systems/23-body-script.js, which finds each layer by its data-k). */
import type { CSSProperties, ReactNode } from 'react';
import type { Layout } from '@/components/shared/StudioSection';
import { content, requestSteps } from '@/content/pages/data-and-systems';

const c = content.sections.scope;
const { ready } = content.sections;

const ICONS: Record<string, ReactNode> = {
  Outcome: <path d="M3 15l4-5 3 3 6-7M12 6h4v4" />,
  'Decision layer': <><circle cx="5" cy="10" r="2" /><circle cx="15" cy="5" r="2" /><circle cx="15" cy="15" r="2" /><path d="M7 10h3l3-4M10 10l3 4" /></>,
  'Agents and workflows': <><rect x="3" y="3" width="6" height="6" /><rect x="11" y="11" width="6" height="6" /><path d="M9 6h3a2 2 0 0 1 2 2v3" /></>,
  Applications: <><rect x="3" y="4" width="14" height="12" /><path d="M3 8h14M6 6h.01M8 6h.01" /></>,
  'Context and knowledge': <path d="M4 4h5a2 2 0 0 1 2 2v11a2 2 0 0 0-2-2H4zM16 4h-3a2 2 0 0 0-2 2v11a2 2 0 0 1 2-2h3z" />,
  'Data and ontology': <><ellipse cx="10" cy="5" rx="6" ry="2.4" /><path d="M4 5v10c0 1.3 2.7 2.4 6 2.4s6-1.1 6-2.4V5M4 10c0 1.3 2.7 2.4 6 2.4s6-1.1 6-2.4" /></>,
  Integrations: <path d="M7 10V6M13 10V6M5 10h10v2a5 5 0 0 1-10 0zM10 17v2" />,
  Govern: <><path d="M10 3l6 2.5v4.5c0 3.5-2.6 6.2-6 7-3.4-.8-6-3.5-6-7V5.5z" /><path d="M7.5 10l1.8 1.8 3.4-3.6" /></>,
  Assure: <><path d="M15.5 8A6 6 0 0 0 5 6.2M4.5 12A6 6 0 0 0 15 13.8" /><path d="M5 3v3.2h3.2M15 17v-3.2h-3.2" /></>,
  Run: <path d="M3 10h3l2-5 4 10 2-5h3" />,
};

const key = [
  ['k-lit', c.builtHere, c.integrationsDataAndOntology],
  ['k-faint', c.comesInPutAI, c.theDecisionLayerAgents],
  ['k-faint', c.comesInRunAnd, c.governAssureRunAnd],
];

const Tile = ({ k }: { k: string }) => <span className="ox-t3"><svg viewBox="0 0 20 20" aria-hidden="true">{ICONS[k]}</svg></span>;

/** One layer. `k` is the name the script looks for, `d` its turn in the entrance. */
function Layer({ k, d, name, built }: { k: string; d: number; name: string; built?: boolean }) {
  return (
    <li className={`ox-c3 ${built ? 'ox-lit' : 'ox-faint'}`} data-k={k} style={{ '--d': d } as CSSProperties}>
      <Tile k={k} />
      <span className="ox-x3"><b>{name}</b></span>
    </li>
  );
}

export default function Onicx({ v }: { v: Layout }) {
  return (
    <div className={v === 'd' ? 'oxs oxg' : 'oxm oxg rv'} data-rv={v === 'd' ? '' : undefined}>
      <ul className="oxs-k">
        {key.map(([kind, name, text]) => <li key={name}><i className={kind} aria-hidden="true" /><div><b>{name}</b><span>{text}</span></div></li>)}
      </ul>
      <div className="oxs-g">
        <div className="ox-p3" data-say={JSON.stringify(requestSteps)}>
          <svg className="ox-w3" aria-hidden="true"><path className="ox-w3b" /><path className="ox-w3p" /><circle className="ox-w3d" r="4" /></svg>
          <div className="ox-o3 ox-faint" data-k="Outcome" style={{ '--d': 6 } as CSSProperties}><Tile k="Outcome" /><b>{c.outcomeLayer}</b><span>{c.comesInRunAnd}</span></div>
          <div className="ox-b3">
            <div className="ox-s3">
              <p className="ox-r3">{c.theWork} <span>{ready.putAIToWork}</span></p>
              <ol className="ox-g3">
                <Layer k="Decision layer" d={3} name={c.decisionLayer} />
                <Layer k="Agents and workflows" d={4} name={c.agentsAndWorkflows} />
                <Layer k="Applications" d={5} name={c.applications} />
              </ol>
              <div className="ox-gap3" />
              <p className="ox-r3 ox-r3f">{c.foundation} <span>{c.builtHere}</span></p>
              <ol className="ox-g3">
                <Layer k="Context and knowledge" d={0} name={c.contextAndKnowledge} built />
                <Layer k="Data and ontology" d={1} name={c.dataAndOntology} built />
                <Layer k="Integrations" d={2} name={c.integrations} built />
              </ol>
            </div>
            <div className="ox-ra3">
              <p className="ox-r3">{c.threeRails}</p>
              <ol className="ox-rl3">
                <Layer k="Govern" d={7} name={c.govern} />
                <Layer k="Assure" d={8} name={c.assure} />
                <Layer k="Run" d={9} name={c.run} />
              </ol>
            </div>
          </div>
          <p className="ox-st3"><i /><span>{' '}</span></p>
        </div>
      </div>
    </div>
  );
}
