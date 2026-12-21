/* digital-twin-physical-assets · mobile · section "top". Words live in src/content/pages/digital-twin-physical-assets.ts. */
import { content } from '@/content/pages/digital-twin-physical-assets';

const c = content.sections;

export default function Top() {
  return (
    <section className="hx" id="top" data-ch="Start">{" "}
      <div className="w hx-in">{" "}
        <span className="eb">{c.top.digitalTwinForPhysical}
        </span>{" "}
        <h1>
          <i>{c.top.yourPlantOnScreen}
          </i>
          <i>{c.top.everyChangeTested}
          </i>
        </h1>{" "}
        <p className="ld">{c.top.aDigitalTwinIs}
        </p>{" "}
        <div className="cta">
          <a className="btn" href="#contact">
            <span className="btn-lb">{c.top.discussYourProject}
            </span>
            <i aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </i>
          </a>
        </div>{" "}
        <div className="lpc" id="lpc" aria-label={c.top.illustrationAirCompressor3}>{" "}
          <div className="lpc-h">
            <div>
              <span>{c.top.sample}
              </span>
              <b>{c.top.airCompressor3Live}
              </b>
            </div>
            <em>
              <i />
              <span>{c.hood.live}
              </span>
            </em>
          </div>{" "}
          <p className="lpc-k">
            <b>{c.top.synced2sAgo}
            </b>
          </p>{" "}
          <ul className="lpc-l" id="lpl">
            <li data-c="">
              <div className="nm">
                <b>{c.top.powerPerUnit}
                </b>
                <small>{c.top.now}
                </small>
              </div>
              <span className="tg2">
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
                <span>{c.top.s042KWh}
                </span>
              </span>
            </li>
            <li data-c="hold">
              <div className="nm">
                <b>{c.top.bearingAlarmExpected}
                </b>
                <small>{c.top.forecast}
                </small>
              </div>
              <span className="tg2">
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
                <span>{c.top.in9Days}
                </span>
              </span>
            </li>
            <li data-c="ok">
              <div className="nm">
                <b>{c.top.run8FasterOn}
                </b>
                <small>{c.top.whatIf}
                </small>
              </div>
              <span className="tg2">
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
                <span>{c.top.s6Output}
                </span>
              </span>
            </li>
          </ul>{" "}
        </div>{" "}
      </div>{" "}
      <div className="fb">{" "}
        <div className="rv" style={{ "--i": "0" }}>
          <span>{c.top.howLong}
          </span>
          <b>{c.top.weeksToMonths}{" "}
            <small>{c.top.forAFirstTwin}
            </small>
          </b>
        </div>
        <div className="rv" style={{ "--i": "1" }}>
          <span>{c.top.howItsPriced}
          </span>
          <b>{c.top.fixedFee}{" "}
            <small>{c.top.forAnAgreedScope}
            </small>
          </b>
        </div>
        <div className="rv" style={{ "--i": "2" }}>
          <span>{c.top.whereItStarts}
          </span>
          <b>{c.top.oneMachine}{" "}
            <small>{c.top.orLineWhereThe}
            </small>
          </b>
        </div>
        <div className="rv" style={{ "--i": "3" }}>
          <span>{c.top.whatYouOwn}
          </span>
          <b>{c.top.yourData}{" "}
            <small>{c.top.alwaysTheTwinIs}
            </small>
          </b>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
