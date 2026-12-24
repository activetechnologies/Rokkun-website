/* ai-engineering · desktop · section "tech". Words live in src/content/pages/ai-engineering.ts. */
import { content } from '@/content/pages/ai-engineering';

const c = content.sections;

export default function Tech() {
  return (
    <section className="sec" id="tech">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">
        <div className="tch" id="tch" data-f="all">{" "}
          <div className="tch-hd">
            <p className="eb" data-rv="">{c.tech.technologies}
            </p>
            <h2 className="h2" data-rv="">{c.tech.ourAIAndML}
            </h2>
            <p className="tch-i st-lead" data-rv="">{c.tech.commercialAPIsAndOpen}
            </p>{" "}
            <div className="tch-f" role="radiogroup" aria-label={c.tech.showTools} data-rv="">
              <span className="tch-fi" aria-hidden="true" />
              <button type="button" role="radio" aria-checked="true" tabIndex={0} data-f="all">{c.tech.all}
              </button>
              <button type="button" role="radio" aria-checked="false" tabIndex={-1} data-f="os">{c.tech.openSource}
              </button>
              <button type="button" role="radio" aria-checked="false" tabIndex={-1} data-f="pr">{c.tech.commercial}
              </button>
            </div>{" "}
            <nav className="tch-ix" aria-label={c.tech.jumpToAnArea}>
              <i className="tch-rl" aria-hidden="true" />
              <ol>
                <li>
                  <a href="#tch-1" data-k="0">
                    <small>{"01"}
                    </small>
                    <span>{c.tech.lLMsAndFoundationModels}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-2" data-k="1">
                    <small>{"02"}
                    </small>
                    <span>{c.tech.agentsAndOrchestration}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-3" data-k="2">
                    <small>{"03"}
                    </small>
                    <span>{c.tech.rAGAndVectorSearch}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-4" data-k="3">
                    <small>{"04"}
                    </small>
                    <span>{c.tech.documentAI}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-5" data-k="4">
                    <small>{"05"}
                    </small>
                    <span>{c.tech.computerVision}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-6" data-k="5">
                    <small>{"06"}
                    </small>
                    <span>{c.tech.speechAndVoice}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-7" data-k="6">
                    <small>{"07"}
                    </small>
                    <span>{c.tech.machineLearning}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-8" data-k="7">
                    <small>{"08"}
                    </small>
                    <span>{c.tech.fineTuningAndServing}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-9" data-k="8">
                    <small>{"09"}
                    </small>
                    <span>{c.tech.mLOpsAndLLMOps}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-10" data-k="9">
                    <small>{c.tech.s10}
                    </small>
                    <span>{c.tech.cloudAndDataPlatforms}
                    </span>
                  </a>
                </li>
              </ol>
            </nav>
          </div>{" "}
          <div className="tch-m">
            <ol className="tch-l">
              <li className="tch-r" id="tch-1" data-n="9">
                <div className="tch-a">
                  <small>{"01"}
                  </small>
                  <h3>{c.tech.lLMsAndFoundationModels}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.frontierAndOpenWeight}
                  </p>
                  <ul className="tch-t">
                    <li data-t="pr" style={{ "--i": "0" }}>{c.tech.openAIGPT}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "1" }}>{c.tech.anthropicClaude}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "2" }}>{c.tech.googleGemini}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.mistral}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "4" }}>{c.tech.llama}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "5" }}>{c.tech.qwen}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "6" }}>{c.tech.deepSeek}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "7" }}>{c.tech.gemma}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "8" }}>{c.tech.phi}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-2" data-n="8">
                <div className="tch-a">
                  <small>{"02"}
                  </small>
                  <h3>{c.tech.agentsAndOrchestration}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.planningToolUseAnd}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.langGraph}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.langChain}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.llamaIndex}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.crewAI}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "4" }}>{c.tech.autoGen}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "5" }}>{c.tech.openAIAgentsSDK}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "6" }}>{c.tech.mCP}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "7" }}>{c.tech.temporal}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-3" data-n="7">
                <div className="tch-a">
                  <small>{"03"}
                  </small>
                  <h3>{c.tech.rAGAndVectorSearch}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.searchOverYourContent}
                  </p>
                  <ul className="tch-t">
                    <li data-t="pr" style={{ "--i": "0" }}>{c.tech.pinecone}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.pgvector}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.weaviate}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.qdrant}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "4" }}>{c.tech.openSearch}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "5" }}>{c.tech.cohereRerank}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "6" }}>{c.tech.unstructured}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-4" data-n="7">
                <div className="tch-a">
                  <small>{"04"}
                  </small>
                  <h3>{c.tech.documentAI}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.readingScansFormsTables}
                  </p>
                  <ul className="tch-t">
                    <li data-t="pr" style={{ "--i": "0" }}>{c.tech.aWSTextract}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "1" }}>{c.tech.azureDocumentIntelligence}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "2" }}>{c.tech.googleDocumentAI}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.tesseract}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "4" }}>{c.tech.paddleOCR}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "5" }}>{c.tech.docling}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "6" }}>{c.tech.layoutLM}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-5" data-n="6">
                <div className="tch-a">
                  <small>{"05"}
                  </small>
                  <h3>{c.tech.computerVision}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.detectionSegmentationAndInspection}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.openCV}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.ultralyticsYOLO}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.detectron2}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.segmentAnything}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "4" }}>{c.tech.pyTorch}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "5" }}>{c.tech.roboflow}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-6" data-n="8">
                <div className="tch-a">
                  <small>{"06"}
                  </small>
                  <h3>{c.tech.speechAndVoice}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.listeningSpeakingAndLive}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.whisper}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "1" }}>{c.tech.deepgram}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "2" }}>{c.tech.assemblyAI}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "3" }}>{c.tech.elevenLabs}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "4" }}>{c.tech.openAIRealtimeAPI}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "5" }}>{c.tech.liveKit}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "6" }}>{c.tech.pipecat}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "7" }}>{c.tech.twilio}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-7" data-n="8">
                <div className="tch-a">
                  <small>{"07"}
                  </small>
                  <h3>{c.tech.machineLearning}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.forecastingScoringRankingAnd}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.scikitLearn}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.xGBoost}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.lightGBM}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.pyTorch}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "4" }}>{c.tech.tensorFlow}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "5" }}>{c.tech.prophet}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "6" }}>{c.tech.sparkMLlib}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "7" }}>{c.tech.feast}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-8" data-n="9">
                <div className="tch-a">
                  <small>{"08"}
                  </small>
                  <h3>{c.tech.fineTuningAndServing}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.smallerFasterModelsYou}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.huggingFace}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.loRAAndPEFT}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.unsloth}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.vLLM}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "4" }}>{c.tech.ollama}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "5" }}>{c.tech.bentoML}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "6" }}>{c.tech.nVIDIATriton}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "7" }}>{c.tech.openAIFineTuning}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "8" }}>{c.tech.togetherAI}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-9" data-n="9">
                <div className="tch-a">
                  <small>{"09"}
                  </small>
                  <h3>{c.tech.mLOpsAndLLMOps}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.testsTracingMonitoringAnd}
                  </p>
                  <ul className="tch-t">
                    <li data-t="pr" style={{ "--i": "0" }}>{c.tech.langSmith}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.langfuse}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "2" }}>{c.tech.weightsBiases}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.mLflow}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "4" }}>{c.tech.arizeAI}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "5" }}>{c.tech.helicone}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "6" }}>{c.tech.openTelemetry}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "7" }}>{c.tech.prometheus}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "8" }}>{c.tech.grafana}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-10" data-n="10">
                <div className="tch-a">
                  <small>{c.tech.s10}
                  </small>
                  <h3>{c.tech.cloudAndDataPlatforms}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.whereYourModelsAnd}
                  </p>
                  <ul className="tch-t">
                    <li data-t="pr" style={{ "--i": "0" }}>{c.tech.aWSBedrock}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "1" }}>{c.tech.amazonSageMaker}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "2" }}>{c.tech.azureOpenAI}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "3" }}>{c.tech.azureML}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "4" }}>{c.tech.googleVertexAI}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "5" }}>{c.tech.databricks}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "6" }}>{c.tech.snowflake}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "7" }}>{c.tech.bigQuery}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "8" }}>{c.tech.kubernetes}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "9" }}>{c.tech.ray}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
            </ol>{" "}
          </div>{" "}
        </div>
      </div>{" "}
    </section>
  );
}
