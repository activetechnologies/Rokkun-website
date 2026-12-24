/* trust-and-security · mobile · section "data": the record's route. The record moves down the line as you scroll; a stop opens in a drawer.
   The stops' words come from the same list as the desktop journey (window.TS, 02-body-script.js); the rest live in src/content/pages/trust-and-security.ts. */
import { Drawer } from '@/components/shared/AboutDock';
import { content } from '@/content/pages/trust-and-security';
import { aboutPhone as t } from '@/content/site/about-phone';

const d = content.sections.data;

const stops = [d.yourSystems, d.whoCanReachIt, d.onALaptop, d.nearAnAITool, d.inTesting, d.backLive];
const steps = [[d.contain, d.ourIncidentTeamIsolates], [d.tellYou, d.youHearFromUs], [d.fixAndReport, d.weFixTheCause]];

export default function Data() {
  return (
    <section className="ab-band" id="data">
      <div className="ab-w">
        <div className="ab-head st-head" data-rv="">
          <div>
            <span className="ab-k eb">{d.followYourData}</span>
            <h2 className="ab-h2 h2">{d.whereYourDataGoes}</h2>
          </div>
          <p className="ab-intro st-lead">{d.oneCustomerRecordFrom}</p>
        </div>
        <p className="ts-lbl">{d.theJourneyOfOne}</p>
        <ol className="tm-rt" id="tmRt">
          {stops.map((name, i) => (
            <li key={name}>
              <button type="button" aria-haspopup="dialog">
                <i aria-hidden="true" />
                <span><small>{`0${i + 1}`}</small><b>{name}</b><em /></span>
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5" /></svg>
              </button>
            </li>
          ))}
          <li className="ln" aria-hidden="true"><i /><b><svg viewBox="0 0 16 16"><path d="M3 5c0-1 2.2-1.8 5-1.8S13 4 13 5s-2.2 1.8-5 1.8S3 6 3 5zM3 5v6c0 1 2.2 1.8 5 1.8s5-.8 5-1.8V5M3 8c0 1 2.2 1.8 5 1.8S13 9 13 8" /></svg></b></li>
        </ol>
        <div className="tm-in" data-rv="">
          <h3>{d.ifSomethingGoesWrong}</h3>
          <ol>
            {steps.map(([name, text], i) => <li key={name}><small>{`0${i + 1}`}</small><div><b>{name}</b><p>{text}</p></div></li>)}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function StopDrawer() {
  return (
    <Drawer id="tmDr" title={d.yourSystems} foot={
      <>
        <button type="button" className="tm-bk" id="tmBk">{t.previous}</button>
        <button type="button" className="btn" id="tmNx">
          <span className="btn-lb">{t.next}</span>
          <i aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></i>
        </button>
      </>
    }>
      <p className="tm-n">{d.stop} <b id="tmN">1</b> {d.of6}</p>
      <p className="tm-w" id="tmW" />
      <p className="ts-lbl">{d.whatProtectsIt}</p>
      <ul className="ts-ck" id="tmP" />
      <div className="tm-ck">
        <p className="ts-lbl">{d.whatYouCanCheck}</p>
        <b id="tmC" />
        <p>{d.askForItDuring}</p>
      </div>
    </Drawer>
  );
}
