/* devops-cloud-engineering · mobile · section "bill". Words live in src/content/pages/devops-cloud-engineering.ts. */
import { content } from '@/content/pages/devops-cloud-engineering';

const c = content.sections;

export default function Bill() {
  return (
    <section className="s wh" id="bill" data-ch="Cloud cost">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.bill.cloudCost}
          </span>
          <h2 className="h2 kt">{c.bill.yourCloudBillIs}
          </h2>
          <p className="ld rv">{c.bill.companiesEstimate29Of}
          </p>
        </div>{" "}
        <div className="rvm rv" id="rvm" data-q={"[{\"q\": \"Test environments running all night\", \"c\": \"Staging and preview environments sized like production and left on nights and weekends, when nobody uses them.\", \"b\": [\"Environments that shut down outside working hours\", \"Preview environments removed when the pull request closes\", \"Staging sized for testing, not for production traffic\"], \"p\": [\"Schedules kept in code\", \"An owner tag on every environment\"], \"t\": \"Terraform · GitHub Actions · Karpenter\", \"f\": \"Used only in a 50-hour working week, a test environment sits idle for 118 of the week’s 168 hours.\", \"s\": \"\", \"u\": \"\"}, {\"q\": \"Oversized servers and databases\", \"c\": \"Machines and databases picked on day one and never revisited, running at a fraction of their capacity.\", \"b\": [\"Rightsizing from real usage\", \"Autoscaling for traffic that rises and falls\", \"ARM machines where the code runs on them\"], \"p\": [\"A monthly rightsizing report\", \"Usage alerts per service\"], \"t\": \"AWS Compute Optimizer · Karpenter · KEDA\", \"f\": \"AWS Graviton (ARM) machines cost up to 20% less than comparable x86 machines.\", \"s\": \"AWS\", \"u\": \"https://aws.amazon.com/ec2/graviton/\"}, {\"q\": \"GPUs and LLM calls nobody is watching\", \"c\": \"An AI experiment ends but the GPU machine keeps running, and every LLM call goes to the largest model whether it needs to or not.\", \"b\": [\"Model serving that scales to zero when idle\", \"Spot capacity for training and batch jobs\", \"LLM calls routed to the cheapest model that passes your tests\"], \"p\": [\"Budget alerts per project\", \"Cost per request on every AI feature\"], \"t\": \"vLLM · LiteLLM · Kubecost\", \"f\": \"An idle GPU bills the same per hour as a busy one. AI spend is what pushed cloud waste up again in 2026.\", \"s\": \"Flexera 2026\", \"u\": \"https://www.flexera.com/about-us/press-center/flexera-finds-cloud-value-is-rising-while-ai-waste-grows\"}, {\"q\": \"Data transfer nobody planned for\", \"c\": \"Traffic between zones, regions and the internet, billed per gigabyte and hidden under network charges.\", \"b\": [\"Services that talk often kept in the same zone\", \"A CDN in front of images, video and downloads\", \"Private endpoints in place of paid gateways\"], \"p\": [\"Network cost shown per service\", \"A review before any new region\"], \"t\": \"Cloudflare · Amazon CloudFront · VPC endpoints\", \"f\": \"A NAT gateway charges for every gigabyte it processes, on top of data transfer, so a busy service can quietly cost more in traffic than in servers.\", \"s\": \"AWS\", \"u\": \"https://aws.amazon.com/vpc/pricing/\"}, {\"q\": \"Logs and backups kept forever\", \"c\": \"Every log line, snapshot and old backup stored at full price, long after anyone needs it.\", \"b\": [\"Retention set per type of log\", \"Older data moved to cheaper storage\", \"Orphaned snapshots and disks deleted\"], \"p\": [\"Lifecycle rules kept in code\", \"A monthly clean-up check\"], \"t\": \"Amazon S3 lifecycle · Grafana Loki · AWS Backup\", \"f\": \"CloudWatch keeps logs forever unless someone sets a retention period, so the bill grows every month even when traffic does not.\", \"s\": \"AWS\", \"u\": \"https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html\"}, {\"q\": \"Full price for steady usage\", \"c\": \"Usage that runs every hour of every month, billed at on-demand rates, with startup credits left unclaimed.\", \"b\": [\"Savings plans or committed use for the steady part\", \"Spot capacity for work that can be interrupted\", \"Startup credit programmes applied for and tracked\"], \"p\": [\"Commitments reviewed every quarter\", \"Credits tracked against their expiry\"], \"t\": \"AWS Savings Plans · Google Cloud committed use · Vantage\", \"f\": \"Savings Plans cost up to 72% less than on-demand and Spot up to 90% less. Credits run up to $200,000 on AWS Activate and up to $350,000 on Google Cloud for AI startups.\", \"s\": \"AWS, Google Cloud\", \"u\": \"https://aws.amazon.com/savingsplans\"}]"} data-l={"{\"n\": \"\", \"pi\": \"loop\", \"doc\": \"Monthly cloud bill\", \"sample\": \"Sample\", \"check\": \"What is happening\", \"fact\": \"Why it matters\", \"build\": \"How we fix it\", \"proof\": \"How it stays fixed\", \"tools\": \"Often built with\"}"}>
          <div className="rv-doc">
            <p className="rv-dh">
              <span className="rv-di" aria-hidden="true">
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4 1.8h5.5L12.5 5v9.2H4Z" />
                  <path d="M9.5 1.8V5h3M6 8h4.5M6 10.5h4.5" />
                </svg>
              </span>
              <b>{c.bill.monthlyCloudBill}
              </b>
              <em>{c.offer.sample}
              </em>
            </p>
            <ul className="rv-q">
              <li>
                <button type="button" className="rvm-b" data-k="0" aria-haspopup="dialog">
                  <small>{"01"}
                  </small>
                  <span>{c.bill.testEnvironmentsRunningAll}
                  </span>
                  <i aria-hidden="true">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </i>
                </button>
              </li>
              <li>
                <button type="button" className="rvm-b" data-k="1" aria-haspopup="dialog">
                  <small>{"02"}
                  </small>
                  <span>{c.bill.oversizedServersAndDatabases}
                  </span>
                  <i aria-hidden="true">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </i>
                </button>
              </li>
              <li>
                <button type="button" className="rvm-b" data-k="2" aria-haspopup="dialog">
                  <small>{"03"}
                  </small>
                  <span>{c.bill.gPUsAndLLMCalls}
                  </span>
                  <i aria-hidden="true">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </i>
                </button>
              </li>
              <li>
                <button type="button" className="rvm-b" data-k="3" aria-haspopup="dialog">
                  <small>{"04"}
                  </small>
                  <span>{c.bill.dataTransferNobodyPlanned}
                  </span>
                  <i aria-hidden="true">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </i>
                </button>
              </li>
              <li>
                <button type="button" className="rvm-b" data-k="4" aria-haspopup="dialog">
                  <small>{"05"}
                  </small>
                  <span>{c.bill.logsAndBackupsKept}
                  </span>
                  <i aria-hidden="true">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </i>
                </button>
              </li>
              <li>
                <button type="button" className="rvm-b" data-k="5" aria-haspopup="dialog">
                  <small>{"06"}
                  </small>
                  <span>{c.bill.fullPriceForSteady}
                  </span>
                  <i aria-hidden="true">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </i>
                </button>
              </li>
            </ul>
            <div className="rv-tot">
              <p className="rv-tk">{c.problem.whereWeStart}
              </p>
              <p className="rv-tt">{c.bill.aCostReviewIn}
              </p>
              <a className="tl" href="/contact">
                <span>{c.bill.askAboutACloud}
                </span>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
            </div>
          </div>
        </div>{" "}
        <p className="rvm-src">{c.bill.sourceForThe29}{" "}
          <a href="https://www.flexera.com/about-us/press-center/flexera-finds-cloud-value-is-rising-while-ai-waste-grows" target="_blank" rel="noopener">{c.bill.flexera2026StateOf}
          </a>
        </p>{" "}
      </div>{" "}
    </section>
  );
}
