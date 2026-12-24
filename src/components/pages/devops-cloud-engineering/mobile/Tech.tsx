/* devops-cloud-engineering · mobile · section "tech". Words live in src/content/pages/devops-cloud-engineering.ts. */
import { content } from '@/content/pages/devops-cloud-engineering';

const c = content.sections;

export default function Tech() {
  return (
    <section className="s gy" id="tech" data-ch="Technologies">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.tech.technologies}
          </span>
          <h2 className="h2 kt">{c.tech.ourDevOpsAndCloud}
          </h2>
          <p className="ld rv st-lead">{c.tech.managedServicesWhereThey}
          </p>
        </div>{" "}
        <ul className="txg rv" id="txg" data-tx={"[{\"n\": \"Cloud platforms\", \"w\": \"Where your product runs\", \"t\": [[\"AWS\", \"pr\"], [\"Google Cloud\", \"pr\"], [\"Azure\", \"pr\"], [\"Cloudflare\", \"pr\"], [\"Vercel\", \"pr\"], [\"Render\", \"pr\"], [\"Fly.io\", \"pr\"]]}, {\"n\": \"Infrastructure as code\", \"w\": \"Every resource defined, reviewed and repeatable\", \"t\": [[\"OpenTofu\", \"os\"], [\"Pulumi\", \"os\"], [\"AWS CDK\", \"os\"], [\"Ansible\", \"os\"], [\"Terragrunt\", \"os\"], [\"Terraform\", \"pr\"]]}, {\"n\": \"CI/CD and releases\", \"w\": \"Build, test, deploy and roll back\", \"t\": [[\"Argo CD\", \"os\"], [\"Flux\", \"os\"], [\"Argo Rollouts\", \"os\"], [\"Unleash\", \"os\"], [\"GitHub Actions\", \"pr\"], [\"GitLab CI\", \"pr\"], [\"LaunchDarkly\", \"pr\"]]}, {\"n\": \"Containers and orchestration\", \"w\": \"Packaging and running services\", \"t\": [[\"Docker\", \"os\"], [\"Kubernetes\", \"os\"], [\"Helm\", \"os\"], [\"Karpenter\", \"os\"], [\"KEDA\", \"os\"], [\"Amazon ECS\", \"pr\"], [\"Amazon EKS\", \"pr\"], [\"Google GKE\", \"pr\"], [\"Cloud Run\", \"pr\"]]}, {\"n\": \"Monitoring and on-call\", \"w\": \"Logs, metrics, traces and alerts\", \"t\": [[\"OpenTelemetry\", \"os\"], [\"Prometheus\", \"os\"], [\"Grafana\", \"os\"], [\"Loki\", \"os\"], [\"Sentry\", \"pr\"], [\"Datadog\", \"pr\"], [\"PagerDuty\", \"pr\"], [\"incident.io\", \"pr\"]]}, {\"n\": \"Security and compliance\", \"w\": \"Access, secrets, scanning and audit\", \"t\": [[\"Trivy\", \"os\"], [\"Checkov\", \"os\"], [\"Open Policy Agent\", \"os\"], [\"HashiCorp Vault\", \"pr\"], [\"AWS Security Hub\", \"pr\"], [\"Vanta\", \"pr\"], [\"Drata\", \"pr\"]]}, {\"n\": \"AI infrastructure\", \"w\": \"Serving models and LLM calls in production\", \"t\": [[\"vLLM\", \"os\"], [\"Ray Serve\", \"os\"], [\"LiteLLM\", \"os\"], [\"Langfuse\", \"os\"], [\"NVIDIA Triton\", \"os\"], [\"Amazon Bedrock\", \"pr\"], [\"Vertex AI\", \"pr\"], [\"Azure OpenAI\", \"pr\"]]}, {\"n\": \"Cost control\", \"w\": \"Seeing and cutting the cloud bill\", \"t\": [[\"Kubecost\", \"os\"], [\"Infracost\", \"os\"], [\"OpenCost\", \"os\"], [\"AWS Cost Explorer\", \"pr\"], [\"Vantage\", \"pr\"]]}]"} data-f={"[[\"all\", \"All\"], [\"os\", \"Open source\"], [\"pr\", \"Commercial\"]]"}>
          <li>
            <button type="button" className="txg-b" data-k="0" aria-haspopup="dialog">
              <small>{"01"}
              </small>
              <b>{c.tech.cloudPlatforms}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="1" aria-haspopup="dialog">
              <small>{"02"}
              </small>
              <b>{c.offer.infrastructureAsCode}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="2" aria-haspopup="dialog">
              <small>{"03"}
              </small>
              <b>{c.tech.cICDAndReleases}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="3" aria-haspopup="dialog">
              <small>{"04"}
              </small>
              <b>{c.tech.containersAndOrchestration}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="4" aria-haspopup="dialog">
              <small>{"05"}
              </small>
              <b>{c.tech.monitoringAndOnCall}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="5" aria-haspopup="dialog">
              <small>{"06"}
              </small>
              <b>{c.tech.securityAndCompliance}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="6" aria-haspopup="dialog">
              <small>{"07"}
              </small>
              <b>{c.tech.aIInfrastructure}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="7" aria-haspopup="dialog">
              <small>{"08"}
              </small>
              <b>{c.tech.costControl}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
        </ul>{" "}
      </div>{" "}
    </section>
  );
}
