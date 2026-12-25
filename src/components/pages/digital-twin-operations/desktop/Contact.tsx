/* digital-twin-operations · desktop · section "contact". Words live in src/content/pages/digital-twin-operations.ts. */
import NextStep from '@/components/shared/NextStep';
import { content } from '@/content/pages/digital-twin-operations';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close" id="contact" data-in="">
      <canvas className="nx-sq" data-twin="" aria-hidden="true" />
      <NextStep page="digital-twin-operations" eyebrow={c.contact.yourNextStep} title={c.contact.startWithOneWorkflow} lead={c.contact.bringUsTheWork} note={c.contact.a30MinuteConversation}>
        <div className="nx-pilot">
          <p>{c.contact.aPilotNeeds}
          </p>
          <ul className="nx-need">
            <li>
              <span className="ck">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>{c.contact.oneProcessOwner}
            </li>
            <li>
              <span className="ck">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>{c.contact.oneDecisionToInvestigate}
            </li>
            <li>
              <span className="ck">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>{c.contact.theSystemRecordsBehind}
            </li>
            <li>
              <span className="ck">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>{c.contact.anAgreedMeasureOf}
            </li>
          </ul>
        </div>
      </NextStep>
    </section>
  );
}
