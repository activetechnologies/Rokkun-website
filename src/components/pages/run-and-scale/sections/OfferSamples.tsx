/* run-and-scale · What we do: the three samples, each on a white card. They are complete as written here; assets/js/pages/run-and-scale/studio.js
   plays each one when it comes into view. */
import { content } from '@/content/pages/run-and-scale';

const { build: b, offer: o, top } = content.sections;

/** Governance: a payment above the agent's limit waits for a person. */
export function Registry() {
  const rows = [[o.supplierPaymentsAgent, o.financeActsWithinLimits, o.limit10000], [o.claimsTriageAgent, o.insuranceOperationsActsWith, o.limit2500], [top.helpdeskAgent, o.otherVendorGoverned, o.readOnly]];
  return (
    <figure className="rs-sm rs-sm-g" data-sample="registry">
      <figcaption>{o.agentRegistrySample}</figcaption>
      <ul>{rows.map(([name, note, limit], i) => <li className={i === 0 ? 'on' : undefined} key={name}><span><b>{name}</b><small>{note}</small></span><em>{limit}</em></li>)}</ul>
      <p className="rs-sm-q"><span>{o.paySupplier} <b>{o.s12400}</b></span><em data-wait={o.aboveLimitWaits} data-check={o.checkingLimit} data-ok={o.approvedByFinance}>{o.aboveLimitWaits}</em></p>
    </figure>
  );
}

/** Rollout: each team goes through the same three stages, and the later ones reuse what is there. */
export function Rollout() {
  const teams = [[o.procurement], [o.finance, o.reusesTheERPConnector], [top.customerService, o.reusesThePlatformAnd]];
  return (
    <figure className="rs-sm rs-sm-r" data-sample="rollout">
      <figcaption>{o.teamByTeamRollout}</figcaption>
      <p className="rs-sm-h"><span>{o.team}</span><span>{b.shadow}</span><span>{b.assist}</span><span>{top.live}</span></p>
      <ul>{teams.map(([name, note]) => <li key={name}><b>{name}</b><i /><i /><i />{note && <small>{note}</small>}</li>)}</ul>
    </figure>
  );
}

/** Operations: corrections rise after a form changes, and a tested fix brings them down. */
export function Corrections() {
  return (
    <figure className="rs-sm rs-sm-c" data-sample="corrections">
      <figcaption>{o.referralIntakeCorrectionRate}</figcaption>
      <svg viewBox="0 0 280 96" aria-hidden="true">
        <path className="ax" d="M0 88H280" />
        <path className="ln" pathLength="1" d="M0 70 L40 68 L80 71 L120 66 L150 30 L170 26 L200 52 L240 74 L280 80" />
        <circle className="al" cx="150" cy="30" r="4" />
        <circle className="fx" cx="200" cy="52" r="4" />
      </svg>
      <p className="rs-sm-l"><span className="al">{o.formChangedOwnerAlerted}</span><span className="fx">{o.fixTestedAndReleased}</span></p>
    </figure>
  );
}
