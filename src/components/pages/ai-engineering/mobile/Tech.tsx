/* ai-engineering · mobile · section "tech". Words live in src/content/pages/ai-engineering.ts. */
import { content } from '@/content/pages/ai-engineering';

const c = content.sections;

export default function Tech() {
  return (
    <section className="s wh" id="tech" data-ch="Technologies">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.tech.technologies}
          </span>
          <h2 className="h2 kt">{c.tech.ourAIAndML}
          </h2>
          <p className="ld rv st-lead">{c.tech.commercialAPIsAndOpen}
          </p>
        </div>{" "}
        <ul className="txg rv" id="txg" data-tx={"[{\"n\": \"LLMs and foundation models\", \"w\": \"Frontier and open-weight models, picked per task\", \"t\": [[\"OpenAI GPT\", \"pr\"], [\"Anthropic Claude\", \"pr\"], [\"Google Gemini\", \"pr\"], [\"Mistral\", \"os\"], [\"Llama\", \"os\"], [\"Qwen\", \"os\"], [\"DeepSeek\", \"os\"], [\"Gemma\", \"os\"], [\"Phi\", \"os\"]]}, {\"n\": \"Agents and orchestration\", \"w\": \"Planning, tool use and hand-offs to people\", \"t\": [[\"LangGraph\", \"os\"], [\"LangChain\", \"os\"], [\"LlamaIndex\", \"os\"], [\"CrewAI\", \"os\"], [\"AutoGen\", \"os\"], [\"OpenAI Agents SDK\", \"os\"], [\"MCP\", \"os\"], [\"Temporal\", \"os\"]]}, {\"n\": \"RAG and vector search\", \"w\": \"Search over your content, with permissions\", \"t\": [[\"Pinecone\", \"pr\"], [\"pgvector\", \"os\"], [\"Weaviate\", \"os\"], [\"Qdrant\", \"os\"], [\"OpenSearch\", \"os\"], [\"Cohere Rerank\", \"pr\"], [\"Unstructured\", \"os\"]]}, {\"n\": \"Document AI\", \"w\": \"Reading scans, forms, tables and handwriting\", \"t\": [[\"AWS Textract\", \"pr\"], [\"Azure Document Intelligence\", \"pr\"], [\"Google Document AI\", \"pr\"], [\"Tesseract\", \"os\"], [\"PaddleOCR\", \"os\"], [\"Docling\", \"os\"], [\"LayoutLM\", \"os\"]]}, {\"n\": \"Computer vision\", \"w\": \"Detection, segmentation and inspection\", \"t\": [[\"OpenCV\", \"os\"], [\"Ultralytics YOLO\", \"os\"], [\"Detectron2\", \"os\"], [\"Segment Anything\", \"os\"], [\"PyTorch\", \"os\"], [\"Roboflow\", \"pr\"]]}, {\"n\": \"Speech and voice\", \"w\": \"Listening, speaking and live calls\", \"t\": [[\"Whisper\", \"os\"], [\"Deepgram\", \"pr\"], [\"AssemblyAI\", \"pr\"], [\"ElevenLabs\", \"pr\"], [\"OpenAI Realtime API\", \"pr\"], [\"LiveKit\", \"os\"], [\"Pipecat\", \"os\"], [\"Twilio\", \"pr\"]]}, {\"n\": \"Machine learning\", \"w\": \"Forecasting, scoring, ranking and recommendations\", \"t\": [[\"scikit-learn\", \"os\"], [\"XGBoost\", \"os\"], [\"LightGBM\", \"os\"], [\"PyTorch\", \"os\"], [\"TensorFlow\", \"os\"], [\"Prophet\", \"os\"], [\"Spark MLlib\", \"os\"], [\"Feast\", \"os\"]]}, {\"n\": \"Fine-tuning and serving\", \"w\": \"Smaller, faster models you own\", \"t\": [[\"Hugging Face\", \"os\"], [\"LoRA and PEFT\", \"os\"], [\"Unsloth\", \"os\"], [\"vLLM\", \"os\"], [\"Ollama\", \"os\"], [\"BentoML\", \"os\"], [\"NVIDIA Triton\", \"os\"], [\"OpenAI fine-tuning\", \"pr\"], [\"Together AI\", \"pr\"]]}, {\"n\": \"MLOps and LLMOps\", \"w\": \"Tests, tracing, monitoring and cost\", \"t\": [[\"LangSmith\", \"pr\"], [\"Langfuse\", \"os\"], [\"Weights & Biases\", \"pr\"], [\"MLflow\", \"os\"], [\"Arize AI\", \"pr\"], [\"Helicone\", \"os\"], [\"OpenTelemetry\", \"os\"], [\"Prometheus\", \"os\"], [\"Grafana\", \"os\"]]}, {\"n\": \"Cloud and data platforms\", \"w\": \"Where your models and data run\", \"t\": [[\"AWS Bedrock\", \"pr\"], [\"Amazon SageMaker\", \"pr\"], [\"Azure OpenAI\", \"pr\"], [\"Azure ML\", \"pr\"], [\"Google Vertex AI\", \"pr\"], [\"Databricks\", \"pr\"], [\"Snowflake\", \"pr\"], [\"BigQuery\", \"pr\"], [\"Kubernetes\", \"os\"], [\"Ray\", \"os\"]]}]"} data-f={"[[\"all\", \"All\"], [\"os\", \"Open source\"], [\"pr\", \"Commercial\"]]"}>
          <li>
            <button type="button" className="txg-b" data-k="0" aria-haspopup="dialog">
              <small>{"01"}
              </small>
              <b>{c.tech.lLMsAndFoundationModels}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="1" aria-haspopup="dialog">
              <small>{"02"}
              </small>
              <b>{c.tech.agentsAndOrchestration}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="2" aria-haspopup="dialog">
              <small>{"03"}
              </small>
              <b>{c.tech.rAGAndVectorSearch}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="3" aria-haspopup="dialog">
              <small>{"04"}
              </small>
              <b>{c.tech.documentAI}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="4" aria-haspopup="dialog">
              <small>{"05"}
              </small>
              <b>{c.tech.computerVision}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="5" aria-haspopup="dialog">
              <small>{"06"}
              </small>
              <b>{c.tech.speechAndVoice}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="6" aria-haspopup="dialog">
              <small>{"07"}
              </small>
              <b>{c.tech.machineLearning}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="7" aria-haspopup="dialog">
              <small>{"08"}
              </small>
              <b>{c.tech.fineTuningAndServing}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="8" aria-haspopup="dialog">
              <small>{"09"}
              </small>
              <b>{c.tech.mLOpsAndLLMOps}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="9" aria-haspopup="dialog">
              <small>{c.tech.s10}
              </small>
              <b>{c.tech.cloudAndDataPlatforms}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
        </ul>{" "}
      </div>{" "}
    </section>
  );
}
