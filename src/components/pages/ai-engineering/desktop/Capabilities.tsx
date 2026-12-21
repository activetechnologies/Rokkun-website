/* ai-engineering · desktop · section "capabilities". Words live in src/content/pages/ai-engineering.ts. */
import { content } from '@/content/pages/ai-engineering';

const c = content.sections;

export default function Capabilities() {
  return (
    <section className="sec" id="capabilities">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.capabilities.aIAndMLCapabilities}
            </p>
            <h2 className="h2" data-rv="">{c.capabilities.everyKindOfAI}
            </h2>
          </div>{" "}
          <p data-rv="">{c.capabilities.lLMsAndAgentsClassic}
          </p>
        </div>{" "}
        <div className="acp" id="acp" data-rv="" data-caps={"[{\"n\": \"Agents and agentic AI\", \"b\": \"Agents that plan, call your tools and APIs over MCP, and hand off to a person at set points. Single-step to multi-agent.\", \"f\": \"The job spans several steps or systems, and each step can be checked.\", \"e\": \"An agent in your app reads a customer’s order email, checks stock and drafts the reply. Large orders wait for the user to approve.\", \"t\": \"Tight permissions per tool, and a log of every action.\", \"m\": [[\"Logistics\", \"A freight app whose agent quotes, books and tracks each load, and calls a person when a delivery slips.\"], [\"Hospitality\", \"A hotel booking app adds an agent that changes reservations, and holds refunds over a set amount for staff.\"]], \"tools\": []}, {\"n\": \"RAG and knowledge search\", \"b\": \"Search and answers over your customers’ documents, with permission filters, clickable sources and an honest “not found”.\", \"f\": \"Answers must trace back to a source, and the sources keep changing.\", \"e\": \"A support assistant in your app that answers from each customer’s own files, with sources.\", \"t\": \"An index kept current, and tests for search as well as answers.\", \"m\": [[\"Fintech\", \"A compliance assistant that answers from each client’s own policies, with the source beside every answer.\"], [\"Real estate\", \"A property management platform adds answers for tenants, drawn from their lease and building documents.\"]], \"tools\": []}, {\"n\": \"Vision and document AI\", \"b\": \"Fields and tables pulled from scans and forms, plus detection and inspection on images and video, with a confidence score on every result.\", \"f\": \"People retype documents today, or the signal is visual: damage, defects or what is on a screen.\", \"e\": \"Users upload invoices and your app fills in the fields, flagging any it is unsure of.\", \"t\": \"A labelled sample of your documents or images, including the rare cases.\", \"m\": [[\"Fintech\", \"A lending app that reads bank statements and payslips in seconds, and flags anything it is unsure of.\"], [\"Logistics\", \"A shipping platform adds reading of invoices, delivery notes and proof-of-delivery photos.\"]], \"tools\": []}, {\"n\": \"Voice and chat\", \"b\": \"Chat and voice assistants that reply fast, handle interruptions and hand off smoothly to a person.\", \"f\": \"Calls or chats follow patterns, and reply speed matters.\", \"e\": \"A voice agent in your product that books and moves appointments, and passes anything unusual to a person.\", \"t\": \"A time budget per reply, and tests on real accents and noise.\", \"m\": [[\"Health and fitness\", \"A coaching app built around a voice coach that talks each user through a workout.\"], [\"Hospitality\", \"A restaurant booking product adds a voice agent that answers calls and books tables.\"]], \"tools\": []}, {\"n\": \"Fine-tuned and small models\", \"b\": \"Fine-tuned and distilled models, reinforcement learning from feedback, and routing that sends each task to the cheapest model that passes.\", \"f\": \"Volume is high, the task is narrow, and the API bill is eating your margin.\", \"e\": \"Ticket tagging moved from a large model to a small fine-tuned one, once tests show quality holds.\", \"t\": \"Hundreds to thousands of good examples.\", \"m\": [[\"Real estate\", \"A listing tool that writes property descriptions with a small fine-tuned model, at a lower cost per listing.\"], [\"Fintech\", \"An expense app moves receipt sorting from a large model to a small one it owns.\"]], \"tools\": []}, {\"n\": \"Recommendations and ranking\", \"b\": \"Recommendation, search ranking and personalisation models, trained on how your users behave and served fast enough for every page view.\", \"f\": \"You have a catalogue, a feed or search results, and enough clicks, views or purchases to learn from.\", \"e\": \"A marketplace that ranks listings for each buyer, and measures the lift against plain sorting in an A/B test.\", \"t\": \"Event data on what users saw and did, and an A/B testing setup.\", \"m\": [[\"Health and fitness\", \"A nutrition app whose meal plans adapt to each user’s goals and what they log.\"], [\"Real estate\", \"A property marketplace adds listings ranked for each buyer.\"]], \"tools\": []}, {\"n\": \"Forecasting, scoring and risk\", \"b\": \"Forecasting, credit and fraud scoring, churn prediction and anomaly detection, with the pipelines that retrain and monitor them.\", \"f\": \"You have history with outcomes: payments, demand, churn or fraud.\", \"e\": \"A fraud score on every transaction that holds the risky few for review and lets the rest go through.\", \"t\": \"Historical data with outcomes, and drift monitoring once it is live.\", \"m\": [[\"Fintech\", \"A credit startup whose scoring model is the product.\"], [\"Hospitality\", \"Hotel software adds demand forecasts that suggest the next week’s room prices.\"]], \"tools\": []}, {\"n\": \"Hybrid and deterministic AI\", \"b\": \"The model reads the messy input, plain code and rules make the decision, and every result is checked against your rules.\", \"f\": \"Pricing, eligibility, compliance or calculations, where a changing answer is not acceptable.\", \"e\": \"An LLM reads a loan application, fixed rules decide eligibility, and the model writes the explanation.\", \"t\": \"Your business rules written down.\", \"m\": [[\"Fintech\", \"An insurance app where the model reads each claim and fixed rules decide the payout.\"], [\"Logistics\", \"A delivery platform adds requests read by AI, with fixed rules for pricing and routes.\"]], \"tools\": []}, {\"n\": \"Evaluation, MLOps and LLMOps\", \"b\": \"Test sets, model graders, tracing, guardrails, retraining, drift and cost monitoring for every model we ship.\", \"f\": \"Always. It is what makes the other eight safe to ship.\", \"e\": \"A weekly report of quality, speed and cost per answer, with each new failure added to the tests.\", \"t\": \"A release bar agreed with you, and an owner for it.\", \"m\": [[\"Health and fitness\", \"A health app that checks every answer for quality and safety before each release.\"], [\"Any product\", \"The AI feature you already have gets a weekly report on quality, speed and cost per user.\"]], \"tools\": []}]"}>{" "}
          <button type="button" className="cp-c on" id="cpc0" aria-expanded="true" aria-controls="cpd" data-k="0">
            <span className="cp-t">
              <span className="qi" aria-hidden="true">
                <svg viewBox="0 0 44 44">
                  <rect x="12" y="12" width="20" height="18" rx="4" className="k" />
                  <circle cx="18.5" cy="21" r="1.6" />
                  <circle cx="25.5" cy="21" r="1.6" />
                  <path d="M22 7v5M8 21h4M32 21h4M16 36l2-6h8l2 6" className="f" />
                </svg>
              </span>
              <small>{"01"}
              </small>
            </span>
            <b>{c.capabilities.agentsAndAgenticAI}
            </b>
            <span className="cp-q">{c.capabilities.shouldAIActNot}
            </span>
          </button>
          <button type="button" className="cp-c" id="cpc1" aria-expanded="false" aria-controls="cpd" data-k="1">
            <span className="cp-t">
              <span className="qi" aria-hidden="true">
                <svg viewBox="0 0 44 44">
                  <path d="M9 7h15l6 6v20H9Z" className="f" />
                  <path d="M24 7v6h6M13 18h10M13 23h7" />
                  <circle cx="29" cy="30" r="6" className="k" />
                  <path d="m33.5 34.5 4 4" />
                </svg>
              </span>
              <small>{"02"}
              </small>
            </span>
            <b>{c.capabilities.rAGAndKnowledgeSearch}
            </b>
            <span className="cp-q">{c.capabilities.mustAnswersComeFrom}
            </span>
          </button>
          <button type="button" className="cp-c" id="cpc2" aria-expanded="false" aria-controls="cpd" data-k="2">
            <span className="cp-t">
              <span className="qi" aria-hidden="true">
                <svg viewBox="0 0 44 44">
                  <path d="M5 22c4-7 10-11 17-11s13 4 17 11c-4 7-10 11-17 11S9 29 5 22Z" className="f" />
                  <circle cx="22" cy="22" r="6" className="k" />
                  <path d="M8 8h5M8 8v5M36 8h-5M36 8v5M8 36h5M8 36v-5M36 36h-5M36 36v-5" />
                </svg>
              </span>
              <small>{"03"}
              </small>
            </span>
            <b>{c.capabilities.visionAndDocumentAI}
            </b>
            <span className="cp-q">{c.capabilities.doesTheAINeed}
            </span>
          </button>
          <button type="button" className="cp-c" id="cpc3" aria-expanded="false" aria-controls="cpd" data-k="3">
            <span className="cp-t">
              <span className="qi" aria-hidden="true">
                <svg viewBox="0 0 44 44">
                  <rect x="16" y="6" width="12" height="20" rx="6" className="k" />
                  <path d="M11 21a11 11 0 0 0 22 0M22 32v6M16 38h12" />
                </svg>
              </span>
              <small>{"04"}
              </small>
            </span>
            <b>{c.capabilities.voiceAndChat}
            </b>
            <span className="cp-q">{c.capabilities.willPeopleTalkTo}
            </span>
          </button>
          <button type="button" className="cp-c" id="cpc4" aria-expanded="false" aria-controls="cpd" data-k="4">
            <span className="cp-t">
              <span className="qi" aria-hidden="true">
                <svg viewBox="0 0 44 44">
                  <path d="M8 12h28M8 22h28M8 32h28" />
                  <circle cx="16" cy="12" r="4" className="f" />
                  <circle cx="28" cy="22" r="4" className="k" />
                  <circle cx="19" cy="32" r="4" className="f" />
                </svg>
              </span>
              <small>{"05"}
              </small>
            </span>
            <b>{c.capabilities.fineTunedAndSmall}
            </b>
            <span className="cp-q">{c.capabilities.isAGeneralModel}
            </span>
          </button>
          <button type="button" className="cp-c" id="cpc5" aria-expanded="false" aria-controls="cpd" data-k="5">
            <span className="cp-t">
              <span className="qi" aria-hidden="true">
                <svg viewBox="0 0 44 44">
                  <rect x="7" y="7" width="30" height="30" rx="4" className="f" />
                  <rect x="11" y="12" width="7" height="7" rx="1.5" className="k" />
                  <path d="M22 14h10M22 17h6M11 24h21M11 30h21" />
                </svg>
              </span>
              <small>{"06"}
              </small>
            </span>
            <b>{c.capabilities.recommendationsAndRanking}
            </b>
            <span className="cp-q">{c.capabilities.shouldEachUserSee}
            </span>
          </button>
          <button type="button" className="cp-c" id="cpc6" aria-expanded="false" aria-controls="cpd" data-k="6">
            <span className="cp-t">
              <span className="qi" aria-hidden="true">
                <svg viewBox="0 0 44 44">
                  <rect x="7" y="8" width="30" height="28" rx="4" className="f" />
                  <path d="M12 30l6-7 5 4 9-11" />
                  <circle cx="32" cy="16" r="3" className="k" />
                </svg>
              </span>
              <small>{"07"}
              </small>
            </span>
            <b>{c.capabilities.forecastingScoringAndRisk}
            </b>
            <span className="cp-q">{c.capabilities.isTheAnswerA}
            </span>
          </button>
          <button type="button" className="cp-c" id="cpc7" aria-expanded="false" aria-controls="cpd" data-k="7">
            <span className="cp-t">
              <span className="qi" aria-hidden="true">
                <svg viewBox="0 0 44 44">
                  <rect x="8" y="8" width="28" height="28" rx="4" className="f" />
                  <path d="M14 16h16M14 22h10M14 28h6" />
                  <rect x="25" y="24" width="9" height="9" rx="2" className="k" />
                  <path d="m27.3 28.6 1.6 1.6 3-3.2" />
                </svg>
              </span>
              <small>{"08"}
              </small>
            </span>
            <b>{c.capabilities.hybridAndDeterministicAI}
            </b>
            <span className="cp-q">{c.capabilities.mustTheAnswerBe}
            </span>
          </button>
          <button type="button" className="cp-c" id="cpc8" aria-expanded="false" aria-controls="cpd" data-k="8">
            <span className="cp-t">
              <span className="qi" aria-hidden="true">
                <svg viewBox="0 0 44 44">
                  <circle cx="22" cy="22" r="14" className="f" />
                  <path d="M22 22 31 13" />
                  <circle cx="22" cy="22" r="5" className="k" />
                  <path d="M22 8v4M36 22h-4M8 22h4" />
                </svg>
              </span>
              <small>{"09"}
              </small>
            </span>
            <b>{c.capabilities.evaluationMLOpsAndLLMOps}
            </b>
            <span className="cp-q">{c.capabilities.willItKeepWorking}
            </span>
          </button>{" "}
          <div className="cpd" id="cpd" role="region" aria-labelledby="cpc0" aria-live="polite">
            <div className="cpd-in">{" "}
              <div className="cpd-a">
                <h3 id="cpdN" className="vh">{c.capabilities.agentsAndAgenticAI}
                </h3>
                <div className="cpd-r">
                  <p className="cpd-l">{c.capabilities.whatWeBuild}
                  </p>
                  <p id="cpdB">{c.capabilities.agentsThatPlanCall}
                  </p>
                </div>
                <div className="cpd-r">
                  <p className="cpd-l">{c.capabilities.useItWhen}
                  </p>
                  <p id="cpdF">{c.capabilities.theJobSpansSeveral}
                  </p>
                </div>
                <div className="cpd-r">
                  <p className="cpd-l">{c.capabilities.youWillNeed}
                  </p>
                  <p id="cpdK">{c.capabilities.tightPermissionsPerTool}
                  </p>
                </div>
                <p className="cpd-tl" id="cpdT" />
              </div>{" "}
              <div className="cpd-c">
                <div className="cpm8">
                  <p className="cpm8-l">{c.capabilities.inAStartupProduct}
                  </p>
                  <ul id="cpdM">
                    <li>
                      <p className="cpm8-k">
                        <span>{c.capabilities.buildingAINative}
                        </span>
                        <em>{c.capabilities.logistics}
                        </em>
                      </p>
                      <span className="cpm8-x">{c.capabilities.aFreightAppWhose}
                      </span>
                    </li>
                    <li>
                      <p className="cpm8-k">
                        <span>{c.capabilities.addingAIToYour}
                        </span>
                        <em>{c.capabilities.hospitality}
                        </em>
                      </p>
                      <span className="cpm8-x">{c.capabilities.aHotelBookingApp}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>{" "}
            </div>
          </div>{" "}
        </div>{" "}
        <p className="tq-k cp-ft" data-rv="">
          <span>{c.capabilities.dataNotReadyFor}
          </span>
          <a href="/tech-startups/data-engineering" className="lk">
            <span>{c.offer.dataEngineering}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
        </p>{" "}
      </div>{" "}
    </section>
  );
}
