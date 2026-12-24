/* build-ai-first-software · desktop · section "ready": four things AI-first means on the left, a sample of the chosen one on the right.
   Behaviour: assets/ds/st-software.js. */
import { content } from '@/content/pages/build-ai-first-software';

const { ready: r, offer: o, top } = content.sections;

function Rows({ rows }: { rows: [string, string][] }) {
  return <ul>{rows.map(([name, state]) => <li key={name}>{name}<s>{state}</s></li>)}</ul>;
}

const panels = [
  {
    name: r.aISpeedsUpThe, text: r.ourEngineersUseAI, flow: [r.aIDraftsCodeTests, r.aSeniorEngineerReviews, r.youGetSoftwareSooner],
    sample: <><p className="k">{r.release12}</p><Rows rows={[[r.aIDraftedCodeAnd, r.done], [r.reviewedByASenior, o.approved], [r.automatedTests, r.allPassed], [r.documentationUpdated, r.done]]} /></>,
  },
  {
    name: r.aIFeaturesYourPeople, text: r.plainEnglishSearchSummaries, flow: [r.peopleAskInPlain, r.documentsAndPhotosAre, r.predictionsAppearWhereDecisions],
    sample: (
      <>
        <p className="k">{r.searchYourOrders}</p>
        <div className="q"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.5" /><path d="M10.5 10.5 14 14" /></svg>{r.whichOrdersAreLate}</div>
        <p className="a">{r.threeOrdersAreLate}</p>
      </>
    ),
  },
  {
    name: r.aIAgentsDoRoutine, text: r.agentsDraftCheckAnd, flow: [r.anAgentDraftsThe, r.aPersonApprovesWhat, r.everyActionIsLogged],
    sample: <><p className="k">{r.agentDrafted}</p><p className="t">{r.refund120ToHarbour}</p><div className="btns"><span className="y">{top.approve}</span><span>{r.edit}</span></div></>,
  },
  {
    name: r.readyForMoreAI, text: r.secureConnectionsPermissionsAnd, flow: [r.secureAPIsFromThe, r.permissionsDefinedForEach, r.aFullRecordOf],
    sample: <><p className="k">{r.readyForWhatsNext}</p><Rows rows={[[r.cRMAndERP, r.connected], [r.permissions, r.setPerRole], [r.activityLog, r.everyAction], [r.aPIsForNewAgents, r.ready]]} /></>,
  },
];

export default function Ready() {
  return (
    <section className="sec" id="ready">
      <span className="sep" aria-hidden="true" />
      <div className="wrap">
        <div className="qhead st-head">
          <div>
            <p className="eb" data-rv="">{r.aIFirstExplained}</p>
            <h2 className="h2" data-rv="">{r.aIHelpsBuildYour}</h2>
          </div>
          <p className="st-lead" data-rv="">{r.weUseAITo}</p>
        </div>
        <div className="ql" data-pick="">
          <div>
            <div className="ql-list rk-pick" role="tablist" aria-orientation="vertical" aria-label={r.fourLayersOfAI}>
              {panels.map((p, i) => (
                <button key={p.name} type="button" role="tab" id={`ql-${i + 1}`} aria-selected={i === 0} aria-controls={`qlp-${i + 1}`} tabIndex={i === 0 ? 0 : -1}>
                  <small>{`0${i + 1}`}</small>
                  <span><b>{p.name}</b><em>{p.text}</em></span>
                </button>
              ))}
            </div>
          </div>
          <div className="ql-ps">
            {panels.map((p, i) => (
              <div key={p.name} className="ql-card" role="tabpanel" id={`qlp-${i + 1}`} aria-labelledby={`ql-${i + 1}`} hidden={i > 0}>
                <div className="ql-art"><div className="ql-ui" role="img" aria-label={`${o.sample}: ${p.name}`}>{p.sample}</div></div>
                <ol className="ql-flow">{p.flow.map((t, n) => <li key={t}><b>{`0${n + 1}`}</b>{t}</li>)}</ol>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
