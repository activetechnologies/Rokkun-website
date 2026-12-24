/* digital-twin-physical-assets · mobile · section "size". Words live in src/content/pages/digital-twin-physical-assets.ts. */
import { content } from '@/content/pages/digital-twin-physical-assets';

const c = content.sections;

export default function Size() {
  return (
    <section className="s wh" id="size" data-ch="Built for your size">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.size.builtForYourSize}
          </span>
          <h2 className="h2 kt">{c.size.sizedForHowMid}
          </h2>
          <p className="ld rv st-lead">{c.size.bigTwinSoftwareAssumes}
          </p>
        </div>{" "}
        <div className="rv">
          <div className="tg2c" id="tg2" data-v="1">{" "}
            <div className="tg2-s" role="group" aria-label={c.size.compare}>
              <button type="button" aria-pressed="false" data-v="0">{c.size.bigTwinSoftware}
              </button>
              <button type="button" aria-pressed="true" data-v="1">{c.size.rokkun}
              </button>
              <i aria-hidden="true" />
            </div>{" "}
            <ul className="tg2-l">
              <li>
                <span>{c.top.whereItStarts}
                </span>
                <p>
                  <b className="ob">{c.size.aRolloutAcrossThe}
                  </b>
                  <b className="mb">{c.size.oneMachineOnThe}
                  </b>
                </p>
              </li>
              <li>
                <span>{c.size.whatYouPayFor}
                </span>
                <p>
                  <b className="ob">{c.size.aLicenceForEvery}
                  </b>
                  <b className="mb">{c.size.aFixedFeeFor}
                  </b>
                </p>
              </li>
              <li>
                <span>{c.size.whatYourTeamSees}
                </span>
                <p>
                  <b className="ob">{c.size.oftenADetailedModel}
                  </b>
                  <b className="mb">{c.size.clearScreensATechnician}
                  </b>
                </p>
              </li>
              <li>
                <span>{c.size.whoRunsIt}
                </span>
                <p>
                  <b className="ob">{c.size.aDataTeamYou}
                  </b>
                  <b className="mb">{c.size.yourMaintenanceAndProduction}
                  </b>
                </p>
              </li>
              <li>
                <span>{c.size.howItGrows}
                </span>
                <p>
                  <b className="ob">{c.size.aNewLicenceFor}
                  </b>
                  <b className="mb">{c.size.saveFirstThenAdd}
                  </b>
                </p>
              </li>
            </ul>{" "}
          </div>
        </div>{" "}
        <p className="szm-n rv">{c.size.veryLargePlantsWith}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
