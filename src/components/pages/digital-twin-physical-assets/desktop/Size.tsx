/* digital-twin-physical-assets · desktop · section "size". Words live in src/content/pages/digital-twin-physical-assets.ts. */
import { content } from '@/content/pages/digital-twin-physical-assets';

const c = content.sections;

export default function Size() {
  return (
    <section className="sec" id="size">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap sz">{" "}
        <div className="sz-l">
          <p className="eb" data-rv="">{c.size.builtForYourSize}
          </p>
          <h2 className="h2" data-rv="">{c.size.sizedForHowMid}
          </h2>
          <p className="rk-lead sz-p st-lead" data-rv="">{c.size.bigTwinSoftwareAssumes}
          </p>
          <p className="sz-n" data-rv="">{c.size.veryLargePlantsWith}
          </p>
        </div>{" "}
        <div className="sz-r" data-rv="">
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
        </div>
        <div className="sz-t" data-rv="" hidden>
          <table>
            <thead>
              <tr>
                <td />
                <th scope="col">{c.size.bigTwinSoftware}
                </th>
                <th scope="col" className="me">{c.size.rokkun}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">{c.top.whereItStarts}
                </th>
                <td>{c.size.aRolloutAcrossThe}
                </td>
                <td className="me">{c.size.oneMachineOnThe}
                </td>
              </tr>
              <tr>
                <th scope="row">{c.size.whatYouPayFor}
                </th>
                <td>{c.size.aLicenceForEvery}
                </td>
                <td className="me">{c.size.aFixedFeeFor}
                </td>
              </tr>
              <tr>
                <th scope="row">{c.size.whatYourTeamSees}
                </th>
                <td>{c.size.oftenADetailedModel}
                </td>
                <td className="me">{c.size.clearScreensATechnician}
                </td>
              </tr>
              <tr>
                <th scope="row">{c.size.whoRunsIt}
                </th>
                <td>{c.size.aDataTeamYou}
                </td>
                <td className="me">{c.size.yourMaintenanceAndProduction}
                </td>
              </tr>
              <tr>
                <th scope="row">{c.size.howItGrows}
                </th>
                <td>{c.size.aNewLicenceFor}
                </td>
                <td className="me">{c.size.saveFirstThenAdd}
                </td>
              </tr>
            </tbody>
          </table>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
