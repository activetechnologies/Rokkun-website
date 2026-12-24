/* build-ai-first-software · What we build: the three sample screens, drawn finished. assets/ds/st-software.js plays the one in the
   open tab. */
import { content } from '@/content/pages/build-ai-first-software';

const { offer: o, top } = content.sections;

/** A customer portal: an order on its way, and a question AI answers. */
export function Portal() {
  const steps = [o.placed, o.confirmed, o.onItsWay, o.delivered];
  return (
    <div className="g1" role="img" aria-label={o.illustrationACustomerPortal}>
      <div className="g1-web">
        <div className="g1-bar"><i /><i /><i /><span>{o.portalYourcompanyCom}</span></div>
        <div className="g1-in">
          <p className="g1-k">{o.yourOrders}</p>
          <p className="g1-t">{o.order4821}</p>
          <ol className="g1-st">{steps.map((x, i) => <li key={x} className={i === 2 ? 'on cur' : i < 2 ? 'on' : undefined}>{x}</li>)}</ol>
          <div className="g1-ask"><span className="g-ai">{top.aI}</span><span>{o.canIChangeThe}</span></div>
          <p className="g1-ans">{o.yesAnyDayBefore} <em>{o.fromYourDeliveryPolicy}</em></p>
        </div>
      </div>
    </div>
  );
}

/** An approval board: one request moves from asked for to approved. */
export function Board() {
  return (
    <div className="g2" role="img" aria-label={o.illustrationAPurchaseApproval}>
      <div className="g2-h"><p>{o.purchaseApprovals}</p><span>{o.replaces3Spreadsheets}</span></div>
      <div className="g2-cols">
        <div className="g2-c">
          <p className="g2-ch">{o.requested}</p>
          <div className="g2-card"><b>{o.pO1183}</b><span>{o.officeSupplies860}</span></div>
        </div>
        <div className="g2-c">
          <p className="g2-ch">{o.inReview}</p>
          <div className="g2-card"><b>{o.pO1179}</b><span>{o.equipmentLease12500}</span></div>
        </div>
        <div className="g2-c">
          <p className="g2-ch">{o.approved}</p>
          <div className="g2-card g2-mv s3"><b>{o.pO1182}</b><span>{o.packaging4200}</span><em className="g2-ai">{o.aIRiskLow}</em><em className="g2-ok">{o.approved}</em></div>
          <div className="g2-card g2-dn"><b>{o.pO1175}</b><span>{o.courier1900}</span></div>
        </div>
      </div>
      <p className="g2-f"><span />{o.everyChangeLoggedAnd}</p>
    </div>
  );
}

/** An agent reads a contract, then waits for a person. */
export function Contract() {
  const lines = ['', 'h', '', 's', '', 'h', '', 's', '', 'h', '', 's'];
  const done = [o.read14Pages, o.flagged3Clauses, o.checkedAgainstYourTerms, o.draftedASummary];
  return (
    <div className="g3" role="img" aria-label={o.illustrationAnAIAgent}>
      <div className="g3-doc">
        <p className="g3-fn">{o.supplierContractPdf}</p>
        <div className="g3-ln">{lines.map((x, i) => <i key={i} className={x === 'h' ? 'h on' : x || undefined} />)}</div>
        <span className="g3-scan" />
      </div>
      <div className="g3-ag">
        <p className="g3-k"><span className="g-ai">{top.aI}</span>{o.contractReviewAgent}</p>
        <ul>{done.map((x) => <li key={x} className="on">{x}</li>)}</ul>
        <div className="g3-ap on"><span>{o.waitingForLegal}</span><b>{top.approve}</b></div>
        <p className="g3-u">{o.usageAndCostTracked}</p>
      </div>
    </div>
  );
}
