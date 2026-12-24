/* product-engineering · mobile · section "tech". Words live in src/content/pages/product-engineering.ts. */
import { content } from '@/content/pages/product-engineering';

const c = content.sections;

export default function Tech() {
  return (
    <section className="s gy" id="tech" data-ch="Technologies">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.tech.technologies}
          </span>
          <h2 className="h2 kt">{c.tech.ourProductEngineeringStack}
          </h2>
          <p className="ld rv st-lead">{c.tech.provenOpenSourceAnd}
          </p>
        </div>{" "}
        <ul className="txg rv" id="txg" data-tx={"[{\"n\": \"Web front end\", \"w\": \"Fast, accessible web apps and portals\", \"t\": [[\"React\", \"os\"], [\"Next.js\", \"os\"], [\"TypeScript\", \"os\"], [\"Vue\", \"os\"], [\"Angular\", \"os\"], [\"Tailwind CSS\", \"os\"], [\"Storybook\", \"os\"], [\"Workbox for PWAs\", \"os\"], [\"Vercel\", \"pr\"]]}, {\"n\": \"Mobile\", \"w\": \"iOS and Android, native or cross-platform\", \"t\": [[\"Swift\", \"os\"], [\"Kotlin\", \"os\"], [\"React Native\", \"os\"], [\"Flutter\", \"os\"], [\"Expo\", \"os\"], [\"Firebase\", \"pr\"], [\"App Store Connect\", \"pr\"], [\"Google Play Console\", \"pr\"]]}, {\"n\": \"Backend and APIs\", \"w\": \"Services, APIs and business logic\", \"t\": [[\"Node.js\", \"os\"], [\"NestJS\", \"os\"], [\"Python\", \"os\"], [\"FastAPI\", \"os\"], [\"Django\", \"os\"], [\"Go\", \"os\"], [\"Java and Spring Boot\", \"os\"], [\".NET\", \"os\"], [\"GraphQL\", \"os\"]]}, {\"n\": \"Data and storage\", \"w\": \"Databases, caching and search\", \"t\": [[\"PostgreSQL\", \"os\"], [\"MySQL\", \"os\"], [\"MongoDB\", \"os\"], [\"Redis\", \"os\"], [\"Elasticsearch\", \"os\"], [\"Prisma\", \"os\"], [\"Supabase\", \"pr\"], [\"DynamoDB\", \"pr\"]]}, {\"n\": \"Real-time and messaging\", \"w\": \"Live updates, events and background jobs\", \"t\": [[\"WebSockets\", \"os\"], [\"Kafka\", \"os\"], [\"RabbitMQ\", \"os\"], [\"Temporal\", \"os\"], [\"Amazon SQS\", \"pr\"], [\"Pusher\", \"pr\"]]}, {\"n\": \"Payments and integrations\", \"w\": \"Money, messages, maps and partners\", \"t\": [[\"Stripe\", \"pr\"], [\"Razorpay\", \"pr\"], [\"Adyen\", \"pr\"], [\"Plaid\", \"pr\"], [\"Twilio\", \"pr\"], [\"SendGrid\", \"pr\"], [\"Google Maps Platform\", \"pr\"], [\"Auth0\", \"pr\"]]}, {\"n\": \"AI in the product\", \"w\": \"Models and tooling for AI features\", \"t\": [[\"OpenAI\", \"pr\"], [\"Anthropic Claude\", \"pr\"], [\"Google Gemini\", \"pr\"], [\"Llama\", \"os\"], [\"LangGraph\", \"os\"], [\"pgvector\", \"os\"], [\"MCP\", \"os\"]]}, {\"n\": \"Cloud and DevOps\", \"w\": \"Where it runs and how it ships\", \"t\": [[\"AWS\", \"pr\"], [\"Google Cloud\", \"pr\"], [\"Azure\", \"pr\"], [\"AWS Lambda\", \"pr\"], [\"Cloudflare Workers\", \"pr\"], [\"Docker\", \"os\"], [\"Kubernetes\", \"os\"], [\"Terraform\", \"os\"], [\"GitHub Actions\", \"pr\"]]}, {\"n\": \"Testing\", \"w\": \"Checks on every change\", \"t\": [[\"covlant.ai\", \"pr\"], [\"Jest\", \"os\"], [\"Vitest\", \"os\"], [\"Playwright\", \"os\"], [\"Cypress\", \"os\"], [\"Pytest\", \"os\"], [\"k6\", \"os\"], [\"SonarQube\", \"os\"], [\"BrowserStack\", \"pr\"]]}, {\"n\": \"Monitoring and security\", \"w\": \"Errors, speed, uptime and safety\", \"t\": [[\"Sentry\", \"pr\"], [\"Datadog\", \"pr\"], [\"OpenTelemetry\", \"os\"], [\"Grafana\", \"os\"], [\"PostHog\", \"os\"], [\"Snyk\", \"pr\"], [\"OWASP ZAP\", \"os\"], [\"Vault\", \"os\"]]}]"} data-f={"[[\"all\", \"All\"], [\"os\", \"Open source\"], [\"pr\", \"Commercial\"]]"}>
          <li>
            <button type="button" className="txg-b" data-k="0" aria-haspopup="dialog">
              <small>{"01"}
              </small>
              <b>{c.tech.webFrontEnd}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="1" aria-haspopup="dialog">
              <small>{"02"}
              </small>
              <b>{c.tech.mobile}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="2" aria-haspopup="dialog">
              <small>{"03"}
              </small>
              <b>{c.tech.backendAndAPIs}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="3" aria-haspopup="dialog">
              <small>{"04"}
              </small>
              <b>{c.build.dataAndStorage}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="4" aria-haspopup="dialog">
              <small>{"05"}
              </small>
              <b>{c.tech.realTimeAndMessaging}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="5" aria-haspopup="dialog">
              <small>{"06"}
              </small>
              <b>{c.tech.paymentsAndIntegrations}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="6" aria-haspopup="dialog">
              <small>{"07"}
              </small>
              <b>{c.tech.aIInTheProduct}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="7" aria-haspopup="dialog">
              <small>{"08"}
              </small>
              <b>{c.tech.cloudAndDevOps}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="8" aria-haspopup="dialog">
              <small>{"09"}
              </small>
              <b>{c.build.testing}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="9" aria-haspopup="dialog">
              <small>{c.tech.s10}
              </small>
              <b>{c.tech.monitoringAndSecurity}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
        </ul>{" "}
      </div>{" "}
    </section>
  );
}
