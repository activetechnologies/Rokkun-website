/* digital-twin-physical-assets · desktop · section "twin". Words live in src/content/pages/digital-twin-physical-assets.ts. */
import { content } from '@/content/pages/digital-twin-physical-assets';

const c = content.sections;

export default function Twin() {
  return (
    <section className="sec" id="twin">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead st-head">
          <div>
            <p className="eb" data-rv="">{c.twin.whatATwinDoes}
            </p>
            <h2 className="h2" data-rv="">{c.twin.fourJobsEveryMinute}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.twin.itWatchesLikeYour}
          </p>
        </div>{" "}
        <div className="t3" id="t3">{" "}
          <div className="t3-card" id="t3C" aria-live="polite">{" "}
            <div className="t3-hd">
              <span className="t3-ic">
                <svg viewBox="0 0 44 44" aria-hidden="true">
                  <rect x="6" y="20" width="16" height="14" rx="2" />
                  <path d="M10 24h8M10 28h8" />
                  <rect x="24" y="14" width="16" height="20" rx="8" className="k" />
                  <path d="M22 27h2M4 36h38" />
                </svg>
              </span>
              <div className="t3-ht">
                <div className="t3-dd">
                  <button type="button" className="t3-ddb" aria-haspopup="listbox" aria-expanded="false" aria-label={c.twin.pickAMachine}>
                    <b id="t3MN">{c.twin.airCompressor3}
                    </b>
                    <i>
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M4 6l4 4 4-4" />
                      </svg>
                    </i>
                  </button>
                  <ul className="t3-ddm" role="listbox" aria-label={c.twin.pickAMachine}>
                    <li className="t3-ddh" aria-hidden="true">{c.twin.pickAMachine}
                    </li>
                    <li role="option" tabIndex={-1} data-m="0" aria-selected="true">{c.twin.airCompressor}
                    </li>
                    <li role="option" tabIndex={-1} data-m="1" aria-selected="false">{c.twin.cNCMachine}
                    </li>
                    <li role="option" tabIndex={-1} data-m="2" aria-selected="false">{c.twin.mouldingPress}
                    </li>
                    <li role="option" tabIndex={-1} data-m="3" aria-selected="false">{c.twin.furnace}
                    </li>
                    <li role="option" tabIndex={-1} data-m="4" aria-selected="false">{c.twin.packingLine}
                    </li>
                  </ul>
                </div>
                <small>
                  <i />{c.twin.liveTwin}{" "}
                  <span id="t3K">{c.top.now}
                  </span>
                </small>
              </div>
              <em>{c.top.sample}
              </em>
            </div>{" "}
            <div className="t3-segw">
              <div className="t3-seg" role="tablist" aria-label={c.twin.whatATwinDoes}>
                <button type="button" className="t3-v on" data-k="0" role="tab" aria-selected="true" aria-controls="t3C">
                  <small>{"01"}
                  </small>{c.signs.mirror}
                </button>
                <button type="button" className="t3-v" data-k="1" role="tab" aria-selected="false" aria-controls="t3C">
                  <small>{"02"}
                  </small>{c.signs.predict}
                </button>
                <button type="button" className="t3-v" data-k="2" role="tab" aria-selected="false" aria-controls="t3C">
                  <small>{"03"}
                  </small>{c.signs.test}
                </button>
                <button type="button" className="t3-v" data-k="3" role="tab" aria-selected="false" aria-controls="t3C">
                  <small>{"04"}
                  </small>{c.signs.suggest}
                </button>
              </div>
            </div>{" "}
            <div className="t3-bd">{" "}
              <div className="t3-ms">
                <div className="t3-m on" data-m="0" data-name="Air compressor 3" data-s={"[[[\"182\", \"2.1\", \"88\", \"41\"], [\"\", \"\", \"\", \"\"]], [[\"184\", \"4.5\", \"91\", \"42\"], [\"\", \"hold\", \"\", \"\"]], [[\"192\", \"2.2\", \"90\", \"42\"], [\"hold\", \"\", \"\", \"\"]], [[\"174\", \"2.1\", \"85\", \"40\"], [\"ok\", \"\", \"\", \"\"]]]"}>
                  <div className="t3-vis">
                    <div className="t3-dw">
                      <div className="sch" aria-hidden="true">
                        <div className="sch-w">
                          <p className="sch-lb">
                            <span style={{ "left": "17.1%", "top": "27.4%" }}>{c.top.motor}
                            </span>
                            <span style={{ "left": "32.7%", "top": "95.3%" }}>{c.top.bearing}
                            </span>
                            <span style={{ "left": "49.4%", "top": "22.1%" }}>{c.top.airEnd}
                            </span>
                            <span style={{ "left": "85.4%", "top": "5.3%" }}>{c.top.cooler}
                            </span>
                            <span style={{ "left": "85.4%", "top": "95.3%" }}>{c.twin.receiver}
                            </span>
                          </p>
                          <svg viewBox="0 0 520 190" className="sch-s">
                            <path className="sch-sk" d="M16 166h488" />
                            <path className="sch-sk" d="M40 166v8M480 166v8" />
                            <g className="sch-p" data-p="t1">
                              <rect x="30" y="70" width="118" height="86" rx="8" />
                              <path className="sch-l" d="M44 84v58M58 84v58M72 84v58M86 84v58M100 84v58M114 84v58" />
                              <rect x="40" y="156" width="98" height="10" rx="2" />
                            </g>
                            <path className="sch-sh" d="M148 113h44" />
                            <g className="sch-p" data-p="t2">
                              <circle cx="170" cy="113" r="15" />
                              <circle className="sch-l" cx="170" cy="113" r="6" />
                            </g>
                            <g className="sch-p k" data-k="1" data-p="t3">
                              <rect x="192" y="58" width="130" height="98" rx="10" />
                              <ellipse className="sch-l" cx="236" cy="107" rx="22" ry="30" />
                              <ellipse className="sch-l" cx="280" cy="107" rx="22" ry="30" />
                              <rect x="202" y="156" width="110" height="10" rx="2" />
                            </g>
                            <path className="sch-pp" d="M322 78h40V44h34" />
                            <path className="sch-fl" d="M322 78h40V44h34" />
                            <g className="sch-p" data-p="t4">
                              <rect x="396" y="22" width="96" height="66" rx="6" />
                              <path className="sch-l" d="M410 30v50M424 30v50M438 30v50M452 30v50M466 30v50M480 30v50" />
                            </g>
                            <path className="sch-pp" d="M444 88v24" />
                            <path className="sch-fl" d="M444 88v24" />
                            <g className="sch-tk">
                              <rect x="404" y="112" width="80" height="44" rx="22" />
                            </g>
                          </svg>
                        </div>
                      </div>
                      <ul className="t3-tg">
                        <i className="t3-st" data-p="t1" style={{ "left": "17.1%", "top": "19%", "height": "17.799999999999997%" }} />
                        <li data-p="t1" className="t3-pin up " style={{ "left": "17.1%", "bottom": "81%" }}>
                          <span>{c.twin.motorCurrent}
                          </span>
                          <b>
                            <em>{c.twin.s182}
                            </em>{c.twin.a}
                          </b>
                        </li>
                        <i className="t3-st" data-p="t2" style={{ "left": "32.7%", "top": "67.4%", "height": "26.599999999999994%" }} />
                        <li data-p="t2" className="t3-pin dn " style={{ "left": "32.7%", "top": "94%" }}>
                          <span>{c.twin.bearingVibration}
                          </span>
                          <b>
                            <em>{c.twin.s21}
                            </em>{c.twin.mmS}
                          </b>
                        </li>
                        <i className="t3-st" data-p="t3" style={{ "left": "49.4%", "top": "14%", "height": "16.5%" }} />
                        <li data-p="t3" className="t3-pin up " style={{ "left": "49.4%", "bottom": "86%" }}>
                          <span>{c.twin.dischargeTemp}
                          </span>
                          <b>
                            <em>{c.twin.s88}
                            </em>{c.twin.c}
                          </b>
                        </li>
                        <i className="t3-st" data-p="t4" style={{ "left": "85.4%", "top": "-4%", "height": "15.6%" }} />
                        <li data-p="t4" className="t3-pin up " style={{ "left": "85.4%", "bottom": "104%" }}>
                          <span>{c.twin.coolerOutlet}
                          </span>
                          <b>
                            <em>{c.twin.s41}
                            </em>{c.twin.c}
                          </b>
                        </li>
                      </ul>
                    </div>
                    <p className="t3-lg">
                      <span>
                        <i />{c.twin.normal}
                      </span>
                      <span className="h">
                        <i />{c.twin.needsALook}
                      </span>
                      <span className="o">
                        <i />{c.twin.improved}
                      </span>
                      <span className="t3-lt">{c.twin.sampleReadings}
                      </span>
                    </p>
                  </div>
                </div>
                <div className="t3-m" data-m="1" data-name="CNC machine 4" data-s={"[[[\"62\", \"1.8\", \"24\", \"71\"], [\"\", \"\", \"\", \"\"]], [[\"64\", \"1.9\", \"25\", \"96\"], [\"\", \"\", \"\", \"hold\"]], [[\"68\", \"2.0\", \"25\", \"78\"], [\"hold\", \"\", \"\", \"\"]], [[\"60\", \"1.8\", \"24\", \"4\"], [\"\", \"\", \"\", \"ok\"]]]"}>
                  <div className="t3-vis">
                    <div className="t3-dw">
                      <div className="sch" aria-hidden="true">
                        <div className="sch-w">
                          <p className="sch-lb" />
                          <svg viewBox="0 0 520 190" className="sch-s">
                            <path className="sch-sk" d="M16 166h488" />
                            <g className="sch-p" data-p="t3">
                              <rect x="34" y="112" width="128" height="44" rx="6" />
                              <path className="sch-l" d="M46 128c10-6 20 6 30 0s20 6 30 0 20 6 30 0M46 142c10-6 20 6 30 0s20 6 30 0 20 6 30 0" />
                            </g>
                            <path className="sch-pp" d="M162 126h34V62h54" />
                            <path className="sch-fl" d="M162 126h34V62h54" />
                            <g className="sch-p">
                              <rect x="200" y="152" width="270" height="12" rx="2" />
                              <rect x="214" y="138" width="180" height="14" rx="3" />
                              <rect x="380" y="22" width="76" height="130" rx="6" />
                            </g>
                            <g className="sch-p k" data-k="1" data-p="t1">
                              <rect x="250" y="34" width="130" height="52" rx="8" />
                              <path className="sch-l" d="M266 46v28M280 46v28M294 46v28" />
                            </g>
                            <g className="sch-p" data-p="t2">
                              <rect x="286" y="86" width="28" height="26" rx="4" />
                              <circle cx="300" cy="99" r="6" />
                            </g>
                            <path className="sch-sh" d="M300 112v14" />
                            <g className="sch-p">
                              <rect x="268" y="126" width="64" height="12" rx="2" />
                            </g>
                            <g className="sch-p" data-p="t4">
                              <circle cx="418" cy="108" r="22" />
                              <circle cx="418" cy="108" r="8" />
                              <path className="sch-l" d="M418 86v6M418 124v6M396 108h6M434 108h6" />
                            </g>
                          </svg>
                        </div>
                      </div>
                      <ul className="t3-tg">
                        <i className="t3-st" data-p="t1" style={{ "left": "52.0%", "top": "2%", "height": "15.899999999999999%" }} />
                        <li data-p="t1" className="t3-pin up " style={{ "left": "52.0%", "bottom": "98%" }}>
                          <span>{c.twin.spindleLoad}
                          </span>
                          <b>
                            <em>{c.twin.s62}
                            </em>{"%"}
                          </b>
                        </li>
                        <i className="t3-st" data-p="t2" style={{ "left": "57.7%", "top": "58.9%", "height": "35.1%" }} />
                        <li data-p="t2" className="t3-pin dn " style={{ "left": "57.7%", "top": "94%" }}>
                          <span>{c.twin.spindleVibration}
                          </span>
                          <b>
                            <em>{c.twin.s18}
                            </em>{c.twin.mmS}
                          </b>
                        </li>
                        <i className="t3-st" data-p="t3" style={{ "left": "19.2%", "top": "34%", "height": "24.9%" }} />
                        <li data-p="t3" className="t3-pin up " style={{ "left": "19.2%", "bottom": "66%" }}>
                          <span>{c.twin.coolantTemp}
                          </span>
                          <b>
                            <em>{c.twin.s24}
                            </em>{c.twin.c}
                          </b>
                        </li>
                        <i className="t3-st" data-p="t4" style={{ "left": "80.4%", "top": "4%", "height": "41.3%" }} />
                        <li data-p="t4" className="t3-pin up " style={{ "left": "80.4%", "bottom": "96%" }}>
                          <span>{c.twin.toolLifeUsed}
                          </span>
                          <b>
                            <em>{c.twin.s71}
                            </em>{"%"}
                          </b>
                        </li>
                      </ul>
                    </div>
                    <p className="t3-lg">
                      <span>
                        <i />{c.twin.normal}
                      </span>
                      <span className="h">
                        <i />{c.twin.needsALook}
                      </span>
                      <span className="o">
                        <i />{c.twin.improved}
                      </span>
                      <span className="t3-lt">{c.twin.sampleReadings}
                      </span>
                    </p>
                  </div>
                </div>
                <div className="t3-m" data-m="2" data-name="Moulding press 2" data-s={"[[[\"228\", \"54\", \"47\", \"32\"], [\"\", \"\", \"\", \"\"]], [[\"229\", \"55\", \"58\", \"32\"], [\"\", \"\", \"hold\", \"\"]], [[\"230\", \"58\", \"48\", \"30\"], [\"\", \"hold\", \"\", \"\"]], [[\"228\", \"54\", \"44\", \"32\"], [\"\", \"\", \"ok\", \"\"]]]"}>
                  <div className="t3-vis">
                    <div className="t3-dw">
                      <div className="sch" aria-hidden="true">
                        <div className="sch-w">
                          <p className="sch-lb" />
                          <svg viewBox="0 0 520 190" className="sch-s">
                            <path className="sch-sk" d="M16 166h488" />
                            <g className="sch-p">
                              <rect x="30" y="134" width="470" height="22" rx="4" />
                            </g>
                            <g className="sch-p" data-p="t4">
                              <rect x="30" y="38" width="56" height="42" rx="4" />
                              <path className="sch-l" d="M40 50h36M40 60h24M40 70h30" />
                            </g>
                            <path className="sch-sk" d="M58 80v54" />
                            <g className="sch-p k" data-k="1" data-p="t1">
                              <rect x="96" y="90" width="150" height="28" rx="6" />
                              <rect x="138" y="54" width="44" height="36" rx="4" />
                              <path className="sch-l" d="M120 90v28M150 90v28M180 90v28M210 90v28" />
                            </g>
                            <path className="sch-sh" d="M246 104h12" />
                            <g className="sch-p" data-p="t2">
                              <rect x="258" y="62" width="22" height="72" rx="3" />
                              <rect x="280" y="78" width="28" height="40" rx="3" />
                              <rect x="308" y="62" width="22" height="72" rx="3" />
                            </g>
                            <path className="sch-sk" d="M258 68h150M258 128h150" />
                            <g className="sch-p">
                              <rect x="338" y="76" width="70" height="44" rx="6" />
                            </g>
                            <path className="sch-pp" d="M408 98h22" />
                            <path className="sch-fl" d="M408 98h22" />
                            <g className="sch-p" data-p="t3">
                              <rect x="430" y="70" width="70" height="64" rx="6" />
                              <circle cx="465" cy="96" r="12" />
                              <path className="sch-l" d="M442 120h46" />
                            </g>
                          </svg>
                        </div>
                      </div>
                      <ul className="t3-tg">
                        <i className="t3-st" data-p="t1" style={{ "left": "36.0%", "top": "10%", "height": "18.4%" }} />
                        <li data-p="t1" className="t3-pin up " style={{ "left": "36.0%", "bottom": "90%" }}>
                          <span>{c.twin.barrelTemp}
                          </span>
                          <b>
                            <em>{c.twin.s228}
                            </em>{c.twin.c}
                          </b>
                        </li>
                        <i className="t3-st" data-p="t2" style={{ "left": "56.5%", "top": "70.5%", "height": "23.5%" }} />
                        <li data-p="t2" className="t3-pin dn " style={{ "left": "56.5%", "top": "94%" }}>
                          <span>{c.twin.mouldTemp}
                          </span>
                          <b>
                            <em>{c.twin.s54}
                            </em>{c.twin.c}
                          </b>
                        </li>
                        <i className="t3-st" data-p="t3" style={{ "left": "89.4%", "top": "16%", "height": "20.799999999999997%" }} />
                        <li data-p="t3" className="t3-pin up " style={{ "left": "89.4%", "bottom": "84%" }}>
                          <span>{c.twin.hydraulicOilTemp}
                          </span>
                          <b>
                            <em>{c.twin.s47}
                            </em>{c.twin.c}
                          </b>
                        </li>
                        <i className="t3-st" data-p="t4" style={{ "left": "11.2%", "top": "-2%", "height": "22%" }} />
                        <li data-p="t4" className="t3-pin up " style={{ "left": "11.2%", "bottom": "102%" }}>
                          <span>{c.twin.cycleTime}
                          </span>
                          <b>
                            <em>{c.twin.s32}
                            </em>{c.twin.s}
                          </b>
                        </li>
                      </ul>
                    </div>
                    <p className="t3-lg">
                      <span>
                        <i />{c.twin.normal}
                      </span>
                      <span className="h">
                        <i />{c.twin.needsALook}
                      </span>
                      <span className="o">
                        <i />{c.twin.improved}
                      </span>
                      <span className="t3-lt">{c.twin.sampleReadings}
                      </span>
                    </p>
                  </div>
                </div>
                <div className="t3-m" data-m="3" data-name="Furnace 1" data-s={"[[[\"860\", \"858\", \"41\", \"310\"], [\"\", \"\", \"\", \"\"]], [[\"861\", \"846\", \"44\", \"326\"], [\"\", \"hold\", \"\", \"\"]], [[\"862\", \"857\", \"45\", \"318\"], [\"\", \"\", \"hold\", \"\"]], [[\"860\", \"858\", \"37\", \"296\"], [\"\", \"\", \"ok\", \"\"]]]"}>
                  <div className="t3-vis">
                    <div className="t3-dw">
                      <div className="sch" aria-hidden="true">
                        <div className="sch-w">
                          <p className="sch-lb" />
                          <svg viewBox="0 0 520 190" className="sch-s">
                            <path className="sch-sk" d="M16 166h488" />
                            <g className="sch-p" data-p="t4">
                              <rect x="352" y="12" width="28" height="48" rx="3" />
                            </g>
                            <g className="sch-p">
                              <rect x="116" y="60" width="290" height="96" rx="8" />
                            </g>
                            <g className="sch-p k" data-k="1" data-p="t1">
                              <rect x="128" y="72" width="128" height="72" rx="4" />
                              <path className="sch-l" d="M146 92c8-6 16 6 24 0s16 6 24 0 16 6 24 0 16 6 24 0M146 118c8-6 16 6 24 0s16 6 24 0 16 6 24 0 16 6 24 0" />
                            </g>
                            <g className="sch-p" data-p="t2">
                              <rect x="266" y="72" width="128" height="72" rx="4" />
                              <path className="sch-l" d="M284 92c8-6 16 6 24 0s16 6 24 0 16 6 24 0 16 6 24 0M284 118c8-6 16 6 24 0s16 6 24 0 16 6 24 0 16 6 24 0" />
                            </g>
                            <path className="sch-pp" d="M96 140h20" />
                            <path className="sch-fl" d="M96 140h20" />
                            <g className="sch-p" data-p="t3">
                              <rect x="36" y="120" width="60" height="36" rx="6" />
                              <path className="sch-l" d="M58 146c-6-8 4-12 2-20 8 6 10 14 4 20" />
                            </g>
                            <path className="sch-sk" d="M416 134h80M436 134v32M480 134v32" />
                          </svg>
                        </div>
                      </div>
                      <ul className="t3-tg">
                        <i className="t3-st" data-p="t1" style={{ "left": "37.1%", "top": "12%", "height": "19.6%" }} />
                        <li data-p="t1" className="t3-pin up " style={{ "left": "37.1%", "bottom": "88%" }}>
                          <span>{c.twin.zone1Temp}
                          </span>
                          <b>
                            <em>{c.twin.s860}
                            </em>{c.twin.c}
                          </b>
                        </li>
                        <i className="t3-st" data-p="t2" style={{ "left": "62.9%", "top": "82.1%", "height": "11.900000000000006%" }} />
                        <li data-p="t2" className="t3-pin dn " style={{ "left": "62.9%", "top": "94%" }}>
                          <span>{c.twin.zone2Temp}
                          </span>
                          <b>
                            <em>{c.twin.s858}
                            </em>{c.twin.c}
                          </b>
                        </li>
                        <i className="t3-st" data-p="t3" style={{ "left": "13.5%", "top": "82.1%", "height": "11.900000000000006%" }} />
                        <li data-p="t3" className="t3-pin dn " style={{ "left": "13.5%", "top": "94%" }}>
                          <span>{c.twin.gasFlow}
                          </span>
                          <b>
                            <em>{c.twin.s41}
                            </em>{c.twin.mH}
                          </b>
                        </li>
                        <i className="t3-st" data-p="t4" style={{ "left": "70.4%", "top": "-6%", "height": "12.3%" }} />
                        <li data-p="t4" className="t3-pin up " style={{ "left": "70.4%", "bottom": "106%" }}>
                          <span>{c.twin.exhaustTemp}
                          </span>
                          <b>
                            <em>{c.twin.s310}
                            </em>{c.twin.c}
                          </b>
                        </li>
                      </ul>
                    </div>
                    <p className="t3-lg">
                      <span>
                        <i />{c.twin.normal}
                      </span>
                      <span className="h">
                        <i />{c.twin.needsALook}
                      </span>
                      <span className="o">
                        <i />{c.twin.improved}
                      </span>
                      <span className="t3-lt">{c.twin.sampleReadings}
                      </span>
                    </p>
                  </div>
                </div>
                <div className="t3-m" data-m="4" data-name="Packing line 1" data-s={"[[[\"118\", \"165\", \"9.4\", \"1.2\"], [\"\", \"\", \"\", \"\"]], [[\"118\", \"152\", \"9.6\", \"2.6\"], [\"\", \"hold\", \"\", \"\"]], [[\"130\", \"165\", \"10.3\", \"1.6\"], [\"\", \"\", \"hold\", \"\"]], [[\"118\", \"166\", \"9.4\", \"0.9\"], [\"\", \"ok\", \"\", \"\"]]]"}>
                  <div className="t3-vis">
                    <div className="t3-dw">
                      <div className="sch" aria-hidden="true">
                        <div className="sch-w">
                          <p className="sch-lb" />
                          <svg viewBox="0 0 520 190" className="sch-s">
                            <path className="sch-sk" d="M16 166h488M40 134v32M480 134v32" />
                            <g className="sch-p">
                              <rect x="20" y="118" width="480" height="16" rx="8" />
                            </g>
                            <g className="sch-p k" data-k="1" data-p="t1">
                              <rect x="70" y="36" width="70" height="52" rx="6" />
                              <rect x="96" y="88" width="18" height="16" rx="2" />
                              <path className="sch-l" d="M82 52h46M82 64h46" />
                            </g>
                            <g className="sch-p">
                              <rect x="160" y="98" width="26" height="20" rx="2" />
                              <rect x="196" y="98" width="26" height="20" rx="2" />
                              <rect x="330" y="98" width="26" height="20" rx="2" />
                            </g>
                            <g className="sch-p" data-p="t2">
                              <rect x="232" y="54" width="80" height="38" rx="6" />
                              <rect x="250" y="92" width="44" height="10" rx="2" />
                            </g>
                            <g className="sch-p" data-p="t4">
                              <rect x="364" y="36" width="48" height="30" rx="4" />
                              <circle cx="388" cy="51" r="7" />
                            </g>
                            <path className="sch-sk" d="M378 66l-14 52M398 66l14 52" />
                            <g className="sch-p" data-p="t3">
                              <circle cx="452" cy="150" r="12" />
                            </g>
                          </svg>
                        </div>
                      </div>
                      <ul className="t3-tg">
                        <i className="t3-st" data-p="t1" style={{ "left": "20.2%", "top": "2%", "height": "16.9%" }} />
                        <li data-p="t1" className="t3-pin up " style={{ "left": "20.2%", "bottom": "98%" }}>
                          <span>{c.twin.lineSpeed}
                          </span>
                          <b>
                            <em>{c.twin.s118}
                            </em>{c.twin.unitsMin}
                          </b>
                        </li>
                        <i className="t3-st" data-p="t2" style={{ "left": "51.9%", "top": "12%", "height": "16.4%" }} />
                        <li data-p="t2" className="t3-pin up " style={{ "left": "51.9%", "bottom": "88%" }}>
                          <span>{c.twin.sealJawTemp}
                          </span>
                          <b>
                            <em>{c.twin.s165}
                            </em>{c.twin.c}
                          </b>
                        </li>
                        <i className="t3-st" data-p="t3" style={{ "left": "86.9%", "top": "85.3%", "height": "8.700000000000003%" }} />
                        <li data-p="t3" className="t3-pin dn " style={{ "left": "86.9%", "top": "94%" }}>
                          <span>{c.twin.conveyorMotor}
                          </span>
                          <b>
                            <em>{c.twin.s94}
                            </em>{c.twin.a}
                          </b>
                        </li>
                        <i className="t3-st" data-p="t4" style={{ "left": "74.6%", "top": "2%", "height": "16.9%" }} />
                        <li data-p="t4" className="t3-pin up " style={{ "left": "74.6%", "bottom": "98%" }}>
                          <span>{c.twin.rejects}
                          </span>
                          <b>
                            <em>{c.twin.s12}
                            </em>{"%"}
                          </b>
                        </li>
                      </ul>
                    </div>
                    <p className="t3-lg">
                      <span>
                        <i />{c.twin.normal}
                      </span>
                      <span className="h">
                        <i />{c.twin.needsALook}
                      </span>
                      <span className="o">
                        <i />{c.twin.improved}
                      </span>
                      <span className="t3-lt">{c.twin.sampleReadings}
                      </span>
                    </p>
                  </div>
                </div>
              </div>{" "}
              <div className="t3-side">
                <p className="t3-pt" id="t3T">{c.twin.whereTheReadingsCome}
                </p>
                <div className="t3-gsh">
                  <div className="t3-gs on" data-m="0">
                    <div className="t3-g on" data-k="0" data-t="Where the readings come from" data-kd="Now">
                      <ul className="t3-src">
                        <li>
                          <b>{c.twin.pLC}
                          </b>
                          <span>{c.twin.motorCurrentDischargeTemp}
                          </span>
                        </li>
                        <li>
                          <b>{c.twin.vibrationSensor}
                          </b>
                          <span>{c.twin.bearingVibration}
                          </span>
                        </li>
                        <li>
                          <b>{c.twin.maintenanceLog}
                          </b>
                          <span>{c.twin.pastRepairsAndParts}
                          </span>
                        </li>
                      </ul>
                      <p className="t3-srcn">{c.twin.theDrawingOnThe}
                      </p>
                    </div>
                    <div className="t3-g" data-k="1" data-t="Bearing vibration · next 14 days" data-kd="Forecast">
                      <svg className="tws-fc" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
                        <line className="a" x1="0" y1="22" x2="300" y2="22" />
                        <line className="t" x1="120" y1="8" x2="120" y2="98" />
                        <polyline className="l" points="0,84 30,83 60,81 90,79 120,75" />
                        <polyline className="f" points="120,75 160,64 200,48 230,33 254,22 290,10" />
                        <line className="m" x1="254" y1="22" x2="254" y2="98" />
                        <circle cx="254" cy="22" r="5" />
                      </svg>
                      <p className="tws-ax">
                        <span>{c.twin.today}
                        </span>
                        <b>{c.twin.alarmInAbout9}
                        </b>
                      </p>
                      <p className="tws-c">{c.twin.bearingVibrationReachesThe}
                      </p>
                    </div>
                    <div className="t3-g" data-k="2" data-t="Night shift speed" data-kd="What if">
                      <div className="tws-ab">
                        <div className="tws-x">
                          <small>{c.twin.optionA}
                          </small>
                          <b>{c.twin.runAsToday}
                          </b>
                          <p>{c.twin.sameOutputPowerAnd}
                          </p>
                        </div>
                        <div className="tws-y">
                          <small>{c.twin.optionB}
                          </small>
                          <b>{c.top.run8FasterOn}
                          </b>
                          <p>{c.twin.s6Output3Power}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="t3-g" data-k="3" data-t="Suggested change" data-kd="Suggestion">
                      <div className="tws-sg">
                        <small>{c.twin.suggestedByTheEnergy}
                        </small>
                        <b>{c.twin.lowerTheAirPressure}
                        </b>
                        <p className="tws-bt">
                          <span className="y">{c.twin.approve}
                          </span>
                          <span>{c.twin.notNow}
                          </span>
                        </p>
                      </div>
                      <p className="tws-ok">
                        <i>
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>{c.twin.approvedByThePlant}
                      </p>
                      <p className="tws-c">{c.twin.onceApprovedTheChange}
                      </p>
                    </div>
                  </div>
                  <div className="t3-gs" data-m="1">
                    <div className="t3-g on" data-k="0" data-t="Where the readings come from" data-kd="Now">
                      <ul className="t3-src">
                        <li>
                          <b>{c.twin.cNCController}
                          </b>
                          <span>{c.twin.spindleLoadCoolantTemp}
                          </span>
                        </li>
                        <li>
                          <b>{c.twin.vibrationSensor}
                          </b>
                          <span>{c.twin.spindleVibration}
                          </span>
                        </li>
                        <li>
                          <b>{c.twin.toolLog}
                          </b>
                          <span>{c.twin.toolChangesAndLife}
                          </span>
                        </li>
                      </ul>
                      <p className="t3-srcn">{c.twin.theDrawingOnThe}
                      </p>
                    </div>
                    <div className="t3-g" data-k="1" data-t="Tool life used · next 2 shifts" data-kd="Forecast">
                      <svg className="tws-fc" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
                        <line className="a" x1="0" y1="22" x2="300" y2="22" />
                        <line className="t" x1="120" y1="8" x2="120" y2="98" />
                        <polyline className="l" points="0,84 30,83 60,81 90,79 120,75" />
                        <polyline className="f" points="120,75 160,64 200,48 230,33 254,22 290,10" />
                        <line className="m" x1="254" y1="22" x2="254" y2="98" />
                        <circle cx="254" cy="22" r="5" />
                      </svg>
                      <p className="tws-ax">
                        <span>{c.twin.today}
                        </span>
                        <b>{c.twin.limitInAbout2}
                        </b>
                      </p>
                      <p className="tws-c">{c.twin.theCuttingToolReaches}
                      </p>
                    </div>
                    <div className="t3-g" data-k="2" data-t="Faster roughing pass" data-kd="What if">
                      <div className="tws-ab">
                        <div className="tws-x">
                          <small>{c.twin.optionA}
                          </small>
                          <b>{c.twin.runAsToday}
                          </b>
                          <p>{c.twin.sameOutputAndFinish}
                          </p>
                        </div>
                        <div className="tws-y">
                          <small>{c.twin.optionB}
                          </small>
                          <b>{c.twin.cut5FasterOn}
                          </b>
                          <p>{c.twin.s4OutputToolLife}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="t3-g" data-k="3" data-t="Suggested change" data-kd="Suggestion">
                      <div className="tws-sg">
                        <small>{c.twin.suggestedByTheMaintenance}
                        </small>
                        <b>{c.twin.changeTheToolAt}
                        </b>
                        <p className="tws-bt">
                          <span className="y">{c.twin.approve}
                          </span>
                          <span>{c.twin.notNow}
                          </span>
                        </p>
                      </div>
                      <p className="tws-ok">
                        <i>
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>{c.twin.approvedByTheShift}
                      </p>
                    </div>
                  </div>
                  <div className="t3-gs" data-m="2">
                    <div className="t3-g on" data-k="0" data-t="Where the readings come from" data-kd="Now">
                      <ul className="t3-src">
                        <li>
                          <b>{c.twin.pressController}
                          </b>
                          <span>{c.twin.barrelMouldAndOil}
                          </span>
                        </li>
                        <li>
                          <b>{c.twin.qualityChecks}
                          </b>
                          <span>{c.twin.rejectsPerShift}
                          </span>
                        </li>
                        <li>
                          <b>{c.twin.maintenanceLog}
                          </b>
                          <span>{c.twin.pastRepairsAndParts}
                          </span>
                        </li>
                      </ul>
                      <p className="t3-srcn">{c.twin.theDrawingOnThe}
                      </p>
                    </div>
                    <div className="t3-g" data-k="1" data-t="Hydraulic oil temp · next 14 days" data-kd="Forecast">
                      <svg className="tws-fc" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
                        <line className="a" x1="0" y1="22" x2="300" y2="22" />
                        <line className="t" x1="120" y1="8" x2="120" y2="98" />
                        <polyline className="l" points="0,84 30,83 60,81 90,79 120,75" />
                        <polyline className="f" points="120,75 160,64 200,48 230,33 254,22 290,10" />
                        <line className="m" x1="254" y1="22" x2="254" y2="98" />
                        <circle cx="254" cy="22" r="5" />
                      </svg>
                      <p className="tws-ax">
                        <span>{c.twin.today}
                        </span>
                        <b>{c.twin.limitInAbout5}
                        </b>
                      </p>
                      <p className="tws-c">{c.twin.hydraulicOilReachesIts}
                      </p>
                    </div>
                    <div className="t3-g" data-k="2" data-t="Shorter cooling time" data-kd="What if">
                      <div className="tws-ab">
                        <div className="tws-x">
                          <small>{c.twin.optionA}
                          </small>
                          <b>{c.twin.runAsToday}
                          </b>
                          <p>{c.twin.sameOutputPowerAnd2}
                          </p>
                        </div>
                        <div className="tws-y">
                          <small>{c.twin.optionB}
                          </small>
                          <b>{c.twin.cutCoolingTimeBy}
                          </b>
                          <p>{c.twin.s6OutputPowerUnchanged}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="t3-g" data-k="3" data-t="Suggested change" data-kd="Suggestion">
                      <div className="tws-sg">
                        <small>{c.twin.suggestedByTheMaintenance}
                        </small>
                        <b>{c.twin.cleanTheOilCooler}
                        </b>
                        <p className="tws-bt">
                          <span className="y">{c.twin.approve}
                          </span>
                          <span>{c.twin.notNow}
                          </span>
                        </p>
                      </div>
                      <p className="tws-ok">
                        <i>
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>{c.twin.approvedByMaintenanceLead}
                      </p>
                    </div>
                  </div>
                  <div className="t3-gs" data-m="3">
                    <div className="t3-g on" data-k="0" data-t="Where the readings come from" data-kd="Now">
                      <ul className="t3-src">
                        <li>
                          <b>{c.twin.furnaceController}
                          </b>
                          <span>{c.twin.zoneTempsAndGas}
                          </span>
                        </li>
                        <li>
                          <b>{c.twin.exhaustSensor}
                          </b>
                          <span>{c.twin.exhaustTemp}
                          </span>
                        </li>
                        <li>
                          <b>{c.twin.batchLog}
                          </b>
                          <span>{c.twin.loadPerBatchAnd}
                          </span>
                        </li>
                      </ul>
                      <p className="t3-srcn">{c.twin.theDrawingOnThe}
                      </p>
                    </div>
                    <div className="t3-g" data-k="1" data-t="Zone 2 temp · next 14 days" data-kd="Forecast">
                      <svg className="tws-fc" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
                        <line className="a" x1="0" y1="22" x2="300" y2="22" />
                        <line className="t" x1="120" y1="8" x2="120" y2="98" />
                        <polyline className="l" points="0,84 30,83 60,81 90,79 120,75" />
                        <polyline className="f" points="120,75 160,64 200,48 230,33 254,22 290,10" />
                        <line className="m" x1="254" y1="22" x2="254" y2="98" />
                        <circle cx="254" cy="22" r="5" />
                      </svg>
                      <p className="tws-ax">
                        <span>{c.twin.today}
                        </span>
                        <b>{c.twin.outOfRangeIn}
                        </b>
                      </p>
                      <p className="tws-c">{c.twin.zone2DropsBelow}
                      </p>
                    </div>
                    <div className="t3-g" data-k="2" data-t="Bigger batches" data-kd="What if">
                      <div className="tws-ab">
                        <div className="tws-x">
                          <small>{c.twin.optionA}
                          </small>
                          <b>{c.twin.runAsToday}
                          </b>
                          <p>{c.twin.sameOutputAndGas}
                          </p>
                        </div>
                        <div className="tws-y">
                          <small>{c.twin.optionB}
                          </small>
                          <b>{c.twin.load10MorePer}
                          </b>
                          <p>{c.twin.s10Output4Gas}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="t3-g" data-k="3" data-t="Suggested change" data-kd="Suggestion">
                      <div className="tws-sg">
                        <small>{c.twin.suggestedByTheEnergy}
                        </small>
                        <b>{c.twin.startTheFurnace40}
                        </b>
                        <p className="tws-bt">
                          <span className="y">{c.twin.approve}
                          </span>
                          <span>{c.twin.notNow}
                          </span>
                        </p>
                      </div>
                      <p className="tws-ok">
                        <i>
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>{c.twin.approvedByThePlant}
                      </p>
                    </div>
                  </div>
                  <div className="t3-gs" data-m="4">
                    <div className="t3-g on" data-k="0" data-t="Where the readings come from" data-kd="Now">
                      <ul className="t3-src">
                        <li>
                          <b>{c.twin.lineController}
                          </b>
                          <span>{c.twin.speedAndMotorCurrent}
                          </span>
                        </li>
                        <li>
                          <b>{c.twin.sealerSensor}
                          </b>
                          <span>{c.twin.sealJawTemp}
                          </span>
                        </li>
                        <li>
                          <b>{c.twin.visionCheck}
                          </b>
                          <span>{c.twin.rejectsPerShift}
                          </span>
                        </li>
                      </ul>
                      <p className="t3-srcn">{c.twin.theDrawingOnThe}
                      </p>
                    </div>
                    <div className="t3-g" data-k="1" data-t="Seal jaw temp · next 14 days" data-kd="Forecast">
                      <svg className="tws-fc" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
                        <line className="a" x1="0" y1="22" x2="300" y2="22" />
                        <line className="t" x1="120" y1="8" x2="120" y2="98" />
                        <polyline className="l" points="0,84 30,83 60,81 90,79 120,75" />
                        <polyline className="f" points="120,75 160,64 200,48 230,33 254,22 290,10" />
                        <line className="m" x1="254" y1="22" x2="254" y2="98" />
                        <circle cx="254" cy="22" r="5" />
                      </svg>
                      <p className="tws-ax">
                        <span>{c.twin.today}
                        </span>
                        <b>{c.twin.outOfRangeIn2}
                        </b>
                      </p>
                      <p className="tws-c">{c.twin.theSealJawDrifts}
                      </p>
                    </div>
                    <div className="t3-g" data-k="2" data-t="Faster line" data-kd="What if">
                      <div className="tws-ab">
                        <div className="tws-x">
                          <small>{c.twin.optionA}
                          </small>
                          <b>{c.twin.runAsToday}
                          </b>
                          <p>{c.twin.sameOutputAndRejects}
                          </p>
                        </div>
                        <div className="tws-y">
                          <small>{c.twin.optionB}
                          </small>
                          <b>{c.twin.run10Faster}
                          </b>
                          <p>{c.twin.s9OutputRejectsUp}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="t3-g" data-k="3" data-t="Suggested change" data-kd="Suggestion">
                      <div className="tws-sg">
                        <small>{c.twin.suggestedByTheMaintenance}
                        </small>
                        <b>{c.twin.replaceTheSealJaw}
                        </b>
                        <p className="tws-bt">
                          <span className="y">{c.twin.approve}
                          </span>
                          <span>{c.twin.notNow}
                          </span>
                        </p>
                      </div>
                      <p className="tws-ok">
                        <i>
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>{c.twin.approvedByMaintenanceLead}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="t3-ds">
                  <div className="t3-d on" data-k="0" data-n="Mirror">
                    <h3>{c.twin.showsEachMachineAs}
                    </h3>
                    <p>{c.twin.readsThePLCSensors}
                    </p>
                  </div>
                  <div className="t3-d" data-k="1" data-n="Predict">
                    <h3>{c.twin.spotsWearBeforeIt}
                    </h3>
                    <p>{c.twin.learnsWhatNormalLooks}
                    </p>
                  </div>
                  <div className="t3-d" data-k="2" data-n="Test">
                    <h3>{c.twin.triesAChangeOn}
                    </h3>
                    <p>{c.twin.raiseTheSpeedChange}
                    </p>
                  </div>
                  <div className="t3-d" data-k="3" data-n="Suggest">
                    <h3>{c.twin.recommendsTheNextBest}
                    </h3>
                    <p>{c.twin.anAIAgentSuggests}
                    </p>
                  </div>
                </div>
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
